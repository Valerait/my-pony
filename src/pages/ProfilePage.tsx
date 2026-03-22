import { useState, useEffect } from "react";
import { User, Heart, MapPin, Settings, LogOut } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const ProfilePage = () => {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("pony_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("pony_user");
    setUser(null);
    toast.success("Вы вышли из аккаунта");
  };

  return (
    <PageTransition>
      <div className="pb-20">
        <header className="px-4 pt-4 pb-2">
          <h1 className="font-display font-bold text-xl text-center">Профиль</h1>
        </header>

        <div className="flex flex-col items-center mt-6 animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-pastel-pink flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
            {user ? (
               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="avatar" />
            ) : (
              <User className="w-10 h-10 text-primary" />
            )}
          </div>
          <h2 className="font-display font-bold text-lg mt-3">{user ? user.name : "Гость"}</h2>
          <p className="text-muted-foreground text-sm font-body">
            {user ? user.email : "Войдите для волшебства ✨"}
          </p>
          {!user && (
            <Button 
              variant="outline" 
              className="mt-4 rounded-full px-6 border-primary text-primary hover:bg-primary/10"
              onClick={() => navigate("/register")}
            >
              Зарегистрироваться
            </Button>
          )}
        </div>

        <div className="px-4 mt-8 space-y-2">
          {[
            { icon: Heart, label: "Избранное" },
            { icon: MapPin, label: "Адреса доставки" },
            { icon: Settings, label: "Настройки" },
          ].map(({ icon: Icon, label }, i) => (
            <button
              key={label}
              className="w-full flex items-center gap-3 bg-card border border-border rounded-2xl px-4 py-3.5 font-body text-sm animate-slide-up opacity-0 [animation-fill-mode:forwards] transition-transform active:scale-[0.98]"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <Icon className="w-5 h-5 text-primary" />
              <span>{label}</span>
            </button>
          ))}
          
          {user && (
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 bg-card border border-border rounded-2xl px-4 py-3.5 font-body text-sm animate-slide-up opacity-0 [animation-fill-mode:forwards] transition-transform active:scale-[0.98] text-destructive"
              style={{ animationDelay: `240ms` }}
            >
              <LogOut className="w-5 h-5" />
              <span>Выйти</span>
            </button>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default ProfilePage;
