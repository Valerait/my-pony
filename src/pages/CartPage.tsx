import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import PageTransition from "@/components/PageTransition";

const CartPage = () => {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <PageTransition>
        <div className="pb-20 flex flex-col items-center justify-center min-h-[60vh] px-4">
          <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="font-display font-bold text-lg">Корзина пуста</h2>
          <p className="text-muted-foreground text-sm mt-1 font-body">Добавьте волшебных пони!</p>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="pb-20">
        <header className="px-4 pt-4 pb-2">
          <h1 className="font-display font-bold text-xl text-center">Моя Корзина</h1>
        </header>

        <div className="px-4 mt-2 space-y-3">
          {items.map(({ product, quantity }, i) => (
            <div
              key={product.id}
              className="bg-card rounded-2xl border border-border p-3 flex gap-3 animate-slide-up opacity-0 [animation-fill-mode:forwards]"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <img src={product.image} alt={product.name} className="w-20 h-20 rounded-xl object-cover bg-accent" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display font-bold text-sm">{product.name}</h3>
                    <p className="text-muted-foreground text-xs">{product.subtitle}</p>
                  </div>
                  <button onClick={() => removeFromCart(product.id)} className="text-muted-foreground hover:text-destructive p-1 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-primary font-bold font-display text-sm">
                    {(product.price * quantity).toLocaleString("ru-RU")} ₽
                  </span>
                  <div className="flex items-center gap-2 bg-accent rounded-full px-1">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="w-7 h-7 flex items-center justify-center">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-bold font-display w-4 text-center">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="w-7 h-7 flex items-center justify-center">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="px-4 mt-6 space-y-2 animate-fade-in">
          <div className="flex justify-between text-sm font-body">
            <span className="text-muted-foreground">Сумма ({totalItems} товара)</span>
            <span className="font-bold">{totalPrice.toLocaleString("ru-RU")} ₽</span>
          </div>
          <div className="flex justify-between text-sm font-body">
            <span className="text-muted-foreground">Доставка магии</span>
            <span className="font-bold text-emerald-600">Бесплатно</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between text-base font-display font-bold">
            <span>Итого</span>
            <span>{totalPrice.toLocaleString("ru-RU")} ₽</span>
          </div>
        </div>

        <div className="px-4 mt-4">
          <button className="w-full bg-primary text-primary-foreground font-display font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 text-base transition-transform active:scale-95">
            <ShoppingBag className="w-5 h-5" />
            Оформить заказ
          </button>
        </div>
      </div>
    </PageTransition>
  );
};

export default CartPage;
