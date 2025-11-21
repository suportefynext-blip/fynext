// Contact.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

// A URL base do backend em desenvolvimento. Em produção usamos rota relativa
// para que o endpoint serverless fique em `/api/contact` quando hospedado
// no mesmo domínio (Vercel/Render). Defina `VITE_BACKEND_URL` apenas para dev.
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL ?? '';

const Contact = ({ content }) => {
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '', 
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${BACKEND_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        toast({
          title: "🎉 Mensagem Enviada!",
          description: result.message || "Seu contato foi enviado com sucesso.",
        });
        // Limpa todos os campos após o envio
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        toast({
          title: "❌ Erro ao Enviar",
          description: result.message || "Ocorreu um erro no servidor. Tente novamente.",
          variant: "destructive"
        });
        console.error('Erro do Backend:', result);
      }
    } catch (error) {
      console.error('Erro de rede/fetch:', error);
      toast({
        title: "⚠️ Falha na Conexão",
        description: "Não foi possível conectar ao servidor. Verifique se o backend está rodando e o CORS configurado.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-logo-start to-logo-end bg-clip-text text-transparent">
            {content.title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{content.description}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-logo-start to-logo-end rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-logo-start/30">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-foreground font-semibold text-lg">Email</h3>
                <a href={`mailto:${content.email}`} className="text-muted-foreground hover:text-logo-start transition-colors">{content.email}</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-logo-start to-logo-end rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-logo-start/30">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-foreground font-semibold text-lg">Telefone</h3>
                <p className="text-muted-foreground">{content.phone}</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-muted p-8 rounded-2xl border border-border"
          >
            <div>
              <Input
                placeholder="Seu nome"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-logo-start"
                required
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Seu email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-logo-start"
                required
              />
            </div>
            <div>
              <Input
                type="tel" // Tipo 'tel' para indicar campo de telefone
                placeholder="Seu Telefone (Ex: 5511987654321)"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-logo-start"
                required
              />
            </div>
            <div>
              <Textarea
                placeholder="Sua mensagem"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground min-h-[150px] focus:border-logo-start"
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-logo-start to-logo-end hover:from-logo-start/80 hover:to-logo-end/80 text-white shadow-lg shadow-logo-start/30"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              <Send className="ml-2 w-4 h-4" />
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;