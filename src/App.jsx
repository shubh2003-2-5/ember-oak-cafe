import React, { useState } from "react";
import "./App.css";

// =====================================
// MENU DATA
// =====================================

const menuItems = [
  {
    id: 1,
    name: "Signature Cappuccino",
    category: "Coffee",
    description: "Double espresso, silky steamed milk and delicate foam.",
    price: "$5.50",
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=300",
  },
  {
    id: 2,
    name: "Classic Flat White",
    category: "Coffee",
    description: "Rich espresso balanced with velvety microfoam.",
    price: "$5.00",
    tag: "",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300",
  },
  {
    id: 3,
    name: "Caramel Macchiato",
    category: "Coffee",
    description: "Espresso, creamy milk and house-made caramel.",
    price: "$6.25",
    tag: "STAFF PICK",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300",
  },
  {
    id: 4,
    name: "Vanilla Oat Latte",
    category: "Coffee",
    description: "Smooth espresso, oat milk and natural vanilla.",
    price: "$6.00",
    tag: "",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=300",
  },
  {
    id: 5,
    name: "Classic Cold Brew",
    category: "Cold Drinks",
    description: "Slow-steeped for 18 hours. Smooth and refreshing.",
    price: "$5.75",
    tag: "FAN FAVOURITE",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=300",
  },
  {
    id: 6,
    name: "Iced Caramel Latte",
    category: "Cold Drinks",
    description: "Chilled espresso, fresh milk and house caramel.",
    price: "$5.75",
    tag: "",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300",
  },
  {
    id: 7,
    name: "Butter Croissant",
    category: "Bakery",
    description: "Golden, flaky pastry baked fresh every morning.",
    price: "$4.50",
    tag: "FRESH DAILY",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300",
  },
  {
    id: 8,
    name: "Chocolate Muffin",
    category: "Bakery",
    description: "Soft chocolate muffin with rich chocolate chips.",
    price: "$4.25",
    tag: "",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=300",
  },
];

const categories = ["All", "Coffee", "Cold Drinks", "Bakery"];

const galleryImages = [
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900",
];

