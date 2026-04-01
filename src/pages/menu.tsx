import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Главная" },
  { to: "/catalog", label: "Каталог" },
  { to: "/cart", label: "Корзина" },
  { to: "/checkout/start", label: "Оформление" },
  { to: "/checkout/finish", label: "Успешный заказ" },
  { to: "/search", label: "Поиск" },
  { to: "/faq", label: "FAQ" },
  { to: "/rating", label: "Рейтинг продавцов" },
  { to: "/product/add", label: "Добавить товар" },
  { to: "/product/1", label: "Товар" },
  { to: "/looks", label: "Образы" },
  { to: "/profile", label: "Профиль" },
  { to: "/profile/info", label: "Профиль: Инфо" },
  { to: "/profile/products", label: "Мои товары" },  
  { to: "/profile/purchases", label: "Покупки" },
  { to: "/profile/sales", label: "Продажи" },
  { to: "/profile/favourites", label: "Избранное" },
  { to: "/profile/chats", label: "Чаты" },
  { to: "/chats/1", label: "Чат" },
  { to: "/maintenance", label: "Ведуться работы" },
  { to: "/user/1", label: "Публичный юзер" },  
  { to: "/user/1/purchases", label: "Покупки юзера" },  
  
];

export function Menu() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Меню</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `p-4 rounded-2xl border transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5
              ${
                isActive
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-800 border-gray-200"
              }`
            }
          >
            <div className="font-medium">{link.label}</div>
            <div className="text-xs opacity-60 mt-1">{link.to}</div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}