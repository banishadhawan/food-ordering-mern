import React, { useEffect, useState } from 'react';
import './App.css';

const hostName = typeof window !== 'undefined' && window.location.hostname ? window.location.hostname : 'localhost';
const serviceUrls = {
  food: process.env.REACT_APP_FOOD_SERVICE_URL || `http://${hostName}:5001`,
  order: process.env.REACT_APP_ORDER_SERVICE_URL || `http://${hostName}:5002`,
  payment: process.env.REACT_APP_PAYMENT_SERVICE_URL || `http://${hostName}:5003`,
};

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const defaultForm = {
  customerName: '',
  deliveryMode: 'pickup',
  note: '',
};

const menuCatalog = [
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 299,
    badge: 'Chef favorite',
    description: 'Classic tomato, mozzarella, and basil on a thin crust.',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'truffle-mushroom-pizza',
    name: 'Truffle Mushroom Pizza',
    category: 'Pizza',
    price: 399,
    badge: 'Premium pick',
    description: 'Garlic cream, roasted mushrooms, and mozzarella with a truffle finish.',
    image: '/truffle_mushroom_pizza.png',
  },
  {
    id: 'tandoori-paneer-pizza',
    name: 'Tandoori Paneer Pizza',
    category: 'Pizza',
    price: 349,
    badge: 'Bold flavour',
    description: 'Spiced paneer, onions, peppers, and smoky tandoori sauce.',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80&sat=-10',
  },
  {
    id: 'smoky-burger',
    name: 'Smoky Veg Burger',
    category: 'Burgers',
    price: 199,
    badge: 'Best seller',
    description: 'Loaded with crisp vegetables, cheese, and smoky sauce.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'crispy-chicken-burger',
    name: 'Crispy Chicken Burger',
    category: 'Burgers',
    price: 249,
    badge: 'Crunchy bite',
    description: 'Golden fried chicken, lettuce, and tangy burger sauce.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80&sat=-20',
  },
  {
    id: 'spicy-paneer-burger',
    name: 'Spicy Paneer Burger',
    category: 'Burgers',
    price: 229,
    badge: 'Street style',
    description: 'Grilled paneer patty with chilli mayo and fresh slaw.',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'paneer-wrap',
    name: 'Paneer Wrap',
    category: 'Wraps',
    price: 179,
    badge: 'Fresh roll',
    description: 'Grilled paneer, crunchy veggies, and tangy mint mayo.',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'falafel-wrap',
    name: 'Falafel Wrap',
    category: 'Wraps',
    price: 159,
    badge: 'Light and filling',
    description: 'Falafel, hummus, cucumber, and pickled onions in a soft wrap.',
    image:
      'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'shawarma-wrap',
    name: 'Shawarma Wrap',
    category: 'Wraps',
    price: 189,
    badge: 'Loaded wrap',
    description: 'Smoky shawarma filling, garlic sauce, and crisp greens.',
    image: '/shawarma_wrap.png',
  },
  {
    id: 'spicy-noodles',
    name: 'Spicy Noodles Bowl',
    category: 'Bowls',
    price: 219,
    badge: 'Fiery choice',
    description: 'Wok-tossed noodles with vegetables and spicy glaze.',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'teriyaki-rice-bowl',
    name: 'Teriyaki Rice Bowl',
    category: 'Bowls',
    price: 259,
    badge: 'Balanced bowl',
    description: 'Steamed rice, teriyaki vegetables, and sesame drizzle.',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'burrito-bowl',
    name: 'Burrito Bowl',
    category: 'Bowls',
    price: 279,
    badge: 'Hearty meal',
    description: 'Rice, beans, salsa, corn, and avocado with a zesty finish.',
    image:
      'https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'falooda',
    name: 'Rose Falooda',
    category: 'Desserts',
    price: 129,
    badge: 'Cool down',
    description: 'Milk dessert with rose syrup, sabja seeds, and ice cream.',
    image:
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'brownie-sundae',
    name: 'Brownie Sundae',
    category: 'Desserts',
    price: 149,
    badge: 'Chocolate fix',
    description: 'Warm brownie, vanilla ice cream, and rich chocolate sauce.',
    image:
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mango-cheesecake-jar',
    name: 'Mango Cheesecake Jar',
    category: 'Desserts',
    price: 169,
    badge: 'Fresh dessert',
    description: 'Creamy cheesecake layers with mango compote in a jar.',
    image:
      'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mango-lassi',
    name: 'Mango Lassi',
    category: 'Drinks',
    price: 99,
    badge: 'Fresh sip',
    description: 'Creamy yogurt drink blended with ripe mango pulp.',
    image: '/mango_lassi.png',
  },
  {
    id: 'cold-coffee-frappe',
    name: 'Cold Coffee Frappe',
    category: 'Drinks',
    price: 119,
    badge: 'Icy brew',
    description: 'Chilled coffee blend with milk foam and a caramel swirl.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'strawberry-mojito',
    name: 'Strawberry Mojito',
    category: 'Drinks',
    price: 129,
    badge: 'Sparkling refresh',
    description: 'Mint, strawberry, and lime topped with sparkling soda.',
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80',
  },
];