// =====================================
// MAIN APP
// =====================================

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  // Cart quantities are stored by product ID, so each menu item is adjusted separately.
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [orderHistory, setOrderHistory] = useState(() => {
    try {
      const savedOrders = localStorage.getItem("emberOakOrderHistory");
      return savedOrders ? JSON.parse(savedOrders) : [];
    } catch (error) {
      console.error("Unable to load order history:", error);
      return [];
    }
  });
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const handleAdminLogin = (e) => {
    e.preventDefault();

    if (adminUsername === "admin" && adminPassword === "Morrow@123") {
      setIsAdminAuthenticated(true);
      setAdminError("");
      setAdminUsername("");
      setAdminPassword("");
    } else {
      setAdminError("Invalid username or password. Please try again.");
    }
  };
  // Admin demo authentication
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");

  const orderCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0,
  );
  const selectedQuantity = selectedItem ? cart[selectedItem.id] || 0 : 0;
  const cartItems = menuItems.filter((item) => cart[item.id] > 0);

  const subtotal = cartItems.reduce((total, item) => {
    const price = Number(item.price.replace("$", ""));
    return total + price * cart[item.id];
  }, 0);

  const formattedSubtotal = `$${subtotal.toFixed(2)}`;

  const changeQuantity = (itemId, change) => {
    setCart((currentCart) => {
      const nextQuantity = Math.max(0, (currentCart[itemId] || 0) + change);
      const nextCart = { ...currentCart };

      if (nextQuantity === 0) {
        delete nextCart[itemId];
      } else {
        nextCart[itemId] = nextQuantity;
      }

      return nextCart;
    });
  };

  const removeFromCart = (itemId) => {
    setCart((currentCart) => {
      const nextCart = { ...currentCart };
      delete nextCart[itemId];
      return nextCart;
    });
  };

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">
      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          EMBER <span>&</span> OAK
          <small>COFFEE HOUSE</small>
        </a>

        <button
          className={`mobile-menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
        >
          <span></span>
          <span></span>
        </button>

        <div
          className={`nav-links ${menuOpen ? "open" : ""}`}
          id="navigation-links"
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#story" onClick={closeMenu}>
            Our Story
          </a>
          <a href="#menu" onClick={closeMenu}>
            Menu
          </a>
          <a href="#gallery" onClick={closeMenu}>
            Gallery
          </a>
          <a href="#visit" onClick={closeMenu}>
            Visit Us
          </a>

          <a href="#visit" className="mobile-nav-cta" onClick={closeMenu}>
            FIND OUR CAFE
          </a>
          <div className="mobile-nav-actions">
            <button
              type="button"
              onClick={() => {
                setCartOpen(true);
                closeMenu();
              }}
            >
              CART ({orderCount})
            </button>

            <button
              type="button"
              onClick={() => {
                setOrdersOpen(true);
                closeMenu();
              }}
            >
              MY ORDERS ({orderHistory.length})
            </button>

            <button
              type="button"
              onClick={() => {
                setAdminOpen(true);
                closeMenu();
              }}
            >
              ADMIN PANEL
            </button>
          </div>
        </div>

        <a href="#visit" className="nav-button">
          FIND US <span></span>
        </a>
        <button
          type="button"
          className="cart-trigger"
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart with ${orderCount} items`}
        >
          <span>♧</span>
          CART
          <span className="cart-trigger-count">{orderCount}</span>
        </button>
        <button
          type="button"
          className="orders-trigger"
          onClick={() => setOrdersOpen(true)}
        >
          MY ORDERS
          <span>{orderHistory.length}</span>
        </button>
        <button
          type="button"
          className="orders-trigger"
          onClick={() => setAdminOpen(true)}
        >
          ADMIN PANEL
        </button>
      </nav>

      <main>
        {/* HERO */}

        <header className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">GOOD COFFEE. SLOW MORNINGS.</p>

            <h1>
              Your daily
              <br />
              <em>moment of calm.</em>
            </h1>

            <p className="hero-description">
              Thoughtfully sourced coffee, freshly baked pastries, and a little
              space to slow down. Welcome to your new favourite corner.
            </p>

            <div className="hero-buttons">
              <a href="#menu" className="primary-button">
                EXPLORE OUR MENU
              </a>

              <a href="#story" className="text-button">
                OUR STORY
              </a>
            </div>

            <div className="hero-bottom">
              <span>FRESHLY BREWED EVERY DAY</span>
              <span>EST. 2022 · AUSTIN, TX</span>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1600"
              alt="Warm specialty coffee shop interior"
            />

            <div className="image-note">
              <span>YOUR NEIGHBOURHOOD COFFEE HOUSE</span>
              <span>AUSTIN, TEXAS</span>
            </div>
          </div>
        </header>

        {/* INTRODUCTION */}

        <section className="intro" id="story">
          <p className="eyebrow">A LITTLE ABOUT US</p>

          <h2>
            Not just coffee.
            <br />
            <em>A feeling.</em>
          </h2>

          <p className="intro-description">
            At Ember & Oak, we believe the best moments aren't rushed. From
            carefully selected coffee beans to pastries made fresh every
            morning, everything we do is about making your day a little better.
          </p>

          <a href="#visit" className="dark-text-button">
            COME MEET US
          </a>
        </section>

        {/* FEATURES */}

        <section className="features">
          <div className="feature-item">
            <span>01</span>
            <h3>Quality Beans</h3>
            <p>Carefully sourced coffee, thoughtfully brewed.</p>
          </div>

          <div className="feature-item">
            <span>02</span>
            <h3>Fresh Daily</h3>
            <p>Fresh pastries and good things made every morning.</p>
          </div>

          <div className="feature-item">
            <span>03</span>
            <h3>Good Company</h3>
            <p>A welcoming space to connect, relax and recharge.</p>
          </div>
        </section>

        {/* PREMIUM MENU */}

        <section className="menu-section roastery-menu" id="menu">
          <div className="menu-decoration menu-decoration-top">✦</div>

          <div className="roastery-header">
            <div>
              <p className="eyebrow">FRESHLY PREPARED</p>
              <h2>Today's menu,</h2>
              <h2>
                <em>made with care.</em>
              </h2>
              <p className="roastery-intro">
                Thoughtful coffee, fresh pastries and seasonal favourites. Find
                something you'll love.
              </p>
            </div>

            <div className="roastery-status">
              <span className="status-dot"></span>
              SAMPLE MENU
            </div>
          </div>

          <div className="roastery-layout">
            {/* LEFT COLUMN */}

            <aside className="roastery-sidebar">
              <div className="roastery-feature-card">
                <span className="feature-symbol">✳</span>
                <p className="eyebrow">OUR PHILOSOPHY</p>
                <h3>Small-batch roasted.</h3>
                <p>
                  Carefully selected beans, roasted in small batches for a fresh
                  and flavourful cup.
                </p>
              </div>

              <div className="roastery-values">
                <div>
                  <span>✿</span>
                  <section>
                    <h4>Locally inspired</h4>
                    <p>Ingredients and flavours we love.</p>
                  </section>
                </div>

                <div>
                  <span>❋</span>
                  <section>
                    <h4>Made to order</h4>
                    <p>Freshly prepared, every time.</p>
                  </section>
                </div>

                <div>
                  <span>♡</span>
                  <section>
                    <h4>Made for everyone</h4>
                    <p>Thoughtful choices and simple pleasures.</p>
                  </section>
                </div>
              </div>
            </aside>

            {/* CENTRE MENU LIST */}

            <div className="roastery-menu-panel">
              <div className="menu-panel-heading">
                <div>
                  <p className="eyebrow">EXPLORE OUR SELECTION</p>
                  <h3>The coffee list</h3>
                </div>

                <span className="menu-item-count">
                  {filteredItems.length} ITEMS
                </span>
              </div>

              <div className="menu-filters" aria-label="Filter menu">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={activeCategory === category ? "selected" : ""}
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={activeCategory === category}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="roastery-product-list">
                {filteredItems.map((item) => (
                  <article
                    className="roastery-product"
                    key={item.id}
                    onClick={() => {
                      setSelectedItem(item);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedItem(item);
                      }
                    }}
                    aria-label={`View details for ${item.name}`}
                  >
                    <img
                      className="product-thumbnail"
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                    />

                    <div className="roastery-product-info">
                      <div className="product-title-row">
                        <h4>{item.name}</h4>
                        <strong>{item.price}</strong>
                      </div>

                      <p>{item.description}</p>

                      {item.tag && (
                        <span className="roastery-product-tag">{item.tag}</span>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              <div className="menu-panel-footer">
                <span>BREWED FRESH. SERVED WITH CARE.</span>
                <span>EMBER & OAK</span>
              </div>
            </div>

            {/* RIGHT COLUMN */}

            <aside className="roastery-right">
              <div className="seasonal-card">
                <p className="eyebrow">SEASONAL FEATURE</p>
                <span className="seasonal-star">✳</span>
                <h3>
                  Brown Sugar
                  <br />
                  Oat Latte
                </h3>
                <p>
                  Espresso, creamy oat milk and a touch of warm brown sugar.
                </p>
                <strong>$6.25</strong>
                <span className="seasonal-stamp">
                  HOUSE
                  <br />
                  SPECIAL
                </span>
              </div>

              <div className="roast-card">
                <p className="eyebrow">ROAST PROFILE</p>
                <h3>Our signature blend</h3>
                <p>
                  Notes of chocolate, toasted nuts and a little caramel
                  sweetness.
                </p>
                <div className="roast-level">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <small>MEDIUM ROAST</small>
              </div>

              <div className="roastery-info-card">
                <p className="eyebrow">A LITTLE NOTE</p>
                <h3>Good things take time.</h3>
                <p>
                  Every cup is prepared fresh. Take a moment, enjoy the aroma
                  and stay awhile.
                </p>
                <a href="#visit">COME VISIT US </a>
              </div>
            </aside>
          </div>

          <div className="roastery-bottom">
            <div>
              <span>✧</span>
              <section>
                <h4>Freshly prepared</h4>
                <p>Made fresh when you order.</p>
              </section>
            </div>

            <div>
              <span>◉</span>
              <section>
                <h4>Quality ingredients</h4>
                <p>Thoughtfully selected every day.</p>
              </section>
            </div>

            <div>
              <span>☆</span>
              <section>
                <h4>Your coffee moment</h4>
                <p>A little pause in a busy day.</p>
              </section>
            </div>
          </div>

          <p className="menu-disclaimer">
            Sample menu and prices for this fictional demonstration cafe.
          </p>
        </section>

        {/* QUOTE */}

        <section className="quote-section">
          <p className="eyebrow">OUR KIND OF PLACE</p>

          <h2>
            Come for the coffee.
            <br />
            <em>Stay for the feeling.</em>
          </h2>

          <p>Because life's little moments deserve something special.</p>
        </section>

        {/* GALLERY */}

        <section className="gallery-section" id="gallery">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A GLIMPSE INSIDE</p>
              <h2>Life at Ember & Oak.</h2>
            </div>
          </div>

          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div className="gallery-image" key={image}>
                <img
                  src={image}
                  alt={`Coffee shop atmosphere ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>

        {/* VISIT US */}

        <section className="visit-section" id="visit">
          <div className="visit-content">
            <p className="eyebrow">YOUR TABLE IS WAITING</p>

            <h2>
              Come say
              <br />
              <em>hello.</em>
            </h2>

            <p>
              Find your favourite corner, grab a coffee, and make yourself at
              home. We'd love to see you.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Austin+Texas"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              GET DIRECTIONS
            </a>
          </div>

          <div className="visit-details">
            <div>
              <h3>FIND US</h3>
              <p>Austin, Texas, USA</p>
            </div>

            <div>
              <h3>OPENING HOURS</h3>
              <p>Monday – Friday: 7 AM – 6 PM</p>
              <p>Saturday – Sunday: 8 AM – 5 PM</p>
            </div>

            <div>
              <h3>SAY HELLO</h3>
              <p>Visit us for a fresh cup of coffee.</p>
            </div>

            <p className="demo-note">
              Fictional business details for demonstration only.
            </p>
          </div>
        </section>
        {selectedItem && (
          <div
            className="product-modal-overlay"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="product-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-product-name"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="product-modal-close"
                onClick={() => setSelectedItem(null)}
                aria-label="Close product details"
              >
                ×
              </button>

              <img
                className="product-modal-image"
                src={selectedItem.image}
                alt={selectedItem.name}
              />

              <div className="product-modal-content">
                <p className="eyebrow">MADE FRESH FOR YOU</p>

                <div className="product-modal-title">
                  <h2 id="modal-product-name">{selectedItem.name}</h2>
                  <strong>{selectedItem.price}</strong>
                </div>

                <p className="product-modal-description">
                  {selectedItem.description}
                </p>

                <span className="product-modal-category">
                  {selectedItem.category}
                </span>

                {selectedQuantity === 0 ? (
                  <button
                    className="product-modal-add"
                    onClick={() => changeQuantity(selectedItem.id, 1)}
                  >
                    ADD TO ORDER
                  </button>
                ) : (
                  <div className="product-cart-controls">
                    <span className="cart-control-label">IN YOUR ORDER</span>

                    <div className="cart-control-actions">
                      <button
                        type="button"
                        className="cart-quantity-button"
                        onClick={() => changeQuantity(selectedItem.id, -1)}
                        aria-label={`Decrease ${selectedItem.name} quantity`}
                      >
                        −
                      </button>

                      <strong
                        className="cart-quantity-value"
                        aria-live="polite"
                      >
                        {selectedQuantity}
                      </strong>

                      <button
                        type="button"
                        className="cart-quantity-button"
                        onClick={() => changeQuantity(selectedItem.id, 1)}
                        aria-label={`Increase ${selectedItem.name} quantity`}
                      >
                        +
                      </button>

                      <button
                        type="button"
                        className="cart-remove-button"
                        onClick={() => removeFromCart(selectedItem.id)}
                        aria-label={`Remove ${selectedItem.name} from order`}
                        title="Remove item"
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}

                <p className="order-confirmation" role="status">
                  {selectedQuantity > 0
                    ? `${selectedQuantity} ${selectedQuantity === 1 ? "item" : "items"} of this product in your demo order · ${orderCount} total`
                    : orderCount > 0
                      ? `This item was removed. Your demo order has ${orderCount} ${orderCount === 1 ? "item" : "items"}.`
                      : "Your demo order is currently empty."}
                </p>

                {cartItems.length > 0 && (
                  <button
                    type="button"
                    className="checkout-submit product-checkout-button"
                    onClick={() => {
                      setSelectedItem(null);
                      setCheckoutOpen(true);
                    }}
                  >
                    PROCEED TO CHECKOUT
                  </button>
                )}

                <p className="product-modal-note">
                  Sample ordering experience — no actual order will be placed.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
      {/* CART DRAWER */}

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-drawer-header">
              <div>
                <p className="eyebrow">EMBER & OAK</p>
                <h2 id="cart-drawer-title">Your Order</h2>
                <span>{orderCount} items in your cart</span>
              </div>

              <button
                type="button"
                className="cart-drawer-close"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                ×
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <span className="cart-empty-icon">☕</span>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything yet.</p>

                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    document.getElementById("menu")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                >
                  EXPLORE MENU
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <div className="cart-drawer-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-drawer-item-info">
                        <h3>{item.name}</h3>
                        <span>{item.price}</span>

                        <div className="cart-drawer-quantity">
                          <button
                            type="button"
                            onClick={() => changeQuantity(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                          >
                            −
                          </button>

                          <strong>{cart[item.id]}</strong>

                          <button
                            type="button"
                            onClick={() => changeQuantity(item.id, 1)}
                            aria-label={`Increase ${item.name}`}
                          >
                            +
                          </button>

                          <button
                            type="button"
                            className="cart-drawer-delete"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            title="Remove item"
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <strong className="cart-line-total">
                        $
                        {(
                          Number(item.price.replace("$", "")) * cart[item.id]
                        ).toFixed(2)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="cart-drawer-footer">
                  <div className="cart-subtotal-row">
                    <span>Subtotal</span>
                    <strong>{formattedSubtotal}</strong>
                  </div>

                  <p>Taxes and any additional charges are not included.</p>

                  <button
                    type="button"
                    className="cart-checkout-button"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutOpen(true);
                    }}
                  >
                    CONTINUE TO CHECKOUT
                  </button>

                  <button
                    type="button"
                    className="cart-continue-button"
                    onClick={() => setCartOpen(false)}
                  >
                    CONTINUE SHOPPING
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
      {/* CHECKOUT SECTION */}
      {checkoutOpen && (
        <div className="checkout-overlay">
          <div className="checkout-box">
            <button
              className="checkout-close"
              onClick={() => setCheckoutOpen(false)}
            >
              ×
            </button>

            <p className="section-label">EMBER & OAK</p>
            <h2>Complete Your Order</h2>
            <p className="checkout-description">
              Just a few details before your coffee is ready.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const formData = new FormData(e.currentTarget);

                const newOrder = {
                  orderId: `EO-${Date.now().toString().slice(-6)}`,
                  customerName: formData.get("customerName"),
                  phone: formData.get("phone"),
                  pickupTime: formData.get("pickupTime"),
                  items: cartItems.map((item) => ({
                    ...item,
                    quantity: cart[item.id],
                  })),
                  total: formattedSubtotal,
                  status: "Order Placed",
                };
                setOrderHistory((previousOrders) => {
                  const updatedOrders = [newOrder, ...previousOrders];

                  try {
                    localStorage.setItem(
                      "emberOakOrderHistory",
                      JSON.stringify(updatedOrders),
                    );
                  } catch (error) {
                    console.error("Unable to save order history:", error);
                  }

                  return updatedOrders;
                });

                setOrderDetails(newOrder);
                setOrderPlaced(true);
                setCheckoutOpen(false);
                setCart({});
              }}
            >
              <label>Full Name</label>
              <input
                type="text"
                name="customerName"
                placeholder="Enter your name"
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />

              <label>Pickup Time</label>
              <select name="pickupTime" required defaultValue="">
                <option value="" disabled>
                  Select pickup time
                </option>
                <option value="As soon as possible">As soon as possible</option>
                <option value="15 minutes">In 15 minutes</option>
                <option value="30 minutes">In 30 minutes</option>
                <option value="45 minutes">In 45 minutes</option>
              </select>

              <div className="checkout-total">
                <span>Order Total</span>
                <strong>{formattedSubtotal}</strong>
              </div>

              <button type="submit" className="checkout-submit">
                PLACE ORDER
              </button>
            </form>
          </div>
        </div>
      )}
      {/* ORDER CONFIRMATION */}
      {orderPlaced && orderDetails && (
        <div className="confirmation-overlay">
          <div className="confirmation-box">
            <div className="confirmation-icon">✓</div>

            <p className="section-label">EMBER & OAK</p>

            <h2>Order Confirmed!</h2>

            <p className="confirmation-message">
              Thank you, {orderDetails.customerName}. Your coffee moment is
              getting ready.
            </p>

            <div className="confirmation-order-id">
              <span>ORDER NUMBER</span>
              <strong>{orderDetails.orderId}</strong>
            </div>

            <div className="confirmation-details">
              <div>
                <span>Customer</span>
                <strong>{orderDetails.customerName}</strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>{orderDetails.phone}</strong>
              </div>

              <div>
                <span>Pickup Time</span>
                <strong>{orderDetails.pickupTime}</strong>
              </div>
            </div>

            <div className="confirmation-items">
              <h3>Order Summary</h3>

              {orderDetails.items.map((item) => (
                <div className="confirmation-item" key={item.id}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <strong>
                    $
                    {(
                      Number(item.price.replace("$", "")) * item.quantity
                    ).toFixed(2)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="confirmation-total">
              <span>Total Amount</span>
              <strong>{orderDetails.total}</strong>
            </div>

            <p className="confirmation-note">
              This is a demo order. No actual order has been sent to a cafe.
            </p>

            <button
              className="confirmation-home-button"
              onClick={() => {
                setOrderPlaced(false);
                setOrderDetails(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              BACK TO HOME
            </button>
          </div>
        </div>
      )}
      {/* ORDER HISTORY DRAWER */}
      {ordersOpen && (
        <div className="cart-overlay" onClick={() => setOrdersOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer-header">
              <div>
                <p className="section-label">EMBER & OAK</p>
                <h2>My Orders</h2>
                <p>{orderHistory.length} previous orders</p>
              </div>

              <button
                className="cart-close"
                onClick={() => setOrdersOpen(false)}
              >
                ×
              </button>
            </div>

            {orderHistory.length === 0 ? (
              <div className="cart-empty">
                <h3>No orders yet</h3>
                <p>Your coffee journey starts here.</p>
                <button onClick={() => setOrdersOpen(false)}>CLOSE</button>
              </div>
            ) : (
              <div className="cart-items-list">
                {orderHistory.map((order) => (
                  <div className="history-order" key={order.orderId}>
                    <div className="history-order-heading">
                      <div>
                        <span>ORDER NUMBER</span>
                        <strong>{order.orderId}</strong>
                      </div>
                      <span className="history-status">CONFIRMED</span>
                    </div>

                    <p className="history-customer">
                      {order.customerName} · {order.pickupTime}
                    </p>

                    {/* ORDER TRACKING */}
                    <div className="order-tracking">
                      <p className="tracking-title">ORDER TRACKING</p>

                      {["Order Placed", "Preparing", "Ready for Pickup"].map(
                        (step, index) => {
                          const currentIndex = [
                            "Order Placed",
                            "Preparing",
                            "Ready for Pickup",
                          ].indexOf(order.status || "Order Placed");

                          return (
                            <div
                              className={`tracking-step ${
                                index <= currentIndex ? "completed" : ""
                              }`}
                              key={step}
                            >
                              <span className="tracking-dot">
                                {index < currentIndex ? "✓" : index + 1}
                              </span>

                              <div className="tracking-info">
                                <strong>{step}</strong>
                                <small>
                                  {index === 0 &&
                                    "Your order has been received."}
                                  {index === 1 &&
                                    "Your coffee is being prepared."}
                                  {index === 2 &&
                                    "Your order is ready for pickup."}
                                </small>
                              </div>
                            </div>
                          );
                        },
                      )}
                    </div>

                    {order.items.map((item) => (
                      <div className="confirmation-item" key={item.id}>
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <strong>
                          $
                          {(
                            Number(item.price.replace("$", "")) * item.quantity
                          ).toFixed(2)}
                        </strong>
                      </div>
                    ))}

                    <div className="history-order-total">
                      <span>Total</span>
                      <strong>{order.total}</strong>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ADMIN PANEL */}
      {adminOpen && (
        <div className="cart-overlay" onClick={() => setAdminOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            {!isAdminAuthenticated ? (
              <>
                <div className="cart-drawer-header">
                  <div>
                    <p className="section-label">EMBER & OAK</p>
                    <h2>Admin Login</h2>
                    <p>Sign in to manage customer orders</p>
                  </div>

                  <button
                    className="cart-close"
                    onClick={() => setAdminOpen(false)}
                  >
                    ×
                  </button>
                </div>

                <form className="admin-login-form" onSubmit={handleAdminLogin}>
                  <label>Username</label>
                  <input
                    type="text"
                    placeholder="Enter username"
                    value={adminUsername}
                    onChange={(e) => setAdminUsername(e.target.value)}
                    required
                  />

                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    required
                  />

                  {adminError && (
                    <p className="admin-login-error">{adminError}</p>
                  )}

                  <button type="submit" className="admin-login-submit">
                    LOGIN TO DASHBOARD
                  </button>
                </form>
              </>
            ) : (
              <>
                <div className="cart-drawer-header">
                  <div>
                    <p className="section-label">EMBER & OAK</p>
                    <h2>Admin Dashboard</h2>
                    <p>{orderHistory.length} total orders</p>
                  </div>

                  <button
                    className="cart-close"
                    onClick={() => setAdminOpen(false)}
                  >
                    ×
                  </button>
                </div>

                <div className="admin-logout-area">
                  <button
                    type="button"
                    className="admin-logout-button"
                    onClick={() => {
                      setIsAdminAuthenticated(false);
                      setAdminError("");
                    }}
                  >
                    LOG OUT
                  </button>
                </div>

                <div className="cart-items-list">
                  {orderHistory.length === 0 ? (
                    <div className="cart-empty">
                      <h3>No orders yet</h3>
                      <p>Customer orders will appear here.</p>
                    </div>
                  ) : (
                    orderHistory.map((order) => (
                      <div className="history-order" key={order.orderId}>
                        <div className="history-order-heading">
                          <div>
                            <span>ORDER NUMBER</span>
                            <strong>{order.orderId}</strong>
                          </div>
                          <span className="history-status">
                            {order.status || "Order Placed"}
                          </span>
                        </div>

                        <p className="history-customer">
                          Customer: {order.customerName}
                        </p>

                        <p className="history-customer">Phone: {order.phone}</p>

                        <p className="history-customer">
                          Pickup: {order.pickupTime}
                        </p>

                        {order.items.map((item) => (
                          <div className="confirmation-item" key={item.id}>
                            <span>
                              {item.name} × {item.quantity}
                            </span>
                          </div>
                        ))}

                        <div className="history-order-total">
                          <span>Total</span>
                          <strong>{order.total}</strong>
                        </div>

                        <label className="admin-status-label">
                          UPDATE ORDER STATUS
                        </label>

                        <select
                          value={order.status || "Order Placed"}
                          onChange={(e) => {
                            const updatedOrders = orderHistory.map((o) =>
                              o.orderId === order.orderId
                                ? { ...o, status: e.target.value }
                                : o,
                            );

                            setOrderHistory(updatedOrders);

                            localStorage.setItem(
                              "emberOakOrderHistory",
                              JSON.stringify(updatedOrders),
                            );
                          }}
                        >
                          <option value="Order Placed">Order Placed</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Ready for Pickup">
                            Ready for Pickup
                          </option>
                        </select>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="logo footer-logo">
          EMBER <span>&</span> OAK
          <small>COFFEE HOUSE</small>
        </a>

        <p>MADE FOR SLOWER, BETTER DAYS.</p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>

        <div className="footer-bottom">
          © 2026 EMBER & OAK — FICTIONAL DEMO PROJECT
        </div>
      </footer>

      {/* MOBILE QUICK ACTIONS */}

      <div className="mobile-quick-actions">
        <a href="#menu">
          <span>☕</span>
          Menu
        </a>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Austin+Texas"
          target="_blank"
          rel="noreferrer"
        >
          <span></span>
          Directions
        </a>

        <a href="#visit">
          <span>⌖</span>
          Visit Us
        </a>
      </div>
    </div>
  );
}

export default App;
