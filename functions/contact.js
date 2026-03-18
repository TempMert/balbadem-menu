const resend = require('resend');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };

  const { name, email, phone, message } = JSON.parse(event.body);
  if (!name || !email || !message) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Missing fields' }) };
  }

  try {
    const resendApi = resend(process.env.RESEND_API_KEY);
    await resendApi.sendEmail({
      from: 'Balbadem <onay@balbadem.com>',
      to: 'info@balbadem.com',
      subject: `Yeni Mesaj: ${name}`,
      text: `İsim: ${name}\nEmail: ${email}\nTelefon: ${phone || '-'}\n\nMesaj:\n${message}`,
      reply_to: email,
    });
    return { statusCode: 200, body: JSON.stringify({ success: true }) };
  } catch (err) {
    console.error('Contact error:', err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Email gönderilemedi' }) };
  }
};
