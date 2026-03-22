import { categories, type PonyCategory } from "@/lib/store";

interface CategoryFilterProps {
  selected: PonyCategory;
  onChange: (cat: PonyCategory) => void;
}

const CategoryFilter = ({ selected, onChange }: CategoryFilterProps) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`flex flex-col items-center gap-1 min-w-[64px] transition-all`}
        >
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center text-xl transition-all ${
              selected === cat.id
                ? "bg-primary text-primary-foreground shadow-md scale-105"
                : "bg-accent text-foreground"
            }`}
          >
            {cat.icon}
          </div>
          <span className="text-[11px] font-display font-semibold text-foreground">
            {cat.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
