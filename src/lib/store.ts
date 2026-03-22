import ponyAlicorn from "@/assets/pony-alicorn.jpg";
import ponyPegasus from "@/assets/pony-pegasus.jpg";
import ponyUnicorn from "@/assets/pony-unicorn.jpg";
import ponyFluttershy from "@/assets/pony-fluttershy.jpg";
import ponyPinkie from "@/assets/pony-pinkie.jpg";
import ponyCelestia from "@/assets/pony-celestia.jpg";

export type PonyCategory = "all" | "alicorn" | "pegasus" | "earth" | "unicorn";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  category: PonyCategory;
  isNew?: boolean;
  isMagic?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Искорка Светящаяся",
    subtitle: "Аликорн с магией",
    price: 1299,
    image: ponyAlicorn,
    category: "alicorn",
    isNew: true,
  },
  {
    id: "2",
    name: "Радуга Дэш Быстрая",
    subtitle: "Пегас с крыльями",
    price: 1150,
    image: ponyPegasus,
    category: "pegasus",
  },
  {
    id: "3",
    name: "Рарити Модная",
    subtitle: "Единорог с кристаллами",
    price: 1350,
    image: ponyUnicorn,
    category: "unicorn",
  },
  {
    id: "4",
    name: "Флаттершай Милая",
    subtitle: "Пегас с питомцем",
    price: 1100,
    image: ponyFluttershy,
    category: "pegasus",
  },
  {
    id: "5",
    name: "Пинки Пай Весёлая",
    subtitle: "Земная пони",
    price: 1200,
    image: ponyPinkie,
    category: "earth",
  },
  {
    id: "6",
    name: "Принцесса Селестия",
    subtitle: "Аликорн с короной",
    price: 1850,
    image: ponyCelestia,
    category: "alicorn",
    isMagic: true,
  },
];

export const categories: { id: PonyCategory; label: string; icon: string }[] = [
  { id: "all", label: "Все", icon: "⭐" },
  { id: "pegasus", label: "Пегасы", icon: "☁️" },
  { id: "earth", label: "Земные", icon: "🏔️" },
  { id: "unicorn", label: "Единороги", icon: "💎" },
  { id: "alicorn", label: "Аликорны", icon: "✨" },
];
