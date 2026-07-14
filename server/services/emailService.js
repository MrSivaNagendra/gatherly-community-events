const nodemailer = require('nodemailer');

function transporter() {
  if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) return null;
  return nodemailer.createTransport({ host: process.env.EMAIL_HOST, port: Number(process.env.EMAIL_PORT || 587), secure: Number(process.env.EMAIL_PORT) === 465, auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASSWORD } });
}
async function send({ to, subject, html }) {
  const transport = transporter();
  if (!transport) { console.log(`[Email pending configuration] ${subject} -> ${to}`); return { skipped: true }; }
  try { return await transport.sendMail({ from: process.env.EMAIL_FROM || `Gatherly <${process.env.EMAIL_USER}>`, to, subject, html }); }
  catch (error) { console.error(`Email delivery failed for ${to}: ${error.message}`); return { failed: true }; }
}
exports.sendWelcomeEmail = (user) => send({ to: user.email, subject: 'Welcome to Gatherly!', html: `<div style="font-family:Arial;max-width:600px;margin:auto"><h1 style="color:#22543d">Welcome, ${user.name}!</h1><p>Your Gatherly account is ready. Discover events, connect with your community and create memorable experiences.</p><p><strong>Account role:</strong> ${user.role}</p><p style="color:#66736c">— The Gatherly team</p></div>` });
exports.sendRegistrationEmail = (user, event, registration) => send({ to: user.email, subject: `${registration.status === 'registered' ? 'Registration confirmed' : 'Waitlist update'} — ${event.title}`, html: `<div style="font-family:Arial;max-width:600px;margin:auto"><h1 style="color:#22543d">${registration.status === 'registered' ? 'Your spot is confirmed!' : 'You are on the waitlist'}</h1><h2>${event.title}</h2><p><strong>Date:</strong> ${new Date(event.startDate).toLocaleString('en-IN')}</p><p><strong>Location:</strong> ${event.location}</p><p><strong>Registration:</strong> ${registration.registrationType}${registration.teamName ? ` — ${registration.teamName}` : ''}</p><p><strong>Seats:</strong> ${registration.groupSize}</p><p style="color:#66736c">You can manage this registration from your Gatherly dashboard.</p></div>` });
