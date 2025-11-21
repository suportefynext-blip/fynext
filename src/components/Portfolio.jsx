import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

// 1. Variantes de Movimento Padrão (Base para a maioria)
const defaultImageVariants = {
  rest: { 
    scale: 1, 
    x: "0%", 
    y: "0%", 
    transition: { duration: 0.5, ease: "easeOut" } 
  },
  hover: {
    scale: 1.1,  // Zoom suave
    x: "-3%",    // Pan sutil
    y: "-3%",    
    transition: { 
        duration: 1.5,
        ease: "easeInOut" 
    }
  }
};

// 2. Variantes de Destaque (Aplicado ao primeiro item: index 0)
const highlightImageVariants = {
  rest: { 
    scale: 1, 
    x: "0%", 
    y: "0%", 
    rotate: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
  hover: {
    scale: 1.2,  // Zoom acentuado
    x: "-8%",    // Pan mais evidente
    y: "-8%",    
    rotate: 2,   // Rotação leve
    transition: { 
        duration: 2.0,
        ease: "easeInOut" 
    }
  }
};

// 3. Variantes do CARD (Movimento de levantamento)
const cardVariants = {
    rest: { y: 0 }, 
    hover: { y: -10 } // Levanta o card em -10px ao passar o mouse
};


const Portfolio = ({ content }) => {
  const { toast } = useToast();

  // Função agora recebe o objeto de evento
  const handleProjectClick = (event, link) => { 
    // Se o card tem um link válido (externo ou '#'), impedimos a navegação padrão 
    // e a propagação para evitar o roteamento interno.
    if (link && link !== '#') {
        event.stopPropagation(); // <-- CRÍTICO: Impede que o clique suba para o roteador global
        event.preventDefault(); // <-- CRÍTICO: Bloqueia a ação padrão (como ir para '#')
    }

    // Se o link é externo, abre em uma nova janela após bloquear o roteamento interno.
    if (link && link !== '#' && link.startsWith('http')) {
        window.open(link, '_blank', 'noopener,noreferrer');
    }
    
    // Mostra o toast para links vazios ou placeholders
    if (!link || link === '#') {
      toast({
        title: "🚧 Em breve!",
        description: "O link para este projeto ainda não foi adicionado.",
      });
    } 
  };

  return (
    // Fundo da seção para bg-background
    <section id="portfolio" className="py-20 px-6 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* Título com as novas cores do logo */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-logo-start to-logo-end bg-clip-text text-transparent">
            Portfólio
          </h2>
          {/* Cor do texto ajustada para fundo escuro */}
          <p className="text-muted-foreground text-lg">Projetos que transformaram negócios</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.map((item, index) => {
            // LÓGICA DE SELEÇÃO INDIVIDUAL POR ÍNDICE
            let currentImageVariants = defaultImageVariants;

            if (index === 0) {
              currentImageVariants = highlightImageVariants;
            } 

            return (
              <motion.div
                key={index}
                initial="rest" 
                whileHover="hover" 
                variants={cardVariants} 
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                // Passa o evento e o link para o handler
                onClick={(e) => handleProjectClick(e, item.link)} 
                // Fundo do card para bg-background (tema escuro)
                // Borda para border-border (borda padrão do tema escuro)
                className="group relative bg-background rounded-2xl overflow-hidden shadow-lg border border-border hover:border-logo-start transition-all cursor-pointer" 
              >
                <div className="aspect-video overflow-hidden">
                  <motion.img 
                    alt={`Projeto ${item.title}`} 
                    className="w-full h-full object-cover" 
                    src={item.imageUrl}
                    variants={currentImageVariants} 
                  />
                </div>
                <div className="p-6">
                  {/* Categoria com cor do logo */}
                  <span className="text-sm text-logo-start mb-2 font-semibold">{item.category}</span>
                  {/* Títulos em text-foreground */}
                  <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                  {/* Descrição em text-muted-foreground */}
                  <p className="text-muted-foreground mb-4 text-sm">{item.description}</p>
                  {/* Links com cores do logo */}
                  <div className="flex items-center text-logo-start group-hover:text-logo-end transition-colors">
                    <span className="text-sm font-semibold">Ver projeto</span>
                    <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;