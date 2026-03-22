import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { toast } from "sonner";
import PageTransition from "@/components/PageTransition";
import { ArrowLeft } from "lucide-react";
import { sendTelegramMessage } from "@/lib/telegram";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Получаем данные о пользователе из Telegram, если приложение запущено внутри Telegram
    if (window.Telegram?.WebApp?.initDataUnsafe?.user) {
      const tgUser = window.Telegram.WebApp.initDataUnsafe.user;
      setName(`${tgUser.first_name} ${tgUser.last_name || ""}`.trim());
      // Telegram не отдаёт email по умолчанию, но может отдать username
      if (tgUser.username) {
        setEmail(`${tgUser.username}@t.me`);
      }
    }
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !password) {
      toast.error("Пожалуйста, заполните все поля");
      return;
    }

    // Простая имитация регистрации
    const userData = { name, email };
    localStorage.setItem("pony_user", JSON.stringify(userData));
    
    // Пытаемся получить юзернейм из TG WebApp, если он запущен оттуда
    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    const tgUsername = tgUser?.username ? `@${tgUser.username}` : "Неизвестно";
    
    // Отправляем уведомление владельцу магазина в Telegram
    sendTelegramMessage(`
🌟 <b>Новая регистрация в магазине!</b>
<b>Имя:</b> ${name}
<b>Email:</b> ${email}
<b>TG юзернейм:</b> ${tgUsername}
    `.trim());
    
    toast.success("Регистрация успешна! Добро пожаловать, " + name);
    
    // Перенаправляем на главную через секунду
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background p-4 flex flex-col">
        <header className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="font-display font-bold text-2xl text-primary">Регистрация</h1>
        </header>

        <Card className="border-none shadow-lg bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-display">Присоединяйтесь к нам</CardTitle>
            <CardDescription>Создайте аккаунт, чтобы сохранять свои любимые пони</CardDescription>
          </CardHeader>
          <form onSubmit={handleRegister}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Имя</Label>
                <Input 
                  id="name" 
                  placeholder="Радуга Дэш" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl border-primary/20 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="pony@magic.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl border-primary/20 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Пароль</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-xl border-primary/20 focus:border-primary"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full rounded-xl py-6 font-display font-bold text-lg">
                Зарегистрироваться
              </Button>
            </CardFooter>
          </form>
        </Card>

        <div className="mt-auto text-center pb-8">
          <p className="text-muted-foreground text-sm">
            Уже есть аккаунт? <button className="text-primary font-bold">Войти</button>
          </p>
        </div>
      </div>
    </PageTransition>
  );
};

export default RegisterPage;
