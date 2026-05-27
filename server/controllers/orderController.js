import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const createOrder = async (req, res) => {
  const { customer, items, paymentMethod = 'cod' } = req.body;
  if (!customer || !items?.length) {
    return res.status(400).json({ message: 'Missing customer or items' });
  }

  const ids = items.map((i) => i.product);
  const dbProducts = await Product.find({ _id: { $in: ids } });
  const map = new Map(dbProducts.map((p) => [String(p._id), p]));

  const orderItems = items.map((i) => {
    const p = map.get(String(i.product));
    if (!p) throw new Error(`Product ${i.product} not found`);
    return {
      product: p._id,
      name: p.name,
      image: p.image,
      price: p.price,
      quantity: Math.max(1, Number(i.quantity) || 1),
    };
  });

  const itemsTotal = orderItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const shippingFee = itemsTotal >= 3000 ? 0 : 250;
  const total = itemsTotal + shippingFee;

  const order = await Order.create({
    user: req.user?._id ?? null,
    customer,
    items: orderItems,
    itemsTotal,
    shippingFee,
    total,
    paymentMethod,
  });

  res.status(201).json(order);
};

export const getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
};

export const listOrders = async (_req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
};
