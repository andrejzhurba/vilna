import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Instagram,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  hoverImage: string;
  colors: string[];
  badge?: string;
};

type CartItem = Product & { size: string; quantity: number };

const products: Product[] = [
  {
    id: 1,
    name: "Жакет структурний",
    category: "Жакети",
    price: 3890,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=88",
    hoverImage:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=88",
    colors: ["#2b2925", "#d8d0c0"],
    badge: "NEW",
  },
  {
    id: 2,
    name: "Сукня «Тиша»",
    category: "Сукні",
    price: 3290,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=88",
    hoverImage:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=88",
    colors: ["#1e1e1c", "#7c1f22"],
    badge: "BESTSELLER",
  },
  {
    id: 3,
    name: "Сорочка з льону",
    category: "Сорочки",
    price: 2190,
    image:
      "https://images.unsplash.com/photo-1608234807905-4466023792f5?auto=format&fit=crop&w=1000&q=88",
    hoverImage:
      "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=1000&q=88",
    colors: ["#f2eee3", "#9ba0a1"],
  },
  {
    id: 4,
    name: "Штани вільного крою",
    category: "Штани",
    price: 2690,
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=88",
    hoverImage:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=88",
    colors: ["#b8ad98", "#272724"],
  },
  {
    id: 5,
    name: "Топ асиметричний",
    category: "Топи",
    price: 1490,
    image:
      "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1000&q=88",
    hoverImage:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=88",
    colors: ["#eee9de", "#171716"],
    badge: "NEW",
  },
  {
    id: 6,
    name: "Спідниця «Рух»",
    category: "Спідниці",
    price: 2390,
    image:
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=1000&q=88",
    hoverImage:
      "https://images.unsplash.com/photo-1582142306909-195724d33ffc?auto=format&fit=crop&w=1000&q=88",
    colors: ["#4a4d42", "#c7bca7"],
  },
];

