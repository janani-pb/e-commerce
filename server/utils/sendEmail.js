import nodemailer from 'nodemailer';

const sendEmail = async ({ to, subject, html }) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"VyaparConnect" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });
};

export const sendOrderNotification = async (seller, order, type) => {
  const subjects = {
    new: '🛒 New Order Received!',
    confirmed: '✅ Order Confirmed',
    dispatched: '🚚 Order Dispatched',
    delivered: '📦 Order Delivered',
    cancelled: '❌ Order Cancelled',
    rejected: '⛔ Order Rejected',
  };

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1B6B3A;">VyaparConnect</h2>
      <h3>${subjects[type]}</h3>
      <p>Order ID: <strong>#${order._id.toString().slice(-8).toUpperCase()}</strong></p>
      <p>Total Amount: <strong>₹${order.totalAmount.toLocaleString('en-IN')}</strong></p>
      <p>Items: ${order.items.length} product(s)</p>
      <hr style="border: 1px solid #eee;" />
      <p style="color: #666;">Log in to VyaparConnect to view full details.</p>
    </div>
  `;

  try {
    await sendEmail({ to: seller.email, subject: subjects[type], html });
  } catch (error) {
    console.error('Email send error:', error.message);
  }
};

export default sendEmail;
