import React, { useState, useEffect } from 'react'; // 👈 Importações necessárias
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import HomePage from '@/pages/HomePage'; 
import AdminPage from '@/pages/AdminPage'; 
import { Toaster } from '@/components/ui/toaster'; 
import { getContent, saveContent } from '@/lib/storage'; // 👈 Funções do storage

function App() {
  // 1. Centraliza o estado do conteúdo aqui, inicializando com o que está no storage
  const [content, setContent] = useState(getContent());

  // 2. Função para atualizar o estado e o localStorage
  const updateContent = (newContent) => {
    // Salva a nova versão no localStorage
    saveContent(newContent);
    // Atualiza o estado do React, forçando a re-renderização de todos os componentes
    setContent(newContent); 
  };
  
  // O useEffect abaixo garante que o conteúdo esteja carregado na montagem
  useEffect(() => {
    setContent(getContent());
  }, []);


  return (
    <>
      <Helmet> 
        <title> FYNEXT-Tecnologia e Desenvolvimento de Sistemas</title>
        <meta name="description" content="FYNEXT - Sua parceira em desenvolvimento de sistemas, criação de sites e automações inteligentes. Transformamos ideias em soluções tecnológicas inovadoras." />
      </Helmet>
      <Router>
        <Routes>
          {/* 3. Passa o conteúdo (content) para o HomePage */}
          <Route 
            path="/" 
            element={<HomePage content={content} />} 
          />
          {/* 4. Passa a função de atualização (updateContent) para o AdminPage salvar */}
          <Route 
            path="/admin" 
            element={<AdminPage content={content} updateContent={updateContent} />} 
          />
        </Routes>
      </Router>
      <Toaster />
    </>
  );
}

export default App;