const categories = [
  {
    name: "Сукні",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=88",
  },
  {
    name: "Костюми",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=88",
  },
  {
    name: "Трикотаж",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=88",
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("uk-UA").format(value) + " ₴";

function IconButton({
  label,
  children,
  onClick,
  badge,
}: {
  label: string;
  children: React.ReactNode;
  onClick?: () => void;
  badge?: number;
}) {
  return (
    <button
      className="icon-button"
      aria-label={label}
      onClick={onClick}
      type="button"
    >
      {children}
      {!!badge && <span className="icon-badge">{badge}</span>}
    </button>
  );
}

function Drawer({
  open,
  onClose,
  side = "right",
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  side?: "right" | "left";
  title: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div className={`drawer-shell ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <button
        className="drawer-scrim"
        aria-label="Закрити панель"
        onClick={onClose}
        tabIndex={open ? 0 : -1}
      />
      <aside
        className={`drawer drawer-${side}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="drawer-head">
          <h2>{title}</h2>
          <IconButton label="Закрити" onClick={onClose}>
            <X />
          </IconButton>
        </div>
        {children}
      </aside>
    </div>
  );
}

function ProductCard({
  product,
  favorite,
  onFavorite,
  onAdd,
}: {
  product: Product;
  favorite: boolean;
  onFavorite: () => void;
  onAdd: (product: Product) => void;
}) {
  const [sizesOpen, setSizesOpen] = useState(false);

  return (
    <article className="product-card">
      <div className="product-media">
        <img
          className="product-image product-image-main"
          src={product.image}
          alt={`${product.name} — вигляд спереду`}
          loading="lazy"
        />
        <img
          className="product-image product-image-hover"
          src={product.hoverImage}
          alt=""
          loading="lazy"
        />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          type="button"
          className={`favorite-button ${favorite ? "active" : ""}`}
          aria-label={
            favorite
              ? `Видалити ${product.name} з обраного`
              : `Додати ${product.name} до обраного`
          }
          aria-pressed={favorite}
          onClick={onFavorite}
        >
          <Heart fill={favorite ? "currentColor" : "none"} />
        </button>
        <button
          type="button"
          className="quick-add"
          onClick={() => setSizesOpen((value) => !value)}
          aria-expanded={sizesOpen}
        >
          {sizesOpen ? "Оберіть розмір" : "Швидко додати"} <Plus />
        </button>
        <div className={`size-picker ${sizesOpen ? "is-open" : ""}`}>
          {["XS", "S", "M", "L"].map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                onAdd({ ...product, selectedSize: size } as Product);
                setSizesOpen(false);
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <p>{product.category}</p>
        </div>
        <span>{money(product.price)}</span>
      </div>
      <div className="swatches" aria-label="Доступні кольори">
        {product.colors.map((color) => (
          <span key={color} style={{ backgroundColor: color }} />
        ))}
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Усі");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("uk");
    return products.filter(
      (product) =>
        (filter === "Усі" || product.category === filter) &&
        (!query ||
          product.name.toLocaleLowerCase("uk").includes(query) ||
          product.category.toLocaleLowerCase("uk").includes(query)),
    );
  }, [filter, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const addToCart = (product: Product) => {
    const size = (product as Product & { selectedSize?: string }).selectedSize || "M";
    setCart((items) => {
      const existing = items.find(
        (item) => item.id === product.id && item.size === size,
      );
      if (existing) {
        return items.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...items, { ...product, size, quantity: 1 }];
    });
    setNotice(`${product.name}, розмір ${size} — додано до кошика`);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const changeQuantity = (id: number, size: string, delta: number) => {
    setCart((items) =>
      items
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const submitNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(`Дякуємо! Новини надходитимуть на ${email}`);
    setEmail("");
    window.setTimeout(() => setNotice(""), 3200);
  };

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Перейти до основного вмісту
      </a>

      <div className="announcement">
        <span>Безкоштовна доставка від 4 000 ₴</span>
        <span className="announcement-center">Створено в Україні</span>
        <a href="#new">Нова колекція · FW’26</a>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <div className="header-left">
            <IconButton label="Відкрити меню" onClick={() => setMenuOpen(true)}>
              <Menu />
            </IconButton>
            <nav className="desktop-nav" aria-label="Основна навігація">
              <a href="#new">Новинки</a>
              <a href="#catalog">Каталог</a>
              <a href="#story">Про нас</a>
            </nav>
          </div>
          <a className="wordmark" href="#top" aria-label="VILNA — на головну">
            VILNA
          </a>
          <div className="header-actions">
            <button className="language" type="button">
              UA <ChevronDown />
            </button>
            <IconButton
              label="Пошук"
              onClick={() => {
                setSearchOpen(true);
                setMenuOpen(false);
              }}
            >
              <Search />
            </IconButton>
            <IconButton label="Особистий кабінет">
              <UserRound />
            </IconButton>
            <IconButton label={`Обране: ${favorites.length}`} badge={favorites.length}>
              <Heart />
            </IconButton>
            <IconButton
              label={`Кошик: ${cartCount}`}
              badge={cartCount}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag />
            </IconButton>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=92"
            alt="Жінка в мінімалістичному образі VILNA на природі"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow light">Колекція осінь · зима 2026</p>
            <h1 id="hero-title">
              Тиха сила
              <br />
              бути собою
            </h1>
            <p className="hero-description">
              Чисті лінії, природні фактури та свобода руху.
            </p>
            <a className="button button-light" href="#new">
              Дивитися колекцію <ArrowRight />
            </a>
          </div>
          <a className="scroll-cue" href="#categories" aria-label="Прокрутити нижче">
            Гортайте <ArrowDown />
          </a>
          <span className="hero-index">01 / 03</span>
        </section>

        <section className="categories section" id="categories">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Обирайте своє</p>
              <h2>Категорії</h2>
            </div>
            <a className="text-link" href="#catalog">
              Увесь каталог <ArrowRight />
            </a>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <a className="category-card" href="#catalog" key={category.name}>
                <img src={category.image} alt={`${category.name} VILNA`} loading="lazy" />
                <span className="category-number">0{index + 1}</span>
                <div className="category-label">
                  <span>{category.name}</span>
                  <ArrowRight />
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="collection section" id="new">
          <div className="section-heading collection-heading">
            <div>
              <p className="eyebrow">Щойно з майстерні</p>
              <h2>Нові надходження</h2>
            </div>
            <p className="section-note">
              Одяг, який не диктує роль,
              <br />
              а залишає простір бути собою.
            </p>
          </div>

          <div className="filter-row" id="catalog" aria-label="Фільтр товарів">
            {["Усі", "Сукні", "Жакети", "Сорочки", "Штани"].map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                favorite={favorites.includes(product.id)}
                onFavorite={() =>
                  setFavorites((items) =>
                    items.includes(product.id)
                      ? items.filter((id) => id !== product.id)
                      : [...items, product.id],
                  )
                }
                onAdd={addToCart}
              />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <p>За вашим запитом нічого не знайдено.</p>
              <button type="button" onClick={() => setSearch("")}>
                Очистити пошук
              </button>
            </div>
          )}
          <div className="center-action">
            <a className="button button-dark" href="#catalog">
              Переглянути всі моделі <ArrowRight />
            </a>
          </div>
        </section>

        <section className="editorial" id="story">
          <div className="editorial-copy">
            <p className="eyebrow">Маніфест VILNA</p>
            <h2>Менше шуму.<br />Більше тебе.</h2>
            <p>
              Ми створюємо речі, до яких хочеться повертатися. Продумані
              силуети, тактильні матеріали й локальне виробництво — для
              гардероба, що живе довше за сезон.
            </p>
            <a className="text-link" href="#values">
              Дізнатися про бренд <ArrowRight />
            </a>
          </div>
          <div className="editorial-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=90"
              alt="Редакційний образ колекції VILNA"
              loading="lazy"
            />
            <span>Made slowly in Ukraine</span>
          </div>
        </section>

        <section className="lookbook">
          <img
            src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=2200&q=90"
            alt="Монохромний образ з колекції VILNA"
            loading="lazy"
          />
          <div className="lookbook-copy">
            <p className="eyebrow light">Lookbook / 26</p>
            <h2>Місто.<br />У власному ритмі.</h2>
            <a className="button button-light" href="#catalog">
              Дивитися образи <ArrowRight />
            </a>
          </div>
        </section>

        <section className="values section" id="values">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Наш підхід</p>
              <h2>Важливе — в деталях</h2>
            </div>
          </div>
          <div className="values-grid">
            {[
              ["01", "Локальне виробництво", "Від ескізу до готової речі — в Україні."],
              ["02", "Чесні матеріали", "Обираємо тканини за відчуттям, якістю та довговічністю."],
              ["03", "Продуманий сервіс", "Обмін, повернення та допомога зі стилізацією без зайвого клопоту."],
            ].map(([number, title, text]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="newsletter">
          <div>
            <p className="eyebrow">VILNA LETTERS</p>
            <h2>Листи про нове.<br />Без зайвого.</h2>
          </div>
          <form onSubmit={submitNewsletter}>
            <label htmlFor="email">Ваш email</label>
            <div className="email-field">
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@email.com"
                autoComplete="email"
              />
              <button type="submit" aria-label="Підписатися">
                <ArrowRight />
              </button>
            </div>
            <p>Підписуючись, ви погоджуєтесь із політикою конфіденційності.</p>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <a className="footer-brand" href="#top">VILNA</a>
          <div className="footer-links">
            <div>
              <h3>Покупцям</h3>
              <a href="#catalog">Оплата і доставка</a>
              <a href="#catalog">Обмін і повернення</a>
              <a href="#catalog">Розмірна сітка</a>
              <a href="#catalog">Догляд за речами</a>
            </div>
            <div>
              <h3>Про бренд</h3>
              <a href="#story">Наша історія</a>
              <a href="#values">Виробництво</a>
              <a href="#values">Магазини</a>
              <a href="#values">Контакти</a>
            </div>
            <div>
              <h3>Ми онлайн</h3>
              <a href="#instagram">Instagram <Instagram /></a>
              <a href="#tiktok">TikTok</a>
              <a href="#pinterest">Pinterest</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 VILNA</span>
          <span>Український бренд одягу</span>
          <a href="#privacy">Політика конфіденційності</a>
        </div>
      </footer>

      <Drawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        side="left"
        title="Меню"
      >
        <nav className="menu-nav">
          {["Новинки", "Каталог", "Сукні", "Костюми", "Трикотаж", "Аксесуари"].map(
            (item, index) => (
              <a href="#catalog" key={item} onClick={() => setMenuOpen(false)}>
                <span>{item}</span>
                <small>0{index + 1}</small>
              </a>
            ),
          )}
        </nav>
        <div className="menu-bottom">
          <a href="#story">Про VILNA</a>
          <a href="#values">Доставка та повернення</a>
          <a href="#values">Наші магазини</a>
        </div>
      </Drawer>

      <Drawer
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Пошук"
      >
        <div className="search-panel">
          <label htmlFor="search-input">Що ви шукаєте?</label>
          <div className="search-input">
            <Search />
            <input
              id="search-input"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Сукня, жакет, сорочка..."
              autoFocus={searchOpen}
            />
          </div>
          <p className="search-count">
            {search
              ? `Знайдено: ${filteredProducts.length}`
              : "Популярні запити: сукні, льон, жакети"}
          </p>
          <div className="search-results">
            {filteredProducts.slice(0, 4).map((product) => (
              <a
                href="#catalog"
                key={product.id}
                onClick={() => setSearchOpen(false)}
              >
                <img src={product.image} alt="" />
                <span>
                  <strong>{product.name}</strong>
                  <small>{money(product.price)}</small>
                </span>
                <ArrowRight />
              </a>
            ))}
          </div>
        </div>
      </Drawer>

      <Drawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        title={`Кошик (${cartCount})`}
      >
        <div className="cart-panel">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag />
              <h3>Ваш кошик порожній</h3>
              <p>Додайте речі, які хочеться носити щодня.</p>
              <button
                className="button button-dark"
                type="button"
                onClick={() => setCartOpen(false)}
              >
                До каталогу
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <article className="cart-item" key={`${item.id}-${item.size}`}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <h3>{item.name}</h3>
                      <p>Розмір: {item.size}</p>
                      <strong>{money(item.price)}</strong>
                      <div className="quantity">
                        <button
                          type="button"
                          aria-label="Зменшити кількість"
                          onClick={() => changeQuantity(item.id, item.size, -1)}
                        >
                          <Minus />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Збільшити кількість"
                          onClick={() => changeQuantity(item.id, item.size, 1)}
                        >
                          <Plus />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="cart-total">
                <div>
                  <span>Разом</span>
                  <strong>{money(total)}</strong>
                </div>
                <p>Доставка розраховується під час оформлення.</p>
                <button className="button button-dark" type="button">
                  Оформити замовлення <ArrowRight />
                </button>
              </div>
            </>
          )}
        </div>
      </Drawer>

      <div className={`toast ${notice ? "is-visible" : ""}`} aria-live="polite">
        <Check />
        <span>{notice}</span>
      </div>
    </div>
  );
}

export default App;
