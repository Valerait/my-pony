import { User, Heart, MapPin, Settings, LogOut } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const ProfilePage = () => {
  return (
    <PageTransition>
      <div className="pb-20">
        <header className="px-4 pt-4 pb-2">
          <h1 className="font-display font-bold text-xl text-center">Профиль</h1>
        </header>

        <div className="flex flex-col items-center mt-6 animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-pastel-pink flex items-center justify-center">
            <User className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-display font-bold text-lg mt-3">Гость</h2>
          <p className="text-muted-foreground text-sm font-body">Войдите для волшебства ✨</p>
        </div>

        <div className="px-4 mt-8 space-y-2">
          {[
            { icon: Heart, label: "Избранное" },
            { icon: MapPin, label: "Адреса доставки" },
            { icon: Settings, label: "Настройки" },
            { icon: LogOut, label: "Выйти" },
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
        </div>
      </div>
    </PageTransition>
  );
};

export default ProfilePage;
