const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const menu = [
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 299,
    badge: 'Chef favorite',
    description: 'Classic tomato, mozzarella, and basil on a thin crust.',
  },
  {
    id: 'smoky-burger',
    name: 'Smoky Veg Burger',
    category: 'Burgers',
    price: 199,
    badge: 'Best seller',
    description: 'Loaded with crisp vegetables, cheese, and smoky sauce.',
  },
  {
    id: 'paneer-wrap',
    name: 'Paneer Wrap',
    category: 'Wraps',
    price: 179,
    badge: 'Fresh roll',
    description: 'Grilled paneer, crunchy veggies, and tangy mint mayo.',
  },
  {
    id: 'spicy-noodles',
    name: 'Spicy Noodles Bowl',
    category: 'Bowls',
    price: 219,
    badge: 'Fiery choice',
    description: 'Wok-tossed noodles with vegetables and spicy glaze.',
  },
  {
    id: 'falooda',
    name: 'Rose Falooda',
    category: 'Desserts',
    price: 129,
    badge: 'Cool down',
    description: 'Milk dessert with rose syrup, sabja seeds, and ice cream.',
  },
  {
    id: 'mango-lassi',
    name: 'Mango Lassi',
    category: 'Drinks',
    price: 99,
    badge: 'Fresh sip',
    description: 'Creamy yogurt drink blended with ripe mango pulp.',
  },
];

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'food-service' });
});

app.get('/food', (req, res) => {
  res.json(menu);
});

app.listen(PORT, () => console.log(`Food Service running on ${PORT}`));