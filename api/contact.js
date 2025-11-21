import nodemailer from 'nodemailer';

// Simple serverless handler compatible with Vercel (and other platforms that
// support ESM serverless functions). Expects env vars set for SMTP.

const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN || '*';

export default async function handler(req, res) {
  // CORS headers for preflight and responses
  res.setHeader('Access-Control-Allow-Origin', ALLOW_ORIGIN);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, phone, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Nome, Email e Mensagem são obrigatórios.' });
  }

  // Configure transporter using environment variables
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '465', 10),
    secure: (process.env.SMTP_SECURE === 'true') || parseInt(process.env.SMTP_PORT || '465', 10) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const TARGET_EMAIL = (process.env.CONTACT_EMAIL_RECEIVER || process.env.SMTP_USER || '').split(',')[0].trim();

  const mailOptions = {
    from: `"${name}" <${process.env.SMTP_USER}>`,
    to: TARGET_EMAIL,
    replyTo: email,
    subject: `[Contato Site] Nova Mensagem de ${name}`,
    html: `
      <h2>Mensagem do Formulário de Contato</h2>
      <p><strong>Nome:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Telefone:</strong> ${phone || 'Não fornecido'}</p>
      <p><strong>Mensagem:</strong></p>
      <p style="white-space: pre-wrap; padding: 10px; border: 1px solid #ccc;">${message}</p>
    `
  };

  try {
    // Verify transporter (will throw if creds invalid)
    await transporter.verify();
  } catch (err) {
    console.error('SMTP verify failed:', err && err.message ? err.message : err);
    return res.status(500).json({ message: 'Falha na configuração SMTP. Verifique variáveis de ambiente.' });
  }

  try {
    await transporter.sendMail(mailOptions);
    console.log('Contato enviado para', TARGET_EMAIL);
    return res.status(200).json({ message: 'Mensagem enviada com sucesso.' });
  } catch (error) {
    console.error('Erro ao enviar email:', error && error.message ? error.message : error);
    return res.status(500).json({ message: 'Falha ao enviar email. Verifique as credenciais SMTP.' });
  }
}
