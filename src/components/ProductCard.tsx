import { Plus, Check } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/store";
import { useNavigate } from "react-router-dom";
import { useState, forwardRef } from "react";
import confetti from "canvas-confetti";

interface ProductCardProps {
  product: Product;
}

const ProductCard = forwardRef<HTMLDivElement, ProductCardProps>(({ product }, ref) => {
  const { items, addToCart } = useCart();
  const navigate = useNavigate();
  const [justAdded, setJustAdded] = useState(false);
  const inCart = items.some((i) => i.product.id === product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inCart) return;

    // Get button position for confetti origin
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    addToCart(product);
    setJustAdded(true);

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { x, y },
      colors: ["#e63971", "#f9a8c9", "#a78bfa", "#67e8f9", "#fbbf24"],
      startVelocity: 20,
      gravity: 0.8,
      scalar: 0.8,
      ticks: 60,
    });

    setTimeout(() => setJustAdded(false), 600);
  };

  return (
    <div
      ref={ref}
      className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border cursor-pointer transition-transform hover:scale-[1.02] animate-fade-in"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative aspect-square bg-accent rounded-2xl m-2 overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        {product.isNew && (
          <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full font-display">
            Новинка
          </span>
        )}
        {product.isMagic && (
          <span className="absolute top-2 left-2 bg-pastel-lavender text-foreground text-[10px] font-bold px-2 py-0.5 rounded-full font-display">
            Магия
          </span>
        )}
      </div>
      <div className="p-3 pt-1">
        <h3 className="font-display font-bold text-sm leading-tight">{product.name}</h3>
        <p className="text-muted-foreground text-xs mt-0.5">{product.subtitle}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-primary font-bold font-display text-sm">
            {product.price.toLocaleString("ru-RU")} ₽
          </span>
          <button
            onClick={handleAdd}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              justAdded ? "animate-pop" : ""
            } ${
              inCart
                ? "bg-green-100 text-green-600"
                : "bg-primary text-primary-foreground"
            }`}
          >
            {inCart ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = "ProductCard";

export default ProductCard;
