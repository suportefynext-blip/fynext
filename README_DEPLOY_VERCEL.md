# Deploy do backend (serverless) e configuração para Vercel

Este projeto foi preparado para rodar a rota de contato como uma função serverless em Vercel.
A função está em `api/contact.js` e usa Nodemailer para enviar e-mails via SMTP.

## O que fazer

1) Criar conta no Vercel e conectar ao repositório GitHub/GitLab
   - https://vercel.com

2) Garantir que o repositório contenha o código atual (commit + push). A função `api/contact.js` deve estar na raiz do repositório.

3) Variáveis de ambiente (Settings → Environment Variables) — adicione estas:

   - `SMTP_HOST` = smtp.hostinger.com
   - `SMTP_PORT` = 465
   - `SMTP_SECURE` = true
   - `SMTP_USER` = seu-email@seudominio.com
   - `SMTP_PASS` = sua_senha_de_email_ou_senha_de_app
   - `CONTACT_EMAIL_RECEIVER` = destinatario@seudominio.com (opcional; se vazio usa SMTP_USER)
   - `ALLOW_ORIGIN` = https://seu-dominio-frontend (opcional, default `*`)

   Observação: se você estiver usando Hostinger como e-mail, gere uma senha de app se necessário.

4) Deploy
   - No Vercel, crie um novo projeto conectando ao repo.
   - O Vercel detectará o frontend (Vite) e irá construir. A função serverless ficará disponível em `https://<your-vercel-app>.vercel.app/api/contact`.

5) Atualizar frontend
   - Em desenvolvimento, se quiser apontar para uma URL externa (por exemplo para testar localmente contra o serviço remoto), defina `VITE_BACKEND_URL` no seu `.env` (ex.: `VITE_BACKEND_URL=https://your-vercel-app.vercel.app`).
   - Em produção, por padrão o frontend já faz fetch para `/api/contact` (rota relativa), então ao hospedar o frontend no mesmo domínio Vercel, não precisa alterar nada.

6) Testes (PowerShell)

- Verificar préflight (OPTIONS):

```powershell
curl.exe -i -X OPTIONS https://your-vercel-app.vercel.app/api/contact -H "Origin: http://localhost:3000" -H "Access-Control-Request-Method: POST"
```

- Teste POST (JSON escapado para PowerShell):

```powershell
curl.exe -i -X POST https://your-vercel-app.vercel.app/api/contact -H "Origin: http://localhost:3000" -H "Content-Type: application/json" -d "{\"name\":\"Teste\",\"email\":\"a@b.com\",\"message\":\"Olá\"}"
```

- Ver logs no painel do Vercel em caso de erro.

## Alternativa sem backend (rápida)

Se preferir não operar SMTP, pode usar um serviço como Formspree ou Getform, e apontar o fetch do `Contact.jsx` ao endpoint desse serviço.

---

Se quiser, eu posso também:
- Gerar a versão `api/contact.js` adaptada para Netlify Functions ou para Vercel com CommonJS.
- Preparar uma PR com as alterações que fiz (se estiver usando GitHub) e instruções passo-a-passo pra você apertar deploy.

Diga qual opção prefere que eu execute a seguir.