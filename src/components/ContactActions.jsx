// src/components/ContactActions.jsx

import React from 'react';
import { Button } from '@/components/ui/button'; 
import { Mail, MessageCircle } from 'lucide-react';

/**
 * Componente customizado que renderiza os botões de ação para contato (WhatsApp e Email).
 * Recebe 'email' e 'phone' da tag <contact-actions /> gerada pela IA.
 * * @param {object} props
 * @param {string} props.email - O endereço de email fornecido pela IA.
 * @param {string} props.phone - O número de telefone fornecido pela IA.
 */
const ContactActions = ({ email, phone }) => {
    
    // --- Funções de Limpeza e Fallback de Dados ---
    
    // Limpa o telefone: Remove caracteres não numéricos (mantendo apenas dígitos).
    const cleanPhone = '5511915188474'; 
    // Fallback de Email: Se a IA falhar em fornecer, usa um padrão.
    const cleanEmail = email || 'contato@fynext.com.br';

    // --- Geração de URLs Funcionais ---
    
    const whatsappText = "Olá, gostaria de conversar sobre os serviços da FyNext!";
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappText)}`;
    
    const emailSubject = "Contato via Chatbot FyNext";
    const emailBody = "Gostaria de conversar sobre...";
    const emailUrl = `mailto:${cleanEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // -----------------------------------------------

    return (
        <div className="flex flex-col gap-3 mt-3 p-4 rounded-xl border border-white/10 bg-background/50 shadow-lg">
            
            {/* Mensagem de Chamada para Ação */}
            <p className="text-sm font-medium text-purple-300">
                ✨ **Próximo Passo:** Escolha o seu canal preferido para iniciar a conversa!
            </p>
            
            {/* Botão de WhatsApp (Primário com Gradiente do Tema) */}
            <Button
                asChild
                // Aplica o gradiente roxo/rosa da FyNext
                className="w-full h-11 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-xl shadow-purple-600/30 transition-all duration-300 transform hover:scale-[1.01]"
            >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Falar com Consultor (WhatsApp)
                </a>
            </Button>
            
            {/* Botão de Email (Secundário, Estilo Contorno) */}
            <Button
                asChild
                variant="outline"
                className="w-full h-11 text-white border-purple-500/50 bg-transparent hover:bg-purple-600/10 hover:text-purple-300 transition-all duration-300"
            >
                <a href={emailUrl} target="_blank" rel="noopener noreferrer">
                    <Mail className="w-5 h-5 mr-2" />
                    Enviar um Email
                </a>
            </Button>
        </div>
    );
};

export default ContactActions;