import { Plus, Check } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/store";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { items, addToCart } = useCart();
  const navigate = useNavigate();
  const inCart = items.some((i) => i.product.id === product.id);

  return (
    <div
      className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border cursor-pointer transition-transform hover:scale-[1.02]"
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
            onClick={(e) => {
              e.stopPropagation();
              if (!inCart) addToCart(product);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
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
};

export default ProductCard;
