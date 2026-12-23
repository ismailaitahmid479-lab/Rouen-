import { useEffect, useMemo, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore';
import {
  ArrowDownUp,
  Bell,
  BellOff,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  LogOut,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { formatPrice } from '../data/catalog';
import { buildCustomerWhatsAppUrl } from '../lib/whatsapp';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  OWNER_ADMIN_EMAIL,
} from '../lib/firebase';
import {
  deleteOrderWithItems,
  fetchOrderItems,
  updateOrderStatus,
  type OrderStatus,
  type StoredOrder,
  type StoredOrderItem,
} from '../lib/orders';

interface OrdersAdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type FilterTab = 'active' | OrderStatus | 'all';
type AdminView = 'orders' | 'clients';

interface CustomerContact {
  key: string;
  name: string;
  phone: string;
  address: string;
  intercom: string;
  zoneName: string;
  orderCount: number;
  totalSpent: number;
  lastOrderMs: number;
  lastOrderLabel: string;
}

const STATUS_LABELS: Record<OrderStatus, string> = {
  new: 'Nouvelle',
  preparing: 'En préparation',
  delivering: 'En livraison',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

const STATUS_STYLES: Record<OrderStatus, string> = {
  new: 'text-[#b45309]',
  preparing: 'text-[#0f52ba]',
  delivering: 'text-[#6d28d9]',
  delivered: 'text-[#15803d]',
  cancelled: 'text-[#b91c1c]',
};

const NEXT_ACTION: Partial<
  Record<OrderStatus, { label: string; next: OrderStatus }>
> = {
  new: { label: 'Prendre en charge', next: 'preparing' },
  preparing: { label: 'Partir en livraison', next: 'delivering' },
  delivering: { label: 'Marquer livrée', next: 'delivered' },
};

function playOrderChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [587.33, 880];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.16);
      gain.gain.setValueAtTime(0.0001, now + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.16 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.16);
      osc.stop(now + i * 0.16 + 0.4);
    });
  } catch {
    // Audio playback blocked or unsupported
  }
}

