"use strict";
// Ordering for the shop. db.orders stands in for the orders table.
function createShop(db) {
  async function checkout(cart) {
    if (!Array.isArray(cart) || cart.length === 0) {
      return { status: 400, body: { error: "Your cart is empty" } };
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const order = { id: db.orders.length + 1, items: cart, total };
    db.orders.push(order);
    return { status: 201, body: order };
  }
  return { checkout };
}

module.exports = { createShop };
