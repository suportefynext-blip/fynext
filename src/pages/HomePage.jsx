import React from 'react'; // 👈 Removemos useState e useEffect
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';
// 👈 Removemos a importação de getContent

// 1. Recebe 'content' diretamente via props
const HomePage = ({ content }) => { 
  // 2. Não há mais necessidade do useEffect e useState aqui
  
  // Tratamento de carregamento (essencial, pois o estado inicial do App pode ser o 'defaultContent')
  if (!content) {
    // Exibe um loading simples enquanto o conteúdo é carregado (embora o App.jsx já garanta a inicialização)
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-background">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-logo-start"></div>
      </div>
    );
  }

  // 3. Renderiza os componentes, usando o 'content' recebido
  return (
    <>
      <Helmet>
        <title>FYNEXT - Tecnologia e Desenvolvimento de Sistemas</title>
        <meta name="description" content="FYNEXT - Sua parceira em desenvolvimento de sistemas, criação de sites e automações inteligentes." />
      </Helmet>
      <div className="min-h-screen text-foreground bg-background"> 
        <Header />
        <main>
          {/* Garante que o conteúdo (content) é passado corretamente para cada seção */}
          <Hero content={content.hero} />
          <Services content={content.services} />
          <About content={content.about} />
          <Portfolio content={content.portfolio} />
          <Contact content={content.contact} /> 
        </main>
        <Footer />
        <Chatbot />
      </div>
    </>
  );
};

export default HomePage;