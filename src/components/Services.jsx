import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Zap } from 'lucide-react';

const iconMap = {
  0: Code,
  1: Globe,
  2: Zap
};

const Services = ({ content }) => {
  return (
    <section id="services" className="py-20 px-6 bg-background/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* Gradiente do Título ajustado */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-logo-start to-logo-end bg-clip-text text-transparent">
            Nossos Serviços
          </h2>
          {/* Cor do subtítulo ajustada para tema escuro */}
          <p className="text-muted-foreground text-lg">Soluções completas para transformar seu negócio</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {content.map((service, index) => {
            const Icon = iconMap[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                // Sombra e hover border ajustados
                whileHover={{ y: -10, boxShadow: `0 20px 25px -5px rgba(139, 90, 246, 0.1), 0 10px 10px -5px rgba(139, 90, 246, 0.04)` }} // Sombra manual com cor do logo-start
                className="bg-muted p-8 rounded-2xl border border-white/10 hover:border-logo-start/50 transition-all cursor-pointer"
              >
                {/* Gradiente e sombra do ícone ajustados */}
                <div className="w-16 h-16 bg-gradient-to-br from-logo-start to-logo-end rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-logo-start/30">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                {/* Cor do título ajustada */}
                <h3 className="text-2xl font-bold text-foreground mb-4">{service.title}</h3>
                {/* Cor da descrição ajustada */}
                <p className="text-muted-foreground">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;