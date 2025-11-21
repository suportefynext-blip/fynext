import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Github, Instagram, Linkedin, Twitter } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Footer = () => {
  const { toast } = useToast();

  const handleSocialClick = () => {
    toast({
      title: "🚧 Funcionalidade em desenvolvimento!",
      description: "Você pode adicionar os links para suas redes sociais.",
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <footer className="bg-muted/50 border-t border-white/10 py-12 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              FyNext
            </span>
            <p className="text-gray-400 mt-4">
              Transformando ideias em soluções tecnológicas inovadoras.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Links Rápidos</h3>
            <div className="space-y-2">
              <button onClick={() => scrollToSection('home')} className="block text-gray-400 hover:text-purple-400 transition-colors">Início</button>
              <button onClick={() => scrollToSection('services')} className="block text-gray-400 hover:text-purple-400 transition-colors">Serviços</button>
              <button onClick={() => scrollToSection('about')} className="block text-gray-400 hover:text-purple-400 transition-colors">Sobre</button>
              <button onClick={() => scrollToSection('contact')} className="block text-gray-400 hover:text-purple-400 transition-colors">Contato</button>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Redes Sociais</h3>
            <div className="flex gap-4">
              <motion.button onClick={handleSocialClick} whileHover={{ scale: 1.1, y: -5 }} className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center cursor-pointer hover:bg-purple-600 transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </motion.button>
              <motion.button onClick={handleSocialClick} whileHover={{ scale: 1.1, y: -5 }} className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center cursor-pointer hover:bg-purple-600 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </motion.button>
              <motion.button onClick={handleSocialClick} whileHover={{ scale: 1.1, y: -5 }} className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center cursor-pointer hover:bg-purple-600 transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} FyNext. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;