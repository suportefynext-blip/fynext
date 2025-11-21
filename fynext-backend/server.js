// fynext-backend/server.js - VERSÃO FINAL SEM ERROS DE SINTAXE

import 'dotenv/config.js'; 
import express from 'express'; // 👈 EXPRESS DECLARADO COM 'IMPORT'
import cors from 'cors'; 
import nodemailer from 'nodemailer';

const app = express();
// Usa a porta fornecida pelo ambiente (Hostinger) ou 3001 como fallback
const PORT = process.env.PORT || 3001; 

// ===================================================================
// 1. Configurações Middleware - CORS E JSON
// ===================================================================
app.use(cors({
    origin: [
        'http://localhost:3000', 
        'http://127.0.0.1:3000', 
        'http://localhost:3001', 
        'https://fynext.site' 
    ],
    methods: ['POST', 'GET', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200
}));

// Usando os middlewares built-in do Express para analisar JSON
app.use(express.json()); 

// Fallback CORS middleware: garante cabeçalhos mesmo se um proxy/provedor
// em produção remover/filtrar os cabeçalhos criados pelo pacote `cors`.
app.use((req, res, next) => {
    const origin = req.headers.origin || '*';
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    if (req.method === 'OPTIONS') return res.sendStatus(200);
    next();
});

// Debug logger para ajudar a diagnosticar problemas de CORS em produção.
// Em produção, você pode comentar ou remover este middleware após a investigação.
app.use((req, res, next) => {
    const origin = req.headers.origin || '-';
    console.log(`[CORS DEBUG] ${new Date().toISOString()} - ${req.method} ${req.url} - Origin: ${origin}`);
    next();
});
// Configuração do Nodemailer
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '465', 10), 
    secure: (process.env.SMTP_SECURE === 'true') || parseInt(process.env.SMTP_PORT || '465', 10) === 465, 
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS 
    }
});

const TARGET_EMAIL = process.env.CONTACT_EMAIL_RECEIVER || process.env.SMTP_USER;

// Verifica a conexão SMTP ao iniciar para facilitar diagnóstico.
transporter.verify((err, success) => {
    if (err) {
        console.warn('⚠️ Falha ao verificar conexão SMTP:', err && err.message ? err.message : err);
        console.warn('Verifique as variáveis de ambiente: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS e SMTP_SECURE.');
    } else {
        console.log('✅ SMTP pronto para envio (host:', process.env.SMTP_HOST, 'port:', process.env.SMTP_PORT || '465', ')');
    }
});


// ===================================================================
// 2. ROTA: Formulário de Contato (/contact)
// ===================================================================
// Rota sem o /api/ para funcionar no proxy da Hostinger
// Extrai o handler para reutilizar também em /api/contact
const handleContact = async (req, res) => { 
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).send({ message: 'Nome, Email e Mensagem são obrigatórios.' });
    }

    const mailOptions = {
        from: `"${name}" <${process.env.SMTP_USER}>`, 
        to: TARGET_EMAIL.split(',')[0].trim(), 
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
        await transporter.sendMail(mailOptions);
        console.log('✅ Mensagem do Contato enviada com sucesso para:', TARGET_EMAIL);
        res.status(200).send({ message: 'Mensagem enviada com sucesso.' }); 
    } catch (error) {
        console.error('❌ Erro CRÍTICO no Nodemailer (Rota Contato):', error); 
        res.status(500).send({ message: 'Falha no servidor. Verifique a Senha de App/Credenciais SMTP.', error: error.message });
    }
};

// Rota principal
app.post('/contact', handleContact);
// Alias para compatibilidade com chamadas do frontend que usam /api/contact
app.post('/api/contact', handleContact);


// 3. ROTA: Log do Chatbot (/send-chat-log)
app.post('/send-chat-log', (req, res) => { 
    res.status(200).send({ message: 'Log recebido.' });
});


// 4. Rota de Teste (GET)
app.get('/test', (req, res) => { 
    res.status(200).send({ status: 'OK', message: 'API está online e respondendo.' });
});

// Rota de diagnóstico para inspecionar headers e origem da requisição.
// Não deixe ativa em produção por longos períodos — use apenas para depuração.
app.all('/debug', (req, res) => {
    res.status(200).send({
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body || null,
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});