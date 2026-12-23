import { type CartItem, formatPrice } from '../data/catalog';

export const STORE_PHONE_DISPLAY = '07 80 59 23 71';
export const STORE_PHONE_TEL = '+33780592371';
export const STORE_WHATSAPP_E164 = '33780592371';

export function toWhatsAppE164(rawPhone: string): string | null {
  const digits = rawPhone.replace(/[^\d+]/g, '');
  if (!digits) return null;
  if (digits.startsWith('+')) {
    const cleaned = digits.slice(1).replace(/\D/g, '');
    return cleaned.length >= 9 && cleaned.length <= 15 ? cleaned : null;
  }
  if (digits.startsWith('00')) {
    const cleaned = digits.slice(2).replace(/\D/g, '');
    return cleaned.length >= 9 && cleaned.length <= 15 ? cleaned : null;
  }
  const onlyDigits = digits.replace(/\D/g, '');
  if (onlyDigits.length === 10 && onlyDigits.startsWith('0')) {
    return `33${onlyDigits.slice(1)}`;
  }
  if (onlyDigits.length >= 9 && onlyDigits.length <= 15) {
    return onlyDigits;
  }
  return null;
}

export function buildStoreWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${STORE_WHATSAPP_E164}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildCustomerWhatsAppUrl(
  rawPhone: string,
  message?: string
): string | null {
  const e164 = toWhatsAppE164(rawPhone);
  if (!e164) return null;
  const base = `https://wa.me/${e164}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export interface WhatsAppOrderPayload {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  zoneName: string;
  eta: string;
  paymentMethod: 'card_delivery' | 'cash';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

function normalizeForMatch(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '');
}

export function buildWhatsAppOrderUrl(order: WhatsAppOrderPayload): string {
  const paymentLabel =
    order.paymentMethod === 'card_delivery'
      ? 'Carte bancaire (TPE) à la livraison'
      : 'Espèces à la livraison';

  const deliveryLabel =
    order.deliveryFee === 0 ? 'Offerte' : formatPrice(order.deliveryFee);

  const totalArticles = order.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const articleCountLabel = `${totalArticles} article${totalArticles > 1 ? 's' : ''}`;

  const now = new Date();
  const dateLabel = now.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const timeLabel = now.toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const itemLines = order.items.map((item) => {
    const cleanName = item.name.trim();
    const unit = item.unitLabel?.trim() || '';
    const hasUnitInName =
      unit.length > 0 &&
      normalizeForMatch(cleanName).includes(normalizeForMatch(unit));
    const labelWithUnit =
      unit && !hasUnitInName ? `${cleanName} (${unit})` : cleanName;
    const unitPriceInfo =
      item.quantity > 1 ? ` — ${formatPrice(item.price)} / u` : '';
    const lineTotal = formatPrice(item.price * item.quantity);
    return `• ${item.quantity}x *${labelWithUnit}*${unitPriceInfo} = *${lineTotal}*`;
  });

  const trimmedAddress = order.address.trim();
  const looksLikePostalAddress =
    trimmedAddress.length >= 5 && !trimmedAddress.includes('@');
  const mapsUrl = looksLikePostalAddress
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${trimmedAddress}, ${order.zoneName}, France`
      )}`
    : null;

  const lines = [
    '*NOUVELLE COMMANDE — ROUEN BAY NIGHT*',
    `Commande : *#${order.orderNumber}*`,
    `Reçue le : ${dateLabel} à ${timeLabel}`,
    '',
    `*PRODUITS (${articleCountLabel})*`,
    ...itemLines,
    '',
    '*RÉCAPITULATIF*',
    `Sous-total : ${formatPrice(order.subtotal)}`,
    `Livraison (${order.zoneName}) : ${deliveryLabel}`,
    `Délai estimé : ${order.eta}`,
    `*Total à encaisser : ${formatPrice(order.total)}*`,
    `Paiement : *${paymentLabel}*`,
    '',
    '*CLIENT & LIVRAISON*',
    `Nom : ${order.customerName.trim()}`,
    `Téléphone : ${order.phone.trim()}`,
    `Adresse : ${trimmedAddress}`,
    ...(mapsUrl ? [`Itinéraire GPS : ${mapsUrl}`] : []),
  ];

  return buildStoreWhatsAppUrl(lines.join('\n'));
}
