import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingBasket, Sparkles, Star, Music } from "lucide-react";
import { products } from "@/lib/store";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";
import confetti from "canvas-confetti";
import PageTransition from "@/components/PageTransition";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, items } = useCart();
  const product = products.find((p) => p.id === id);
  const [justAdded, setJustAdded] = useState(false);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground font-body">Пони не найдена</p>
      </div>
    );
  }

  const inCart = items.some((i) => i.product.id === product.id);

  const handleAdd = () => {
    if (inCart) return;
    addToCart(product);
    setJustAdded(true);

    confetti({
      particleCount: 80,
      spread: 100,
      origin: { x: 0.5, y: 0.85 },
      colors: ["#e63971", "#f9a8c9", "#a78bfa", "#67e8f9", "#fbbf24"],
      startVelocity: 30,
      gravity: 0.7,
      scalar: 1,
    });

    setTimeout(() => setJustAdded(false), 600);
  };

  return (
    <PageTransition>
      <div className="pb-20">
        <header className="flex items-center px-4 pt-4 pb-2">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-accent flex items-center justify-center transition-transform active:scale-90">
            <ArrowLeft className="w-5 h-5" />
          </button>
        </header>

        <div className="px-4">
          <div className="bg-accent rounded-3xl overflow-hidden aspect-square animate-scale-in">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="px-4 mt-4 animate-slide-up opacity-0 [animation-fill-mode:forwards]">
          <h1 className="font-display font-bold text-2xl">{product.name}</h1>
          <p className="text-muted-foreground font-body mt-1">{product.subtitle}</p>
          <p className="text-primary font-display font-bold text-xl mt-2">
            {product.price.toLocaleString("ru-RU")} ₽
          </p>
        </div>

        <div className="px-4 mt-4 flex gap-2 animate-slide-up opacity-0 [animation-fill-mode:forwards]" style={{ animationDelay: "100ms" }}>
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

        <div className="px-4 mt-4 animate-slide-up opacity-0 [animation-fill-mode:forwards]" style={{ animationDelay: "200ms" }}>
          <p className="text-sm font-body text-muted-foreground leading-relaxed">
            Окунитесь в мир магии с {product.name}! Эта великолепная пони с мерцающими крыльями
            и длинной шелковистой гривой станет лучшей подругой для вашего ребёнка.
          </p>
        </div>

        <div className="px-4 mt-4 animate-slide-up opacity-0 [animation-fill-mode:forwards]" style={{ animationDelay: "300ms" }}>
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
            onClick={handleAdd}
            className={`w-full font-display font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 text-base transition-all active:scale-95 ${
              justAdded ? "animate-pop" : ""
            } ${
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
    </PageTransition>
  );
};

export default ProductPage;
