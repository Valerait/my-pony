import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sparkles } from "lucide-react";
import { products, type PonyCategory } from "@/lib/store";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import PageTransition from "@/components/PageTransition";
import heroBanner from "@/assets/hero-banner.jpg";

const HomePage = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState<PonyCategory>("all");

  const filtered = category === "all" ? products : products.filter((p) => p.category === category);

  return (
    <PageTransition>
      <div className="pb-20">
        {/* Header */}
        <header className="flex items-center justify-between px-4 pt-4 pb-2">
          <button 
            onClick={() => navigate("/register")}
            className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-display font-bold"
          >
            Регистрация
          </button>
          <h1 className="font-display font-bold text-lg text-primary text-center leading-tight">
            Магическая<br />Пастель
          </h1>
          <button className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
            <Search className="w-5 h-5 text-foreground" />
          </button>
        </header>

        {/* Hero Banner */}
        <div className="px-4 mt-2">
          <div className="relative bg-pastel-pink rounded-3xl overflow-hidden p-5 min-h-[200px]">
            <span className="inline-block bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full font-display mb-2">
              Новинка
            </span>
            <h2 className="font-display font-bold text-2xl leading-tight text-foreground">
              Коллекция<br />Аликорнов
            </h2>
            <img
              src={heroBanner}
              alt="Коллекция Аликорнов"
              className="absolute bottom-0 right-0 w-40 h-40 object-cover rounded-2xl opacity-90"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 mt-6">
          <CategoryFilter selected={category} onChange={setCategory} />
        </div>

        {/* Products */}
        <div className="px-4 mt-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-lg">Новые поступления</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((product, i) => (
              <div key={product.id} style={{ animationDelay: `${i * 80}ms` }} className="animate-slide-up opacity-0 [animation-fill-mode:forwards]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
