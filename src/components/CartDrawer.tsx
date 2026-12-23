import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALCOHOL_CATEGORIES,
  DELIVERY_ZONES,
  type CartItem,
  type DeliveryZone,
  formatPrice,
} from '../data/catalog';
import {
  ORDER_LIMITS,
  submitOrder,
  type SubmittedOrderReceipt,
} from '../lib/orders';
import {
  buildWhatsAppOrderUrl,
  STORE_PHONE_DISPLAY,
} from '../lib/whatsapp';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  selectedZone: DeliveryZone;
  onSelectZone: (zone: DeliveryZone) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type PaymentMethod = 'card_delivery' | 'cash';

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  zoneName: string;
  eta: string;
  paymentMethod: PaymentMethod;
  cashChangeNote?: string;
  total: number;
  itemCount: number;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  selectedZone,
  onSelectZone,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('card_delivery');
  const [isAdult, setIsAdult] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fallbackWhatsappUrl, setFallbackWhatsappUrl] = useState('');
  const [confirmation, setConfirmation] = useState<
    (OrderConfirmation | SubmittedOrderReceipt) | null
  >(null);
  const [whatsappOrderUrl, setWhatsappOrderUrl] = useState('');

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

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('cart');
      setConfirmation(null);
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const meetsMinOrder = subtotal >= selectedZone.minOrder;
  const isFreeDelivery = subtotal >= selectedZone.minFree;
  const deliveryFee =
    items.length === 0 || !meetsMinOrder || isFreeDelivery
      ? 0
      : selectedZone.feeBelowMin;
  const remainingForMinOrder = Math.max(0, selectedZone.minOrder - subtotal);
  const remainingForFree = Math.max(0, selectedZone.minFree - subtotal);
  const progressPct = Math.min(
    100,
    (subtotal / selectedZone.minFree) * 100
  );
  const total = subtotal + deliveryFee;

  const hasAlcohol = items.some((item) =>
    item.categories.some((c) => ALCOHOL_CATEGORIES.includes(c))
  );

  const handleConfirmOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (subtotal < selectedZone.minOrder) {
      setErrorMsg(
        `La livraison est disponible à partir de ${selectedZone.minOrder} € pour ${selectedZone.name}.`
      );
      return;
    }
    const cleanName = fullName.trim().replace(/\s+/g, ' ');
    const cleanAddress = address.trim().replace(/\s+/g, ' ');
    const cleanPhone = phone.trim().replace(/\s+/g, ' ');

    if (cleanName.length < ORDER_LIMITS.customerNameMin) {
      setErrorMsg('Merci de renseigner votre nom (au moins 2 caractères).');
      return;
    }
    if (cleanAddress.length < ORDER_LIMITS.addressMin) {
      setErrorMsg('Merci de renseigner une adresse complète (au moins 5 caractères).');
      return;
    }
    if (cleanPhone.length < ORDER_LIMITS.phoneMin) {
      setErrorMsg('Merci de renseigner un numéro de téléphone valide.');
      return;
    }
    if (hasAlcohol && !isAdult) {
      setErrorMsg(
        'Merci de confirmer que vous êtes majeur (18 ans révolus) pour commander de l’alcool.'
      );
      return;
    }
    setErrorMsg('');
    setFallbackWhatsappUrl('');
    setIsSubmitting(true);

    const orderedItems = [...items];
    try {
      const receipt = await submitOrder({
        items: orderedItems,
        zone: selectedZone,
        customerName: cleanName,
        phone: cleanPhone,
        address: cleanAddress,
        intercom: '',
        paymentMethod,
        cashChangeNote: '',
        ageVerified: isAdult,
      });
      setWhatsappOrderUrl(
        buildWhatsAppOrderUrl({
          orderNumber: receipt.orderNumber,
          customerName: cleanName,
          phone: cleanPhone,
          address: cleanAddress,
          zoneName: selectedZone.name,
          eta: selectedZone.eta,
          paymentMethod,
          items: orderedItems,
          subtotal,
          deliveryFee,
          total,
        })
      );
      setConfirmation(receipt);
      onClearCart();
      setStep('confirmed');
    } catch (err) {
      const rawMessage = err instanceof Error ? err.message : '';
      let parsedFirestoreError: string | null = null;
      if (rawMessage.startsWith('{')) {
        try {
          const parsed = JSON.parse(rawMessage) as { error?: string };
          if (typeof parsed.error === 'string') {
            parsedFirestoreError = parsed.error;
          }
        } catch {
          parsedFirestoreError = null;
        }
      }

      if (parsedFirestoreError) {
        const lower = parsedFirestoreError.toLowerCase();
        if (lower.includes('quota') || lower.includes('resource-exhausted')) {
          setErrorMsg(
            'Le service de commande atteint temporairement sa limite quotidienne. Envoyez votre commande directement sur WhatsApp.'
          );
        } else if (
          lower.includes('offline') ||
          lower.includes('unavailable') ||
          lower.includes('network')
        ) {
          setErrorMsg(
            'Connexion interrompue. Vérifiez votre réseau ou envoyez votre commande directement sur WhatsApp.'
          );
        } else if (
          lower.includes('permission') ||
          lower.includes('insufficient')
        ) {
          setErrorMsg(
            'Impossible d’enregistrer votre commande automatiquement pour le moment. Vous pouvez la finaliser immédiatement sur WhatsApp.'
          );
        } else {
          setErrorMsg(
            'Impossible d’enregistrer votre commande pour le moment. Vérifiez votre connexion ou envoyez-la directement sur WhatsApp.'
          );
        }
        const tempOrderNum = `RBN-${Math.floor(1000 + Math.random() * 9000)}W`;
        setFallbackWhatsappUrl(
          buildWhatsAppOrderUrl({
            orderNumber: tempOrderNum,
            customerName: cleanName,
            phone: cleanPhone,
            address: cleanAddress,
            zoneName: selectedZone.name,
            eta: selectedZone.eta,
            paymentMethod,
            items: orderedItems,
            subtotal,
            deliveryFee,
            total,
          })
        );
      } else if (rawMessage) {
        setErrorMsg(rawMessage);
      } else {
        setErrorMsg(
          'Impossible d’enregistrer votre commande pour le moment. Vérifiez votre connexion et réessayez.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setStep('cart');
    setConfirmation(null);
    setWhatsappOrderUrl('');
    setFallbackWhatsappUrl('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0d1b2a]/60 backdrop-blur-[2px] animate-overlay-fade"
      role="dialog"
      aria-modal="true"
      aria-label="Panier Rouen Bay Night"
      onClick={handleResetAndClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#f7f9fc] text-[#0d1b2a] shadow-2xl animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0d1b2a]/8 bg-white px-6 py-5">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setStep('cart');
                }}
                aria-label="Retour au panier"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#526277] transition-colors hover:bg-[#edf2f8] hover:text-[#0d1b2a]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-serif text-2xl font-semibold text-[#0d1b2a]">
              {step === 'cart'
                ? 'Votre panier'
                : step === 'checkout'
                  ? 'Validation de commande'
                  : 'Commande enregistrée'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Fermer le panier"
            className="flex h-10 w-10 items-center justify-center rounded-md text-[#526277] transition-colors hover:bg-[#edf2f8] hover:text-[#0d1b2a]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmed' && confirmation ? (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8">
            <div>
              <div className="flex items-center gap-2.5 text-[#0d1b2a]">
                <CheckCircle2 className="h-5 w-5 text-[#0f52ba]" />
                <span className="text-sm font-semibold">
                  Commande #{confirmation.orderNumber} confirmée
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                Merci {confirmation.customerName}. Votre commande Rouen Bay
                Night est en cours de préparation et sera livrée sous{' '}
                {confirmation.eta}.
              </p>

              <div className="mt-6 space-y-3 border-t border-b border-[#0d1b2a]/10 py-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#526277]">Secteur</span>
                  <span className="text-right font-medium text-[#0d1b2a]">
                    {confirmation.zoneName}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#526277]">Adresse</span>
                  <span className="text-right font-medium text-[#0d1b2a]">
                    {confirmation.address}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#526277]">Téléphone</span>
                  <span className="text-right font-medium text-[#0d1b2a] tabular-nums">
                    {confirmation.phone}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#526277]">Articles</span>
                  <span className="text-right font-medium text-[#0d1b2a] tabular-nums">
                    {confirmation.itemCount}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#526277]">Paiement</span>
                  <span className="text-right font-medium text-[#0d1b2a]">
                    {confirmation.paymentMethod === 'card_delivery'
                      ? 'Carte bancaire (TPE) à la livraison'
                      : 'Espèces à la livraison'}
                  </span>
                </div>
                {confirmation.cashChangeNote && (
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#526277]">Monnaie</span>
                    <span className="text-right font-medium text-[#0d1b2a]">
                      {confirmation.cashChangeNote}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-4 border-t border-[#0d1b2a]/10 pt-3">
                  <span className="font-medium text-[#0d1b2a]">
                    Total à régler
                  </span>
                  <span className="text-lg font-semibold text-[#0d1b2a] tabular-nums">
                    {formatPrice(confirmation.total)}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#526277]">
                Le règlement s’effectue directement auprès du livreur à la
                réception (terminal TPE pour carte bancaire ou espèces). Une
                pièce d’identité pourra être demandée pour les produits
                alcoolisés.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {whatsappOrderUrl && (
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#16a34a] px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#15803d]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Envoyer sur WhatsApp ({STORE_PHONE_DISPLAY})</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleResetAndClose}
                className="h-11 w-full rounded-md border border-[#0d1b2a]/15 bg-white text-sm font-medium text-[#0d1b2a] transition-colors hover:bg-[#edf2f8]"
              >
                Retourner au catalogue
              </button>
            </div>
          </div>
        ) : step === 'checkout' ? (
          <form
            onSubmit={handleConfirmOrder}
            className="flex flex-1 flex-col overflow-y-auto"
          >
            <div className="flex-1 space-y-5 px-6 py-6">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="mb-1.5 block text-xs font-medium text-[#334155]"
                >
                  Nom
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  minLength={ORDER_LIMITS.customerNameMin}
                  maxLength={ORDER_LIMITS.customerNameMax}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Votre nom"
                  className="h-11 w-full rounded-md border border-[#0d1b2a]/15 bg-white px-3 text-sm text-[#0d1b2a] placeholder:text-[#64748b]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="mb-1.5 block text-xs font-medium text-[#334155]"
                >
                  Adresse
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  minLength={ORDER_LIMITS.addressMin}
                  maxLength={ORDER_LIMITS.addressMax}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ex : 12 rue Jeanne d'Arc, 76000 Rouen"
                  className="h-11 w-full rounded-md border border-[#0d1b2a]/15 bg-white px-3 text-sm text-[#0d1b2a] placeholder:text-[#64748b]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="mb-1.5 block text-xs font-medium text-[#334155]"
                >
                  Numéro de téléphone
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  minLength={ORDER_LIMITS.phoneMin}
                  maxLength={ORDER_LIMITS.phoneMax}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="06 12 34 56 78"
                  className="h-11 w-full rounded-md border border-[#0d1b2a]/15 bg-white px-3 text-sm text-[#0d1b2a] tabular-nums placeholder:text-[#64748b]"
                />
              </div>

              <div>
                <span className="mb-2 block text-xs font-medium text-[#334155]">
                  Moyen de paiement à la livraison
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod('card_delivery');
                      setErrorMsg('');
                    }}
                    className={`flex h-11 items-center justify-center gap-2 rounded-md border px-3 text-xs font-medium transition-colors ${
                      paymentMethod === 'card_delivery'
                        ? 'border-[#0f52ba] bg-[#0f52ba] text-white'
                        : 'border-[#0d1b2a]/15 bg-white text-[#0d1b2a] hover:border-[#0f52ba]/50'
                    }`}
                  >
                    <CreditCard
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">Carte (TPE)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod('cash');
                      setErrorMsg('');
                    }}
                    className={`flex h-11 items-center justify-center gap-2 rounded-md border px-3 text-xs font-medium transition-colors ${
                      paymentMethod === 'cash'
                        ? 'border-[#0f52ba] bg-[#0f52ba] text-white'
                        : 'border-[#0d1b2a]/15 bg-white text-[#0d1b2a] hover:border-[#0f52ba]/50'
                    }`}
                  >
                    <Banknote
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Espèces</span>
                  </button>
                </div>

                <p className="mt-2.5 text-[11px] leading-relaxed text-[#526277]">
                  {paymentMethod === 'card_delivery'
                    ? 'Notre livreur se présente avec un terminal bancaire mobile (Visa, Mastercard, CB et sans contact).'
                    : 'Réglez directement en espèces auprès du livreur à la remise de votre commande.'}
                </p>
              </div>

              {hasAlcohol && (
                <label className="flex cursor-pointer items-start gap-3 border-t border-[#0d1b2a]/10 pt-4 text-xs leading-relaxed text-[#334155]">
                  <input
                    type="checkbox"
                    checked={isAdult}
                    onChange={(e) => setIsAdult(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#0f52ba]"
                  />
                  <span>
                    Je certifie avoir 18 ans révolus. La vente d’alcool est
                    interdite aux mineurs.
                  </span>
                </label>
              )}

              {errorMsg && (
                <div role="alert" className="space-y-2.5">
                  <p className="rounded-md bg-[#fef2f2] px-3.5 py-2.5 text-xs font-medium text-[#991b1b]">
                    {errorMsg}
                  </p>
                  {fallbackWhatsappUrl && (
                    <a
                      href={fallbackWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#16a34a] px-4 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#15803d]"
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Envoyer sur WhatsApp ({STORE_PHONE_DISPLAY})
                      </span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-[#0d1b2a]/10 bg-[#edf2f8] px-6 py-5">
              <div className="space-y-1.5 text-xs text-[#334155]">
                <div className="flex justify-between">
                  <span>
                    Sous-total ({itemCount} article{itemCount > 1 ? 's' : ''})
                  </span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Livraison ({selectedZone.eta})</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Offerte' : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-[#0d1b2a]/10 pt-2.5 text-sm font-semibold text-[#0d1b2a]">
                  <span>Total à régler à la livraison</span>
                  <span className="tabular-nums">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#0f52ba] text-sm font-medium text-white transition-colors hover:bg-[#0a3f94] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Envoi de la commande...</span>
                  </>
                ) : (
                  <span>Confirmer la commande</span>
                )}
              </button>
            </div>
          </form>
        ) : (
          <>
            {items.length > 0 && (
              <div className="border-b border-[#0d1b2a]/10 bg-[#edf2f8] px-6 py-4">
                <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                  <label htmlFor="cart-zone-select" className="text-[#526277]">
                    Secteur
                  </label>
                  <select
                    id="cart-zone-select"
                    value={selectedZone.id}
                    onChange={(e) => {
                      const found = DELIVERY_ZONES.find(
                        (z) => z.id === e.target.value
                      );
                      if (found) onSelectZone(found);
                    }}
                    className="max-w-[230px] truncate bg-transparent text-right text-xs font-medium text-[#0d1b2a]"
                  >
                    {DELIVERY_ZONES.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0d1b2a]/10">
                  <div
                    className="h-full rounded-full bg-[#0f52ba] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-[#334155]">
                  {isFreeDelivery ? (
                    <span>
                      Livraison gratuite vers {selectedZone.name} ·{' '}
                      <span className="tabular-nums">{selectedZone.eta}</span>
                    </span>
                  ) : !meetsMinOrder ? (
                    <span>
                      Plus que{' '}
                      <strong className="font-semibold text-[#0e4aa6] tabular-nums">
                        {formatPrice(remainingForMinOrder)}
                      </strong>{' '}
                      pour la livraison (dès{' '}
                      <span className="tabular-nums">
                        {selectedZone.minOrder} €
                      </span>
                      , gratuite dès{' '}
                      <span className="tabular-nums">
                        {selectedZone.minFree} €
                      </span>
                      )
                    </span>
                  ) : (
                    <span>
                      Plus que{' '}
                      <strong className="font-semibold text-[#0e4aa6] tabular-nums">
                        {formatPrice(remainingForFree)}
                      </strong>{' '}
                      pour la livraison gratuite (
                      <span className="tabular-nums">
                        {selectedZone.minFree} €
                      </span>
                      )
                    </span>
                  )}
                </p>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <p className="font-serif text-2xl font-medium text-[#0d1b2a]">
                    Votre panier est vide
                  </p>
                  <p className="mt-2 max-w-[260px] text-sm text-[#526277]">
                    Ajoutez des boissons fraîches, champagnes ou produits
                    d’épicerie livrés chez vous jusqu’à 05h00.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 h-11 rounded-md bg-[#0f52ba] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0a3f94]"
                  >
                    Parcourir le catalogue
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#0d1b2a]/8">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md border border-[#0d1b2a]/8 bg-white">
                        <ProductArtwork
                          name={item.name}
                          image={item.image}
                          className="h-full w-full"
                          paddingClass="p-2"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="truncate text-sm font-semibold text-[#0d1b2a]">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Retirer ${item.name}`}
                              className="shrink-0 text-[#64748b] transition-colors hover:text-[#0d1b2a]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-[#526277]">
                            {item.category}
                            {item.unitLabel ? ` · ${item.unitLabel}` : ''}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex h-8 items-center rounded-md border border-[#0d1b2a]/15 bg-white">
                            <button
                              type="button"
                              aria-label={`Retirer une unité de ${item.name}`}
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              className="flex h-full w-8 items-center justify-center rounded-l-md text-[#0d1b2a] hover:bg-[#edf2f8]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-7 text-center text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Ajouter une unité de ${item.name}`}
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              className="flex h-full w-8 items-center justify-center rounded-r-md text-[#0d1b2a] hover:bg-[#edf2f8]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#0d1b2a] tabular-nums">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#0d1b2a]/10 bg-[#edf2f8] px-6 py-5">
                <div className="space-y-1.5 text-xs text-[#334155]">
                  <div className="flex justify-between">
                    <span>Sous-total</span>
                    <span className="tabular-nums">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Livraison ({selectedZone.eta})</span>
                    <span className="tabular-nums">
                      {!meetsMinOrder
                        ? `Dès ${selectedZone.minOrder} €`
                        : isFreeDelivery
                          ? 'Gratuite'
                          : formatPrice(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#0d1b2a]/10 pt-2.5 text-sm font-semibold text-[#0d1b2a]">
                    <span>Total estimé</span>
                    <span className="tabular-nums">{formatPrice(total)}</span>
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-[#526277]">
                  Aucun paiement en ligne · Règlement par carte (TPE) ou espèces
                  à la livraison.
                </p>

                <button
                  type="button"
                  disabled={!meetsMinOrder}
                  onClick={() => setStep('checkout')}
                  className="mt-3 h-12 w-full rounded-md bg-[#0f52ba] text-sm font-medium text-white transition-colors hover:bg-[#0a3f94] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {meetsMinOrder
                    ? 'Passer la commande'
                    : `Minimum ${selectedZone.minOrder} € requis`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