const menuCatalogById = new Map(menuCatalog.map((item) => [item.id, item]));

function mergeMenuCatalog(remoteItems = []) {
  const remoteById = new Map(remoteItems.map((item) => [item.id, item]));

  const mergedBaseItems = menuCatalog.map((item) => ({
    ...item,
    ...(remoteById.get(item.id) || {}),
    image: (remoteById.get(item.id) || {}).image || item.image,
  }));

  const additionalRemoteItems = remoteItems
    .filter((item) => !menuCatalogById.has(item.id))
    .map((item) => ({
      ...item,
      image:
        item.image ||
        'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80',
    }));

  return [...mergedBaseItems, ...additionalRemoteItems];
}

function formatMoney(amount) {
  return currencyFormatter.format(amount);
}

function App() {
  const [menu, setMenu] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [menuStatus, setMenuStatus] = useState('loading');
  const [feedback, setFeedback] = useState('');
  const [orderResult, setOrderResult] = useState(null);
  const [paymentResult, setPaymentResult] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [orderLoading, setOrderLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    async function loadMenu() {
      try {
        setMenuStatus('loading');
        const response = await fetch(`${serviceUrls.food}/food`);
        if (!response.ok) {
          throw new Error('Unable to load menu');
        }

        const payload = await response.json();
        const items = Array.isArray(payload) ? payload : payload.items || [];
        setMenu(mergeMenuCatalog(items));
        setMenuStatus('ready');
      } catch (error) {
        setMenuStatus('error');
        setFeedback(error.message || 'Failed to fetch menu');
      }
    }

    loadMenu();
  }, []);

  useEffect(() => {
    async function loadRecentOrders() {
      try {
        const response = await fetch(`${serviceUrls.order}/orders`);
        if (!response.ok) {
          return;
        }

        const payload = await response.json();
        setRecentOrders(Array.isArray(payload.orders) ? payload.orders : []);
      } catch (error) {
        return;
      }
    }

    loadRecentOrders();
  }, []);

  const categories = ['All', ...new Set(menu.map((item) => item.category).filter(Boolean))];
  const filteredMenu = activeCategory === 'All' ? menu : menu.filter((item) => item.category === activeCategory);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  function addToCart(item) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        );
      }

      return [...currentCart, { ...item, quantity: 1 }];
    });

    setFeedback(`${item.name} added to cart.`);
  }

  function updateQuantity(itemId, delta) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeItem(itemId) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== itemId));
  }

  function clearOrder() {
    setCart([]);
    setOrderResult(null);
    setPaymentResult(null);
    setFeedback('Cart cleared.');
  }

  async function refreshRecentOrders() {
    const response = await fetch(`${serviceUrls.order}/orders`);
    if (!response.ok) {
      return;
    }

    const payload = await response.json();
    setRecentOrders(Array.isArray(payload.orders) ? payload.orders : []);
  }

  async function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
      setFeedback('Add at least one item before placing an order.');
      return;
    }

    setOrderLoading(true);
    setPaymentResult(null);
    setFeedback('');

    try {
      const response = await fetch(`${serviceUrls.order}/order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerName: form.customerName || 'Guest',
          deliveryMode: form.deliveryMode,
          note: form.note,
          items: cart,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || 'Order could not be created.');
      }

      setOrderResult(payload.order);
      setFeedback('Order confirmed. Running payment mock...');
      await refreshRecentOrders();
      
      // Auto-run mock payment with the newly created order
      await mockPayment(payload.order);
      
      // Clear the cart on successful order
      setCart([]);
    } catch (error) {
      setFeedback(error.message || 'Order submission failed.');
    } finally {
      setOrderLoading(false);
    }
  }

  async function mockPayment(orderData = null) {
    const targetOrder = orderData || orderResult;
    if (!targetOrder) {
      setFeedback('Place the order first, then trigger the payment mock.');
      return;
    }

    setPaymentLoading(true);
    setFeedback('Running mock payment...');

    try {
      const response = await fetch(`${serviceUrls.payment}/payment/mimic`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId: targetOrder.orderId,
          amount: targetOrder.total,
          customerName: targetOrder.customerName,
          items: targetOrder.items,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || 'Payment mock failed.');
      }

      setPaymentResult(payload);
      setFeedback('Payment flow completed with mock response.');
      await refreshRecentOrders();
    } catch (error) {
      setFeedback(error.message || 'Payment mock failed.');
    } finally {
      setPaymentLoading(false);
    }
  }

  const latestOrder = recentOrders[0];

  return (
    <>
      <nav className="top-nav">
        <div className="nav-brand">
          <i className="fa-solid fa-utensils" aria-hidden="true" />
          <span style={{ marginLeft: 6 }}>FoodieFlow</span>
        </div>
        <button className="cart-toggle-btn" onClick={() => setIsCartOpen(!isCartOpen)}>
          <span>Cart</span>
          <span className="cart-badge">{cartCount}</span>
          <span>{formatMoney(cartTotal)}</span>
        </button>
      </nav>

      <main className="app-shell">
        <section className="hero">
          <div>
            <span className="eyebrow">Food Ordering MERN Microservices</span>
            <h1>Build a real menu, place any order, and finish with a payment mock.</h1>
            <p>
              The frontend is interactive, the food service provides live menu data, the order service
              calculates totals, and the payment service stays as a mock integration.
            </p>
            
          </div>

          <aside className="hero-card">
            <img src="/hero_image.png" alt="Delicious gourmet burger" className="hero-image" />
          </aside>
        </section>

      <section className="content-grid">
        <section className="panel">
          <div className="panel-header">
            <div>
              <p className="card-label">Menu</p>
              <h3>Choose any food item and build your own order.</h3>
            </div>
            <span className="live-badge">Live from food-service</span>
          </div>

          <div className="filter-row">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`chip ${activeCategory === category ? 'chip-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {menuStatus === 'error' ? (
            <div className="empty-state">
              <h4>Menu could not load.</h4>
              <p>{feedback}</p>
            </div>
          ) : null}

          <div className="menu-grid">
            {filteredMenu.map((item) => (
              <article key={item.id} className="menu-card">
                <div className="menu-card-image-wrap">
                  <img className="menu-card-image" src={item.image} alt={item.name} loading="lazy" />
                  <span className="price-pill">{formatMoney(item.price)}</span>
                </div>
                <div className="menu-card-top">
                  <span className="category-tag">{item.category || 'Popular'}</span>
                  <span className="item-badge">{item.badge || 'Freshly prepared'}</span>
                </div>
                <h4>{item.name}</h4>
                <p>{item.description}</p>
                <div className="menu-card-footer">
                  <span>{item.serving || 'Made to order'}</span>
                  <button type="button" onClick={() => addToCart(item)}>
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>

      <div className={`drawer-backdrop ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)} />

      <aside className={`panel checkout-panel ${isCartOpen ? 'checkout-open' : ''}`}>
        <div className="panel-header">
          <div>
            <p className="card-label">Checkout</p>
            <h3>Review cart & place order</h3>
          </div>
          <button className="close-drawer-btn" onClick={() => setIsCartOpen(false)}>
            ✕
          </button>
        </div>

        <form className="checkout-form" onSubmit={placeOrder}>
          <label>
            Customer name
            <input
              value={form.customerName}
              onChange={(event) => setForm({ ...form, customerName: event.target.value })}
              placeholder="Enter your name"
            />
          </label>

          <div className="split-grid">
            <label>
              Order type
              <select
                value={form.deliveryMode}
                onChange={(event) => setForm({ ...form, deliveryMode: event.target.value })}
              >
                <option value="pickup">Pickup</option>
                <option value="delivery">Delivery</option>
                <option value="dine-in">Dine-in</option>
              </select>
            </label>

            <label>
              Special note
              <input
                value={form.note}
                onChange={(event) => setForm({ ...form, note: event.target.value })}
                placeholder="No onion, extra spicy..."
              />
            </label>
          </div>

          <div className="cart-list">
            {cart.length === 0 ? (
              <div className="empty-state compact">
                <h4>Your cart is empty.</h4>
                <p>Add items from the menu to start ordering.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div>
                    <strong>{item.name}</strong>
                    <p>
                      {formatMoney(item.price)} x {item.quantity}
                    </p>
                  </div>
                  <div className="cart-actions">
                    <button type="button" onClick={() => updateQuantity(item.id, -1)}>
                      -
                    </button>
                    <button type="button" onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </button>
                    <button type="button" className="ghost-button" onClick={() => removeItem(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="total-row">
            <span>Total</span>
            <strong>{formatMoney(cartTotal)}</strong>
          </div>

          <div className="button-row">
            <button type="submit" className="primary-button" disabled={orderLoading || cart.length === 0}>
              {orderLoading ? 'Processing...' : 'Buy Now'}
            </button>
            <button type="button" className="ghost-button" onClick={clearOrder}>
              Clear
            </button>
          </div>
        </form>

        <div className="result-card">
          <h4>Order Details</h4>
          {orderResult ? (
            <div>
              <p>{orderResult.customerName}</p>
              <p>{orderResult.deliveryMode}</p>
              <p>{formatMoney(orderResult.total)}</p>
            </div>
          ) : (
            <p>No order placed yet.</p>
          )}
        </div>

        <div className="result-card">
          <h4>Payment Status</h4>
          {paymentResult ? (
            <div>
              <p style={{color: 'var(--success)', fontWeight: 'bold'}}>{paymentResult.message}</p>
              <p>Txn ID: {paymentResult.transactionId}</p>
            </div>
          ) : (
            <p>Automated payment mock pending.</p>
          )}
        </div>

        {feedback ? <div className="feedback-banner">{feedback}</div> : null}
      </aside>
    </>
  );
}

export default App;
