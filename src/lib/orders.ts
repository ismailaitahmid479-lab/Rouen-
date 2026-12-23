import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { ALCOHOL_CATEGORIES, type CartItem, type DeliveryZone } from '../data/catalog';
import { db, handleFirestoreError, OperationType } from './firebase';

export type OrderStatus =
  | 'new'
  | 'preparing'
  | 'delivering'
  | 'delivered'
  | 'cancelled';

export type OrderPaymentMethod = 'card_delivery' | 'cash';

export interface StoredOrder {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  customerName: string;
  phone: string;
  address: string;
  intercom: string;
  zoneId: string;
  zoneName: string;
  eta: string;
  paymentMethod: OrderPaymentMethod;
  cashChangeNote: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
  itemsSummary: string;
  hasAlcohol: boolean;
  ageVerified: boolean;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface StoredOrderItem {
  id: string;
  productId: string;
  name: string;
  category: string;
  unitLabel: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

// Synchronized verbatim with firebase-blueprint.json boundaries
export const ORDER_LIMITS = {
  orderNumberMin: 4,
  orderNumberMax: 24,
  customerNameMin: 2,
  customerNameMax: 120,
  phoneMin: 6,
  phoneMax: 32,
  addressMin: 5,
  addressMax: 240,
  intercomMax: 160,
  zoneIdMin: 2,
  zoneIdMax: 64,
  zoneNameMin: 2,
  zoneNameMax: 100,
  etaMin: 2,
  etaMax: 60,
  cashChangeNoteMax: 100,
  itemsSummaryMax: 500,
  productNameMax: 180,
  categoryMax: 64,
  unitLabelMax: 80,
} as const;

const SAFE_ID_RE = /^[a-zA-Z0-9_-]+$/;

function cleanString(value: string, maxLen: number): string {
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

function generateOrderNumber(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const suffix = chars[Math.floor(Math.random() * chars.length)] || 'A';
  return `RBN-${num}${suffix}`;
}

function generateSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  const raw = `${prefix}-${Date.now()}-${rand}`;
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 120);
}

function sanitizeProductId(rawId: string, index: number): string {
  const cleaned = rawId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  return SAFE_ID_RE.test(cleaned) && cleaned.length > 0
    ? cleaned
    : `item-${index + 1}`;
}

function buildItemsSummary(items: CartItem[]): string {
  const parts = items.map((item) => `${item.quantity}x ${item.name}`);
  const joined = parts.join(', ');
  if (joined.length <= ORDER_LIMITS.itemsSummaryMax) {
    return joined;
  }
  return `${joined.slice(0, ORDER_LIMITS.itemsSummaryMax - 1).trim()}…`;
}

export interface SubmitOrderInput {
  items: CartItem[];
  zone: DeliveryZone;
  customerName: string;
  phone: string;
  address: string;
  intercom: string;
  paymentMethod: OrderPaymentMethod;
  cashChangeNote: string;
  ageVerified: boolean;
}

export interface SubmittedOrderReceipt {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  zoneName: string;
  eta: string;
  paymentMethod: OrderPaymentMethod;
  cashChangeNote?: string;
  total: number;
  itemCount: number;
}

export async function submitOrder(
  input: SubmitOrderInput
): Promise<SubmittedOrderReceipt> {
  const customerName = cleanString(
    input.customerName,
    ORDER_LIMITS.customerNameMax
  );
  const phone = cleanString(input.phone, ORDER_LIMITS.phoneMax);
  const address = cleanString(input.address, ORDER_LIMITS.addressMax);
  const intercom = cleanString(input.intercom, ORDER_LIMITS.intercomMax);
  const cashChangeNote =
    input.paymentMethod === 'cash'
      ? cleanString(input.cashChangeNote, ORDER_LIMITS.cashChangeNoteMax)
      : '';

  if (
    customerName.length < ORDER_LIMITS.customerNameMin ||
    phone.length < ORDER_LIMITS.phoneMin ||
    address.length < ORDER_LIMITS.addressMin
  ) {
    throw new Error(
      'Merci de renseigner votre nom complet, téléphone mobile et adresse complète.'
    );
  }

  if (input.items.length === 0) {
    throw new Error('Votre panier est vide.');
  }

  const hasAlcohol = input.items.some((item) =>
    item.categories.some((c) => ALCOHOL_CATEGORIES.includes(c))
  );
  if (hasAlcohol && !input.ageVerified) {
    throw new Error(
      'Merci de confirmer que vous êtes majeur (18 ans révolus) pour commander de l’alcool.'
    );
  }

  const normalizedItems = input.items.map((item, idx) => {
    const qty = Math.min(20, Math.max(1, Math.round(item.quantity)));
    const unitPrice = roundMoney(item.price);
    const lineTotal = roundMoney(unitPrice * qty);
    return {
      itemId: `line-${idx + 1}`,
      productId: sanitizeProductId(item.productId, idx),
      name: cleanString(item.name, ORDER_LIMITS.productNameMax) || 'Produit',
      category:
        cleanString(item.category, ORDER_LIMITS.categoryMax) || 'Épicerie',
      unitLabel: cleanString(item.unitLabel || '', ORDER_LIMITS.unitLabelMax),
      unitPrice,
      quantity: qty,
      lineTotal,
    };
  });

  if (normalizedItems.some((item) => !Number.isFinite(item.unitPrice) || item.unitPrice <= 0 || item.unitPrice > 2000)) {
    throw new Error('Un article du panier présente un prix invalide. Merci d’actualiser votre panier.');
  }

  const subtotal = roundMoney(
    normalizedItems.reduce((sum, item) => sum + item.lineTotal, 0)
  );
  const itemCount = normalizedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  if (itemCount < 1 || itemCount > 200) {
    throw new Error('La commande doit contenir entre 1 et 200 articles.');
  }
  if (!Number.isFinite(subtotal) || subtotal <= 0 || subtotal > 5000) {
    throw new Error('Le montant de la commande dépasse le plafond autorisé (5 000 €).');
  }
  if (subtotal < input.zone.minOrder) {
    throw new Error(
      `La livraison est disponible à partir de ${input.zone.minOrder} € pour ${input.zone.name}.`
    );
  }
  const deliveryFee =
    subtotal >= input.zone.minFree ? 0 : roundMoney(input.zone.feeBelowMin);
  const total = roundMoney(subtotal + deliveryFee);
  if (!Number.isFinite(total) || total <= 0 || total > 5100) {
    throw new Error('Le total de la commande dépasse le plafond autorisé.');
  }

  const orderId = generateSafeId('ord');
  const orderNumber = generateOrderNumber();
  const zoneId = cleanString(input.zone.id, ORDER_LIMITS.zoneIdMax).replace(
    /[^a-zA-Z0-9_-]/g,
    '-'
  );
  const zoneName = cleanString(input.zone.name, ORDER_LIMITS.zoneNameMax);
  const eta = cleanString(input.zone.eta, ORDER_LIMITS.etaMax);
  const itemsSummary = buildItemsSummary(input.items);

  const orderPath = `orders/${orderId}`;
  try {
    const batch = writeBatch(db);
    const orderRef = doc(db, 'orders', orderId);

    batch.set(orderRef, {
      orderNumber,
      status: 'new',
      customerName,
      phone,
      address,
      intercom,
      zoneId,
      zoneName,
      eta,
      paymentMethod: input.paymentMethod,
      cashChangeNote,
      subtotal,
      deliveryFee,
      total,
      itemCount,
      itemsSummary,
      hasAlcohol,
      ageVerified: hasAlcohol ? true : Boolean(input.ageVerified),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    for (const line of normalizedItems) {
      const itemRef = doc(db, 'orders', orderId, 'items', line.itemId);
      batch.set(itemRef, {
        productId: line.productId,
        name: line.name,
        category: line.category,
        unitLabel: line.unitLabel,
        unitPrice: line.unitPrice,
        quantity: line.quantity,
        lineTotal: line.lineTotal,
      });
    }

    await batch.commit();

    return {
      id: orderId,
      orderNumber,
      customerName,
      phone,
      address: `${address}${intercom ? ` (${intercom})` : ''}`,
      zoneName,
      eta,
      paymentMethod: input.paymentMethod,
      cashChangeNote: cashChangeNote || undefined,
      total,
      itemCount,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, orderPath);
  }
}

export async function fetchOrderItems(
  orderId: string
): Promise<StoredOrderItem[]> {
  const path = `orders/${orderId}/items`;
  try {
    const q = queryItems(orderId);
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        productId: String(data.productId || ''),
        name: String(data.name || ''),
        category: String(data.category || ''),
        unitLabel: String(data.unitLabel || ''),
        unitPrice: Number(data.unitPrice || 0),
        quantity: Number(data.quantity || 1),
        lineTotal: Number(data.lineTotal || 0),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function queryItems(orderId: string) {
  return query(collection(db, 'orders', orderId, 'items'), limit(50));
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus
): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteOrderWithItems(orderId: string): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    const itemsSnap = await getDocs(queryItems(orderId));
    const batch = writeBatch(db);
    for (const itemDoc of itemsSnap.docs) {
      batch.delete(itemDoc.ref);
    }
    batch.delete(doc(db, 'orders', orderId));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
