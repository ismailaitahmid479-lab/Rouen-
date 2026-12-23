import { useEffect, useState } from 'react';
import { Minus, Plus, X, Check } from 'lucide-react';
import { type Product, formatPrice } from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const lineTotal = product.price * quantity;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => {
      onClose();
    }, 320);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0d1b2a]/65 p-0 backdrop-blur-[2px] animate-overlay-fade sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-t-xl bg-[#f7f9fc] shadow-2xl animate-subtle-rise sm:rounded-xl md:grid-cols-2 md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fiche produit"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0d1b2a] shadow-sm transition-colors hover:bg-[#0d1b2a] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Real Product Photo */}
        <div className="aspect-[4/3] w-full bg-white md:aspect-auto md:min-h-[440px]">
          <ProductArtwork
            name={product.name}
            image={product.image}
            className="h-full w-full"
            paddingClass="p-8"
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:max-h-[85vh] md:overflow-y-auto">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#526277]">
              <span>{product.categories.join(' · ')}</span>
              {product.ribbon && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#0e4aa6]">
                    {product.ribbon}
                  </span>
                </>
              )}
            </div>

            <h2
              id="product-modal-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#0d1b2a] text-balance"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-xl font-semibold text-[#0d1b2a] tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#64748b] line-through tabular-nums">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              {product.volume && (
                <span className="text-xs text-[#526277] tabular-nums">
                  {product.volume}
                </span>
              )}
            </div>

            <div className="mt-5 max-h-52 overflow-y-auto pr-1 text-sm leading-relaxed text-[#334155]">
              {product.description}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#0d1b2a]/8 pt-4 text-xs text-[#526277]">
              <span>Livraison de nuit · Rouen &amp; alentours</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#0d1b2a]">
                Paiement à la livraison (CB ou espèces)
              </span>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-[#0d1b2a]/8 pt-5">
            <div className="flex h-11 items-center rounded-md border border-[#0d1b2a]/15 bg-white">
              <button
                type="button"
                aria-label="Diminuer la quantité"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-full w-10 items-center justify-center rounded-l-md text-[#0d1b2a] transition-colors hover:bg-[#edf2f8]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-8 text-center text-sm font-medium text-[#0d1b2a] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Augmenter la quantité"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="flex h-full w-10 items-center justify-center rounded-r-md text-[#0d1b2a] transition-colors hover:bg-[#edf2f8]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#0f52ba] px-5 text-sm font-medium text-white transition-colors hover:bg-[#0a3f94] whitespace-nowrap"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Ajouté au panier</span>
                </>
              ) : (
                <span>Ajouter · {formatPrice(lineTotal)}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
