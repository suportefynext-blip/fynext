import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About = ({ content }) => {
  const highlights = [
    'Equipe especializada',
    'Tecnologias modernas',
    'Suporte dedicado',
    'Resultados comprovados'
  ];

  return (
    // Fundo da seção para bg-background
    <section id="about" className="py-20 px-6 bg-background">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
             {/* Borda e sombra ajustadas para tema escuro e logo */}
             <div className="relative p-2 bg-muted rounded-2xl border border-border shadow-xl shadow-logo-start/10">
              <img 
                alt="Equipe FyNext em colaboração" 
                className="rounded-xl shadow-2xl w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1598737129494-69cb30f96a73" 
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Título com gradiente do logo */}
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-logo-start to-logo-end bg-clip-text text-transparent">
              {content.title}
            </h2>
            {/* Texto principal ajustado para o tema escuro */}
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {content.description}
            </p>
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  {/* Ícone com a cor de destaque do logo */}
                  <CheckCircle className="w-5 h-5 text-logo-start" />
                  {/* Texto do destaque ajustado */}
                  <span className="text-foreground">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;