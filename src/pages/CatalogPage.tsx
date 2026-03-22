import { useState } from "react";
import { Search } from "lucide-react";
import { products, type PonyCategory } from "@/lib/store";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import PageTransition from "@/components/PageTransition";

const CatalogPage = () => {
  const [category, setCategory] = useState<PonyCategory>("all");
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <PageTransition>
      <div className="pb-20">
        <header className="px-4 pt-4 pb-2">
          <h1 className="font-display font-bold text-xl text-center">Каталог чудес</h1>
        </header>

        <div className="px-4 mt-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Найти пони..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-accent rounded-full pl-10 pr-4 py-2.5 text-sm font-body outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <div className="px-4 mt-4">
          <CategoryFilter selected={category} onChange={setCategory} />
        </div>

        <div className="px-4 mt-4">
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((product, i) => (
              <div key={product.id} style={{ animationDelay: `${i * 80}ms` }} className="animate-slide-up opacity-0 [animation-fill-mode:forwards]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground mt-8 font-body">
              Пони не найдены ✨
            </p>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default CatalogPage;
