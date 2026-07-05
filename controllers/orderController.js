import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  const order = new Order({
    user: req.user.id,
    items: req.body.items,
    totalPrice: req.body.totalPrice
  });

  await order.save();
  res.json(order);
};