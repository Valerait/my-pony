import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingBasket, Sparkles, Star, Music } from "lucide-react";
import { products } from "@/lib/store";
import { useCart } from "@/lib/cart-context";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, items } = useCart();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground font-body">Пони не найдена</p>
      </div>
    );
  }

  const inCart = items.some((i) => i.product.id === product.id);

  return (
    <div className="pb-20">
      <header className="flex items-center px-4 pt-4 pb-2">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
          <ArrowLeft className="w-5 h-5" />
        </button>
      </header>

      <div className="px-4">
        <div className="bg-accent rounded-3xl overflow-hidden aspect-square">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="px-4 mt-4">
        <h1 className="font-display font-bold text-2xl">{product.name}</h1>
        <p className="text-muted-foreground font-body mt-1">{product.subtitle}</p>
        <p className="text-primary font-display font-bold text-xl mt-2">
          {product.price.toLocaleString("ru-RU")} ₽
        </p>
      </div>

      <div className="px-4 mt-4 flex gap-2">
        <span className="inline-flex items-center gap-1 bg-pastel-pink text-foreground text-xs font-display font-semibold px-3 py-1.5 rounded-full">
          <Sparkles className="w-3.5 h-3.5" /> Светящийся рог
        </span>
        <span className="inline-flex items-center gap-1 bg-pastel-blue text-foreground text-xs font-display font-semibold px-3 py-1.5 rounded-full">
          <Star className="w-3.5 h-3.5" /> Блестки
        </span>
        <span className="inline-flex items-center gap-1 bg-pastel-lavender text-foreground text-xs font-display font-semibold px-3 py-1.5 rounded-full">
          <Music className="w-3.5 h-3.5" /> Поёт песенку
        </span>
      </div>

      <div className="px-4 mt-4">
        <p className="text-sm font-body text-muted-foreground leading-relaxed">
          Окунитесь в мир магии с {product.name}! Эта великолепная пони с мерцающими крыльями
          и длинной шелковистой гривой станет лучшей подругой для вашего ребёнка.
        </p>
      </div>

      <div className="px-4 mt-4">
        <h3 className="font-display font-bold text-sm mb-2">Характеристики</h3>
        <div className="bg-accent rounded-2xl p-3 space-y-2 text-sm font-body">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Высота</span>
            <span className="font-semibold">22 см</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Возраст</span>
            <span className="font-semibold">От 3 лет</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Батарейки</span>
            <span className="font-semibold">3x LR44 (в комплекте)</span>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6">
        <button
          onClick={() => !inCart && addToCart(product)}
          className={`w-full font-display font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 text-base transition-colors ${
            inCart
              ? "bg-green-100 text-green-700"
              : "bg-primary text-primary-foreground"
          }`}
        >
          <ShoppingBasket className="w-5 h-5" />
          {inCart ? "В корзине ✓" : "В корзину"}
        </button>
      </div>
    </div>
  );
};

export default ProductPage;
