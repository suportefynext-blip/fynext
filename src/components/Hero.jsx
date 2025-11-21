import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = ({ content }) => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // Fundo da seção ajustado para bg-background
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden bg-background">
      <div className="container mx-auto text-center z-10">
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            {/* Título com o gradiente do logo ajustado */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-logo-start to-logo-end bg-clip-text text-transparent">
              {content.title}
            </h1>
            {/* Subtítulo com cor padronizada para tema escuro */}
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              {content.subtitle}
            </p>
            <Button
              onClick={scrollToContact}
              size="lg"
              // Botão com gradiente do logo e sombra correspondente
              className="bg-gradient-to-r from-logo-start to-logo-end hover:from-logo-start/80 hover:to-logo-end/80 text-white group shadow-lg shadow-logo-start/20"
            >
              {content.ctaText}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mt-16"
        >
          {/* Card da imagem ajustado com bg-muted, border-border e shadow-logo-start */}
          <div className="relative aspect-video max-w-4xl mx-auto rounded-2xl p-2 bg-muted border border-border shadow-2xl shadow-logo-start/10">
            {/* Imagem mantida */}
            <img alt="Dashboard de aplicação tecnológica moderna" className="rounded-xl w-full h-full object-cover" src="https://images.unsplash.com/photo-1625296276703-3fbc924f07b5" />
          </div>
          {/* Círculos de fundo ajustados para cores do logo */}
          <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-logo-start/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-logo-end/10 rounded-full blur-3xl -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;