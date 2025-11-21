const STORAGE_KEY = 'fynext_content';
const CONTENT_VERSION = '1.0.3'; // Mude de '1.0.1' para '1.0.2'

const defaultContent = {
  // NOVO: Adiciona a versão ao objeto de conteúdo padrão
  version: CONTENT_VERSION, 
  
  hero: {
    title: 'Inovação em Tecnologia',
    subtitle: 'Desenvolvemos sistemas personalizados, sites modernos e automações inteligentes para impulsionar seu negócio no mundo digital.',
    ctaText: 'Fale Conosco'
  },
  services: [
    {
      title: 'Desenvolvimento de Sistemas',
      description: 'Criamos sistemas sob medida para otimizar seus processos e aumentar a eficiência do seu negócio.'
    },
    {
      title: 'Criação de Sites',
      description: 'Sites responsivos e modernos que convertem visitantes em clientes, com design profissional e performance otimizada.'
    },
    {
      title: 'Automações',
      description: 'Automatize tarefas repetitivas e ganhe tempo para focar no que realmente importa para seu negócio.'
    }
  ],
  about: {
    title: 'Sobre a FyNext',
    description: 'Somos uma startup de tecnologia apaixonada por transformar ideias em soluções digitais inovadoras. Com uma equipe experiente e dedicada, utilizamos as tecnologias mais modernas do mercado para entregar projetos que superam expectativas. Nossa missão é ser o parceiro tecnológico que impulsiona o crescimento do seu negócio através de soluções personalizadas, eficientes e escaláveis.'
  },
  portfolio: [
    {
      title: 'Viviane Fascina - Joias e Acessórios',
      description: 'Site e blog para loja de joias e acessórios, com foco em ser uma vitrine de acessórios.',
      category: 'Website e Blog',
      // Seus caminhos de imagem locais:
      imageUrl: '/img/portfolio-viviane.jpg', 
      link: 'http://www.vivianefascina.com'
    },
    {
      title: 'AGEO Sistema de obras e Financeiro de Obras',
      description: 'Sistema de gestão empresarial completo, com módulos de finanças, Controle  de presenças.',
      category: 'Sistema Web',
      // Seus caminhos de imagem locais:
      imageUrl: '/img/Rodrigues.jpg', 
      link: 'https://ageogestao.base44.app'
    },
    {
      title: 'Sistema de Gestao de Hamburgueria - Universo Burger',
      description: 'Sistema completo para Restaurante com delivery Cardapio online, e controle fe finanças .',
      category: 'Sitema Web',
      // Seus caminhos de imagem locais:
      imageUrl: '/img/universo.jpg', 
      link: 'https://universoburgera.base44.app/Menu'
    }
  ],
  contact: {
    title: 'Entre em Contato',
    description: 'Vamos conversar sobre como podemos ajudar seu negócio a crescer',
    email: 'suport@fynext.site',
    phone: '+55 (11) 91518-8474'
  }
};

export const getContent = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    
    if (stored) {
      const parsed = JSON.parse(stored);
      
      // LÓGICA DE ATUALIZAÇÃO AUTOMÁTICA (Atualiza se a versão do código for diferente da salva)
      if (parsed.version !== CONTENT_VERSION) {
         console.warn(`[Storage] Conteúdo desatualizado (v${parsed.version}). Atualizando para v${CONTENT_VERSION}.`);
         localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultContent));
         return defaultContent;
      }
      
      // Garante que itens antigos sem link ou imagem não quebrem a aplicação
      if(parsed.portfolio && parsed.portfolio.length > 0) {
        parsed.portfolio.forEach(item => {
          if (!item.imageUrl) {
            item.imageUrl = '/img/default-placeholder.jpg';
          }
          if (!item.link) {
            item.link = '#';
          }
        });
      }
      return parsed;
    }
    
    // Se não houver nada no storage, salva e retorna o defaultContent.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultContent));
    return defaultContent;
    
  } catch (error) {
    console.error('Error loading content:', error);
    return defaultContent;
  }
};

export const saveContent = (content) => {
  try {
    // Certifica-se de que qualquer conteúdo salvo manualmente tem a versão atual
    const contentToSave = { ...content, version: CONTENT_VERSION }; 
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contentToSave));
    return true;
  } catch (error) {
    console.error('Error saving content:', error);
    return false;
  }
};