function formatTimeFr(order: StoredOrder): string {
  const date = order.createdAt?.toDate?.();
  if (!date) return 'À l’instant';
  return date.toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

function escapeVCard(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function triggerFileDownload(
  content: string,
  filename: string,
  mimeType: string
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildVCardEntry(contact: CustomerContact): string {
  const fullAddress = contact.intercom
    ? `${contact.address} (${contact.intercom})`
    : contact.address;
  const cleanPhone = contact.phone.replace(/[^\d+]/g, '');
  const note = `Client Rouen Bay Night · ${contact.orderCount} commande${
    contact.orderCount > 1 ? 's' : ''
  } · Total ${formatPrice(contact.totalSpent)} · ${contact.zoneName}`;

  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCard(`${contact.name} (Rouen Bay Night)`)}`,
    `N:${escapeVCard(contact.name)};;;;`,
    `TEL;TYPE=CELL:${escapeVCard(cleanPhone || contact.phone)}`,
    `ADR;TYPE=HOME:;;${escapeVCard(fullAddress)};${escapeVCard(
      contact.zoneName
    )};;;France`,
    `NOTE:${escapeVCard(note)}`,
    'END:VCARD',
  ].join('\r\n');
}

export function OrdersAdminPanel({ isOpen, onClose }: OrdersAdminPanelProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [listenerError, setListenerError] = useState('');
  const [activeView, setActiveView] = useState<AdminView>('orders');
  const [filterTab, setFilterTab] = useState<FilterTab>('active');
  const [oldestFirst, setOldestFirst] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [clientSearchQuery, setClientSearchQuery] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [itemsByOrder, setItemsByOrder] = useState<
    Record<string, StoredOrderItem[]>
  >({});
  const [loadingItemsId, setLoadingItemsId] = useState<string | null>(null);
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const knownOrderIdsRef = useRef<Set<string>>(new Set());
  const initialSnapshotDoneRef = useRef(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const isAuthorizedAdmin =
    Boolean(user) &&
    user?.emailVerified === true &&
    user?.email?.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    if (!isOpen || !authReady || !isAuthorizedAdmin) {
      setOrders([]);
      initialSnapshotDoneRef.current = false;
      knownOrderIdsRef.current.clear();
      return;
    }

    setLoadingOrders(true);
    setListenerError('');

    const path = 'orders';
    const liveQuery = query(
      collection(db, path),
      orderBy('createdAt', 'asc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      liveQuery,
      (snapshot) => {
        const list: StoredOrder[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            orderNumber: String(data.orderNumber || d.id),
            status: (data.status as OrderStatus) || 'new',
            customerName: String(data.customerName || ''),
            phone: String(data.phone || ''),
            address: String(data.address || ''),
            intercom: String(data.intercom || ''),
            zoneId: String(data.zoneId || ''),
            zoneName: String(data.zoneName || ''),
            eta: String(data.eta || ''),
            paymentMethod:
              data.paymentMethod === 'cash' ? 'cash' : 'card_delivery',
            cashChangeNote: String(data.cashChangeNote || ''),
            subtotal: Number(data.subtotal || 0),
            deliveryFee: Number(data.deliveryFee || 0),
            total: Number(data.total || 0),
            itemCount: Number(data.itemCount || 0),
            itemsSummary: String(data.itemsSummary || ''),
            hasAlcohol: Boolean(data.hasAlcohol),
            ageVerified: Boolean(data.ageVerified),
            createdAt: data.createdAt || null,
            updatedAt: data.updatedAt || null,
          };
        });

        let hasNewArrival = false;
        const currentIds = new Set(list.map((o) => o.id));
        if (initialSnapshotDoneRef.current) {
          for (const order of list) {
            if (!knownOrderIdsRef.current.has(order.id) && order.status === 'new') {
              hasNewArrival = true;
              break;
            }
          }
        }
        knownOrderIdsRef.current = currentIds;
        initialSnapshotDoneRef.current = true;

        if (hasNewArrival && soundEnabled) {
          playOrderChime();
        }

        setOrders(list);
        setLoadingOrders(false);
      },
      (err) => {
        setLoadingOrders(false);
        setListenerError(
          'Impossible de charger les commandes pour le moment. Vérifiez vos droits d’accès.'
        );
        handleFirestoreError(err, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, [isOpen, authReady, isAuthorizedAdmin, soundEnabled]);

  const queuePositionMap = useMemo(() => {
    const map = new Map<string, number>();
    orders.forEach((order, index) => {
      map.set(order.id, index + 1);
    });
    return map;
  }, [orders]);

  const counts = useMemo(() => {
    const c = {
      new: 0,
      preparing: 0,
      delivering: 0,
      delivered: 0,
      cancelled: 0,
      active: 0,
      all: orders.length,
    };
    for (const o of orders) {
      c[o.status] += 1;
      if (o.status === 'new' || o.status === 'preparing' || o.status === 'delivering') {
        c.active += 1;
      }
    }
    return c;
  }, [orders]);

  const visibleOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = orders.filter((order) => {
      if (filterTab === 'active') {
        if (
          order.status !== 'new' &&
          order.status !== 'preparing' &&
          order.status !== 'delivering'
        ) {
          return false;
        }
      } else if (filterTab !== 'all' && order.status !== filterTab) {
        return false;
      }

      if (!q) return true;
      return (
        order.orderNumber.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.phone.toLowerCase().includes(q) ||
        order.address.toLowerCase().includes(q) ||
        order.zoneName.toLowerCase().includes(q) ||
        order.itemsSummary.toLowerCase().includes(q)
      );
    });

    return oldestFirst ? filtered : [...filtered].reverse();
  }, [orders, filterTab, searchQuery, oldestFirst]);

  const customers = useMemo<CustomerContact[]>(() => {
    const map = new Map<string, CustomerContact>();
    for (const order of orders) {
      const digits = order.phone.replace(/\D/g, '');
      const key =
        digits.length >= 6
          ? `tel:${digits}`
          : `name:${order.customerName.trim().toLowerCase()}`;
      const orderMs = order.createdAt?.toMillis?.() || 0;
      const orderLabel = order.createdAt?.toDate?.()
        ? order.createdAt.toDate().toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          })
        : 'Récente';
      const spent = order.status === 'cancelled' ? 0 : order.total;

      const existing = map.get(key);
      if (!existing) {
        map.set(key, {
          key,
          name: order.customerName,
          phone: order.phone,
          address: order.address,
          intercom: order.intercom,
          zoneName: order.zoneName,
          orderCount: 1,
          totalSpent: spent,
          lastOrderMs: orderMs,
          lastOrderLabel: orderLabel,
        });
      } else {
        existing.orderCount += 1;
        existing.totalSpent = Math.round((existing.totalSpent + spent) * 100) / 100;
        if (orderMs >= existing.lastOrderMs) {
          existing.lastOrderMs = orderMs;
          existing.lastOrderLabel = orderLabel;
          existing.name = order.customerName;
          existing.phone = order.phone;
          existing.address = order.address;
          existing.intercom = order.intercom;
          existing.zoneName = order.zoneName;
        }
      }
    }

    return Array.from(map.values()).sort(
      (a, b) => b.lastOrderMs - a.lastOrderMs
    );
  }, [orders]);

  const visibleCustomers = useMemo(() => {
    const q = clientSearchQuery.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        c.zoneName.toLowerCase().includes(q)
    );
  }, [customers, clientSearchQuery]);

  if (!isOpen) return null;

  const handleExportCsv = () => {
    if (visibleCustomers.length === 0) return;
    const headers = [
      'Nom',
      'Téléphone',
      'Adresse',
      'Complément',
      'Secteur',
      'Nb commandes',
      'Total dépensé (€)',
      'Dernière commande',
    ];
    const rows = visibleCustomers.map((c) =>
      [
        escapeCsvCell(c.name),
        escapeCsvCell(c.phone),
        escapeCsvCell(c.address),
        escapeCsvCell(c.intercom),
        escapeCsvCell(c.zoneName),
        escapeCsvCell(c.orderCount),
        escapeCsvCell(c.totalSpent.toFixed(2).replace('.', ',')),
        escapeCsvCell(c.lastOrderLabel),
      ].join(';')
    );
    const csv = `\uFEFF${headers.map(escapeCsvCell).join(';')}\r\n${rows.join('\r\n')}`;
    triggerFileDownload(
      csv,
      'rouen-bay-night-clients.csv',
      'text/csv;charset=utf-8'
    );
  };

  const handleExportAllVCard = () => {
    if (visibleCustomers.length === 0) return;
    const content = visibleCustomers.map(buildVCardEntry).join('\r\n');
    triggerFileDownload(
      content,
      'rouen-bay-night-contacts.vcf',
      'text/vcard;charset=utf-8'
    );
  };

  const handleExportSingleVCard = (contact: CustomerContact) => {
    const safeSlug =
      contact.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'client';
    triggerFileDownload(
      buildVCardEntry(contact),
      `contact-${safeSlug}.vcf`,
      'text/vcard;charset=utf-8'
    );
  };

  const handleSignIn = async () => {
    setAuthError('');
    setIsSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthError(
        error instanceof Error && error.message.includes('popup-closed')
          ? 'Connexion annulée.'
          : 'Impossible de vous connecter avec Google pour le moment.'
      );
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError('');
    await signOut(auth);
  };

  const handleToggleExpand = async (orderId: string) => {
    const nextOpen = !expandedIds[orderId];
    setExpandedIds((prev) => ({ ...prev, [orderId]: nextOpen }));
    if (nextOpen && !itemsByOrder[orderId]) {
      setLoadingItemsId(orderId);
      try {
        const items = await fetchOrderItems(orderId);
        setItemsByOrder((prev) => ({ ...prev, [orderId]: items }));
      } catch {
        // Error surfaced cleanly via ErrorBoundary / handleFirestoreError
      } finally {
        setLoadingItemsId(null);
      }
    }
  };

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    setBusyOrderId(orderId);
    try {
      await updateOrderStatus(orderId, status);
    } finally {
      setBusyOrderId(null);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    setBusyOrderId(orderId);
    try {
      await deleteOrderWithItems(orderId);
      setConfirmDeleteId(null);
    } finally {
      setBusyOrderId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0d1b2a]/60 backdrop-blur-[2px] animate-overlay-fade"
      role="dialog"
      aria-modal="true"
      aria-label="Gestion des commandes Rouen Bay Night"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col bg-[#f7f9fc] text-[#0d1b2a] shadow-2xl animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#0d1b2a]/10 bg-white px-6 py-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0d1b2a]">
              File des commandes
            </h2>
            <p className="text-xs text-[#526277]">
              Suivi en temps réel par ordre d’arrivée
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isAuthorizedAdmin && (
              <>
                <button
                  type="button"
                  onClick={() => setSoundEnabled((v) => !v)}
                  aria-label={
                    soundEnabled
                      ? 'Couper le son de nouvelle commande'
                      : 'Activer le son de nouvelle commande'
                  }
                  className="flex h-9 w-9 items-center justify-center border border-[#0d1b2a]/12 text-[#334155] hover:text-[#0d1b2a]"
                >
                  {soundEnabled ? (
                    <Bell className="h-4 w-4" />
                  ) : (
                    <BellOff className="h-4 w-4 text-[#64748b]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label="Se déconnecter"
                  className="flex h-9 items-center gap-1.5 border border-[#0d1b2a]/12 px-3 text-xs font-medium text-[#334155] hover:text-[#0d1b2a] whitespace-nowrap"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Déconnexion</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l’espace commandes"
              className="flex h-9 w-9 items-center justify-center text-[#526277] hover:text-[#0d1b2a]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {!authReady ? (
          <div className="flex flex-1 items-center justify-center p-8 text-sm text-[#526277]">
            Chargement...
          </div>
        ) : !user ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <h3 className="font-serif text-3xl font-semibold text-[#0d1b2a]">
              Espace gérant
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#526277]">
              Connectez-vous avec votre compte Google administrateur (
              <span className="font-medium text-[#0d1b2a]">
                {OWNER_ADMIN_EMAIL}
              </span>
              ) pour recevoir et traiter vos commandes dans l’ordre d’arrivée.
            </p>
            <button
              type="button"
              onClick={handleSignIn}
              disabled={isSigningIn}
              className="mt-7 h-12 rounded-md bg-[#0f52ba] px-7 text-sm font-medium text-white transition-colors hover:bg-[#0a3f94] disabled:opacity-60"
            >
              {isSigningIn
                ? 'Connexion en cours...'
                : 'Se connecter avec Google'}
            </button>
            {authError && (
              <p className="mt-4 text-xs font-medium text-[#b91c1c]">
                {authError}
              </p>
            )}
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <h3 className="font-serif text-2xl font-semibold text-[#0d1b2a]">
              Accès réservé au gérant
            </h3>
            <p className="mt-3 max-w-sm text-sm text-[#526277]">
              Le compte{' '}
              <span className="font-medium text-[#0d1b2a]">{user.email}</span>{' '}
              n’est pas autorisé à consulter les commandes clients.
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-6 h-11 border border-[#0d1b2a]/15 bg-white px-6 text-sm font-medium text-[#0d1b2a] hover:border-[#0f52ba]/50"
            >
              Changer de compte
            </button>
          </div>
        ) : (
          <>
            {/* Top View Switcher: Commandes / Clients */}
            <div className="flex border-b border-[#0d1b2a]/10 bg-white px-6">
              <button
                type="button"
                onClick={() => setActiveView('orders')}
                className={`border-b-2 py-3 pr-5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeView === 'orders'
                    ? 'border-[#0d1b2a] text-[#0d1b2a]'
                    : 'border-transparent text-[#526277] hover:text-[#0d1b2a]'
                }`}
              >
                Commandes ({counts.all})
              </button>
              <button
                type="button"
                onClick={() => setActiveView('clients')}
                className={`flex items-center gap-1.5 border-b-2 py-3 px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeView === 'clients'
                    ? 'border-[#0d1b2a] text-[#0d1b2a]'
                    : 'border-transparent text-[#526277] hover:text-[#0d1b2a]'
                }`}
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clients ({customers.length})</span>
              </button>
            </div>

            {activeView === 'clients' ? (
              <>
                <div className="space-y-3 border-b border-[#0d1b2a]/8 bg-white px-6 py-4">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]" />
                    <input
                      type="search"
                      value={clientSearchQuery}
                      onChange={(e) => setClientSearchQuery(e.target.value)}
                      placeholder="Rechercher un client, téléphone ou adresse..."
                      className="h-9 w-full border border-[#0d1b2a]/15 bg-[#f7f9fc] pl-9 pr-3 text-xs text-[#0d1b2a] placeholder:text-[#64748b]"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={visibleCustomers.length === 0}
                      onClick={handleExportCsv}
                      className="flex h-9 items-center gap-1.5 rounded-md bg-[#0f52ba] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#0a3f94] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Exporter Excel (CSV)</span>
                    </button>
                    <button
                      type="button"
                      disabled={visibleCustomers.length === 0}
                      onClick={handleExportAllVCard}
                      className="flex h-9 items-center gap-1.5 border border-[#0d1b2a]/15 bg-white px-3.5 text-xs font-medium text-[#0d1b2a] transition-colors hover:border-[#0f52ba]/50 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Exporter Téléphone (.vcf)</span>
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-5">
                  {loadingOrders ? (
                    <p className="py-12 text-center text-sm text-[#526277]">
                      Chargement des contacts...
                    </p>
                  ) : visibleCustomers.length === 0 ? (
                    <div className="py-16 text-center">
                      <p className="font-serif text-2xl font-medium text-[#0d1b2a]">
                        Aucun client enregistré
                      </p>
                      <p className="mt-2 text-sm text-[#526277]">
                        Les coordonnées des clients s’ajoutent automatiquement
                        ici dès leur première commande.
                      </p>
                    </div>
                  ) : (
                    <ul className="divide-y divide-black/10 border border-[#0d1b2a]/10 bg-white">
                      {visibleCustomers.map((contact) => (
                        <li
                          key={contact.key}
                          className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 flex-1 text-xs text-[#334155]">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-semibold text-[#0d1b2a]">
                                {contact.name}
                              </p>
                              <span className="text-black/25">·</span>
                              <span className="text-[#526277] tabular-nums">
                                {contact.orderCount} commande
                                {contact.orderCount > 1 ? 's' : ''}
                              </span>
                            </div>

                            <div className="mt-1 flex flex-wrap items-center gap-3">
                              <a
                                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                                className="inline-flex items-center gap-1.5 font-medium text-[#0d1b2a] underline decoration-black/25 hover:decoration-[#0d1b2a] tabular-nums"
                              >
                                <Phone className="h-3 w-3" />
                                <span>{contact.phone}</span>
                              </a>
                              {(() => {
                                const waUrl = buildCustomerWhatsAppUrl(
                                  contact.phone,
                                  `Bonjour ${contact.name}, c'est Rouen Bay Night.`
                                );
                                if (!waUrl) return null;
                                return (
                                  <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-medium text-[#15803d] hover:underline"
                                  >
                                    <MessageCircle className="h-3 w-3" />
                                    <span>WhatsApp</span>
                                  </a>
                                );
                              })()}
                            </div>

                            <p className="mt-1 text-[#526277]">
                              {contact.address}
                              {contact.intercom
                                ? ` (${contact.intercom})`
                                : ''}{' '}
                              · {contact.zoneName}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
                            <div className="text-left sm:text-right">
                              <p className="text-sm font-semibold text-[#0d1b2a] tabular-nums">
                                {formatPrice(contact.totalSpent)}
                              </p>
                              <p className="text-[11px] text-[#526277] tabular-nums">
                                Dernière : {contact.lastOrderLabel}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleExportSingleVCard(contact)}
                              className="inline-flex h-8 items-center gap-1.5 border border-[#0d1b2a]/15 px-2.5 text-[11px] font-medium text-[#0d1b2a] transition-colors hover:border-[#0f52ba]/50 whitespace-nowrap"
                            >
                              <UserPlus
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>Ajouter au tel</span>
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </>
            ) : (
              <>
            {/* Summary counters */}
            <div className="grid grid-cols-4 divide-x divide-black/8 border-b border-[#0d1b2a]/10 bg-[#edf2f8] text-center">
              <div className="py-3">
                <p className="text-lg font-semibold text-[#b45309] tabular-nums">
                  {counts.new}
                </p>
                <p className="text-[11px] text-[#526277]">Nouvelles</p>
              </div>
              <div className="py-3">
                <p className="text-lg font-semibold text-[#0f52ba] tabular-nums">
                  {counts.preparing}
                </p>
                <p className="text-[11px] text-[#526277]">Préparation</p>
              </div>
              <div className="py-3">
                <p className="text-lg font-semibold text-[#6d28d9] tabular-nums">
                  {counts.delivering}
                </p>
                <p className="text-[11px] text-[#526277]">Livraison</p>
              </div>
              <div className="py-3">
                <p className="text-lg font-semibold text-[#15803d] tabular-nums">
                  {counts.delivered}
                </p>
                <p className="text-[11px] text-[#526277]">Livrées</p>
              </div>
            </div>

            {/* Filter + Sort + Search */}
            <div className="space-y-3 border-b border-[#0d1b2a]/8 bg-white px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher nom, réf., téléphone..."
                    className="h-9 w-full border border-[#0d1b2a]/15 bg-[#f7f9fc] pl-9 pr-3 text-xs text-[#0d1b2a] placeholder:text-[#64748b]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setOldestFirst((v) => !v)}
                  className="flex h-9 shrink-0 items-center gap-1.5 border border-[#0d1b2a]/15 bg-white px-3 text-xs font-medium text-[#0d1b2a] hover:border-[#0f52ba]/50 whitespace-nowrap"
                >
                  <ArrowDownUp className="h-3.5 w-3.5" />
                  <span>
                    {oldestFirst
                      ? '1re arrivée d’abord'
                      : 'Plus récentes d’abord'}
                  </span>
                </button>
              </div>

              <div className="flex gap-4 overflow-x-auto text-xs">
                {(
                  [
                    ['active', `En cours (${counts.active})`],
                    ['new', `Nouvelles (${counts.new})`],
                    ['preparing', `Préparation (${counts.preparing})`],
                    ['delivering', `Livraison (${counts.delivering})`],
                    ['delivered', `Livrées (${counts.delivered})`],
                    ['all', `Toutes (${counts.all})`],
                  ] as [FilterTab, string][]
                ).map(([key, label]) => {
                  const active = filterTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFilterTab(key)}
                      className={`shrink-0 border-b-2 pb-1.5 whitespace-nowrap transition-colors ${
                        active
                          ? 'border-[#0d1b2a] font-semibold text-[#0d1b2a]'
                          : 'border-transparent text-[#526277] hover:text-[#0d1b2a]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Order Queue */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {listenerError ? (
                <p className="bg-[#fef2f2] p-4 text-xs font-medium text-[#b91c1c]">
                  {listenerError}
                </p>
              ) : loadingOrders ? (
                <p className="py-12 text-center text-sm text-[#526277]">
                  Synchronisation des commandes...
                </p>
              ) : visibleOrders.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-serif text-2xl font-medium text-[#0d1b2a]">
                    Aucune commande dans cette vue
                  </p>
                  <p className="mt-2 text-sm text-[#526277]">
                    Les nouvelles commandes apparaîtront ici automatiquement,
                    classées par ordre d’arrivée.
                  </p>
                </div>
              ) : (
                <ol className="space-y-4">
                  {visibleOrders.map((order) => {
                    const position = queuePositionMap.get(order.id) || 0;
                    const expanded = Boolean(expandedIds[order.id]);
                    const lines = itemsByOrder[order.id];
                    const nextAction = NEXT_ACTION[order.status];
                    const isBusy = busyOrderId === order.id;

                    return (
                      <li
                        key={order.id}
                        className="border border-[#0d1b2a]/10 bg-white p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#0d1b2a]/8 pb-3">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 min-w-8 items-center justify-center bg-[#0d1b2a] px-2 text-xs font-semibold text-[#f7f9fc] tabular-nums">
                              #{position}
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#0d1b2a]">
                                <span className="tabular-nums">
                                  {order.orderNumber}
                                </span>
                                <span className="text-black/25">·</span>
                                <span
                                  className={`text-xs font-semibold ${STATUS_STYLES[order.status]}`}
                                >
                                  {STATUS_LABELS[order.status]}
                                </span>
                              </div>
                              <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#526277] tabular-nums">
                                <Clock className="h-3 w-3" />
                                <span>{formatTimeFr(order)}</span>
                              </p>
                            </div>
                          </div>

                          <p className="text-lg font-semibold text-[#0d1b2a] tabular-nums">
                            {formatPrice(order.total)}
                          </p>
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-[#334155] sm:grid-cols-2">
                          <div>
                            <p className="font-semibold text-[#0d1b2a]">
                              {order.customerName}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-3">
                              <a
                                href={`tel:${order.phone.replace(/\s+/g, '')}`}
                                className="inline-flex items-center gap-1.5 text-[#0d1b2a] underline decoration-black/25 hover:decoration-[#0d1b2a] tabular-nums"
                              >
                                <Phone className="h-3 w-3" />
                                <span>{order.phone}</span>
                              </a>
                              {(() => {
                                const waUrl = buildCustomerWhatsAppUrl(
                                  order.phone,
                                  `Bonjour ${order.customerName}, votre commande Rouen Bay Night #${order.orderNumber} est bien reçue !`
                                );
                                if (!waUrl) return null;
                                return (
                                  <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-medium text-[#15803d] hover:underline"
                                  >
                                    <MessageCircle className="h-3 w-3" />
                                    <span>WhatsApp</span>
                                  </a>
                                );
                              })()}
                            </div>
                          </div>

                          <div>
                            <p className="flex items-start gap-1.5">
                              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[#64748b]" />
                              <span>
                                {order.address}
                                {order.intercom ? ` (${order.intercom})` : ''}
                                <span className="block text-[#526277]">
                                  {order.zoneName} · {order.eta}
                                </span>
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 border-t border-[#0d1b2a]/8 pt-3 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[#526277]">
                            <span>
                              {order.paymentMethod === 'card_delivery'
                                ? 'Paiement : Carte (TPE) à la livraison'
                                : 'Paiement : Espèces à la livraison'}
                              {order.cashChangeNote
                                ? ` · Monnaie : ${order.cashChangeNote}`
                                : ''}
                            </span>
                            {order.hasAlcohol && (
                              <span className="font-semibold text-[#b45309]">
                                Alcool · Vérifier 18+
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-[#0d1b2a]">
                            {order.itemsSummary}
                          </p>

                          <button
                            type="button"
                            onClick={() => handleToggleExpand(order.id)}
                            className="mt-2 inline-flex items-center gap-1 font-medium text-[#526277] hover:text-[#0d1b2a]"
                          >
                            <span>
                              {expanded
                                ? 'Masquer le détail'
                                : `Voir le détail (${order.itemCount} article${order.itemCount > 1 ? 's' : ''})`}
                            </span>
                            {expanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>

                          {expanded && (
                            <div className="mt-2 border border-[#0d1b2a]/8 bg-[#f7f9fc] p-3">
                              {loadingItemsId === order.id ? (
                                <p className="text-[#526277]">
                                  Chargement des articles...
                                </p>
                              ) : lines && lines.length > 0 ? (
                                <ul className="space-y-1.5">
                                  {lines.map((line) => (
                                    <li
                                      key={line.id}
                                      className="flex justify-between gap-3"
                                    >
                                      <span>
                                        <strong className="tabular-nums">
                                          {line.quantity}×
                                        </strong>{' '}
                                        {line.name}
                                        {line.unitLabel
                                          ? ` (${line.unitLabel})`
                                          : ''}
                                      </span>
                                      <span className="shrink-0 font-medium tabular-nums">
                                        {formatPrice(line.lineTotal)}
                                      </span>
                                    </li>
                                  ))}
                                  <li className="flex justify-between border-t border-[#0d1b2a]/8 pt-1.5 text-[#526277]">
                                    <span>Livraison</span>
                                    <span className="tabular-nums">
                                      {order.deliveryFee === 0
                                        ? 'Offerte'
                                        : formatPrice(order.deliveryFee)}
                                    </span>
                                  </li>
                                </ul>
                              ) : (
                                <p className="text-[#526277]">
                                  Aucun détail supplémentaire.
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#0d1b2a]/8 pt-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {nextAction && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  handleStatusChange(order.id, nextAction.next)
                                }
                                className="h-9 bg-[#0d1b2a] px-4 text-xs font-medium text-[#f7f9fc] transition-colors hover:bg-[#172c44] disabled:opacity-50"
                              >
                                {nextAction.label}
                              </button>
                            )}

                            {order.status !== 'cancelled' &&
                              order.status !== 'delivered' && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleStatusChange(order.id, 'cancelled')
                                  }
                                  className="h-9 border border-[#0d1b2a]/15 px-3 text-xs font-medium text-[#b91c1c] hover:border-[#b91c1c]/40 disabled:opacity-50"
                                >
                                  Annuler
                                </button>
                              )}
                          </div>

                          <div className="flex items-center gap-2">
                            {confirmDeleteId === order.id ? (
                              <>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => handleDeleteOrder(order.id)}
                                  className="h-8 bg-[#b91c1c] px-3 text-[11px] font-medium text-white disabled:opacity-50"
                                >
                                  Supprimer
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="h-8 px-2 text-[11px] text-[#526277]"
                                >
                                  Non
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(order.id)}
                                aria-label={`Supprimer la commande ${order.orderNumber}`}
                                className="flex h-8 w-8 items-center justify-center text-[#64748b] hover:text-[#b91c1c]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
