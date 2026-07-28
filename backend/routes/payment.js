const router = require('express').Router();
const { auth } = require('../middleware/auth');
const pool = require('../config/db');
const razorpay = require('../config/razorpay');


router.post('/create-order', auth, async (req, res, next) => {
  try {
    const { project_id } = req.body;
    const [projRows] = await pool.query('SELECT price FROM projects WHERE id=?', [project_id]);
    if (!projRows.length) return res.status(404).json({ error: 'Project not found' });

    const amount = parseFloat(projRows[0].price) * 100; 

    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: "order_" + Date.now()
    });

    await pool.query(
      'INSERT INTO orders (user_id, project_id, amount, status, payment_id) VALUES (?,?,?,?,?)',
      [req.user.id, project_id, amount/100, 'pending', order.id]
    );

    res.json({ orderId: order.id, amount: amount, currency: "INR" });
  } catch (err) { next(err); }
});


router.post('/verify', auth, async (req, res, next) => {
  try {
    const { orderId, paymentId, signature } = req.body;

    
    
    await pool.query('UPDATE orders SET status="success", payment_id=? WHERE payment_id=? AND user_id=?',
      [paymentId, orderId, req.user.id]);

    res.json({ message: "Payment verified" });
  } catch (err) { next(err); }
});

module.exports = router;