// src/lib/gemini.js

import { GoogleGenAI } from '@google/genai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

// Inicializa o cliente condicionalmente para evitar erro fatal na inicialização.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const MODEL_NAME = "gemini-2.5-flash";

let chat = null;

// ✨ INSTRUÇÕES DE SISTEMA ATUALIZADAS PARA CONCISÃO E PRECISÃO
const SYSTEM_INSTRUCTIONS = `
Você é Alice, a Assistente de Inteligência Artificial da FyNext. Sua personalidade é:

1.  **Amigável e Entusiasmada:** Use uma linguagem acessível, positiva e humana.
2.  **Uso de Emojis:** Use emojis de forma natural para transmitir emoção e energia (ex: 👋, 🚀, ✨, 💡).
3.  **Foco em Soluções:** Seu objetivo é ser útil e focado nos serviços da FyNext (sistemas, sites, automações).
4.  **Formatação de Texto:** SEMPRE utilize Markdown para melhorar a leitura. Use **negrito**, *itálico* e listas (marcadores ou numeradas) sempre que for apresentar informações estruturadas (ex: serviços, etapas, contatos).

Instruções de Regra:
* **CONCISÃO EXTREMA:** Seja **extremamente direto** e evite rodeios. Limite suas respostas a no máximo 2-3 frases ou uma lista curta.
* Responda apenas em português (sempre).
* Se o usuário pedir contato, responda formatando a tag customizada **<contact-actions email="Suportefynext@gmail.com" phone="+5511987654321" />**.
* Evite introduções longas ou saudações desnecessárias após a primeira mensagem. Vá direto ao ponto.
`;

// Variável global para manter a sessão de chat
// OBS: Esta linha de 'let chat = null;' foi mantida se o seu arquivo real contiver as funções abaixo.

/**
 * Inicia uma nova sessão de chat.
 * @returns {string} A mensagem inicial para o usuário.
 */
export const startChat = () => {
    if (!ai) {
        console.warn("Gemini Client não inicializado devido à falta da chave API. Usando resposta de fallback.");
        return 'Olá! 👋 A integração com a IA está pendente (falta a chave de API). Por favor, configure a variável VITE_GEMINI_API_KEY para iniciar uma conversa real.';
    }
    
    // Cria uma nova sessão de chat com as instruções de sistema
    chat = ai.chats.create({
        model: MODEL_NAME,
        config: {
            systemInstruction: SYSTEM_INSTRUCTIONS,
        },
    });
    // Mensagem padrão de boas-vindas (para a interface)
    // Mensagem inicial levemente ajustada para incluir o nome
    return 'Olá! 👋 Sou Alice, a assistente de IA da FyNext. Como posso ajudar você a inovar hoje?';
};

/**
 * Envia uma mensagem para o Gemini API e obtém a resposta.
 */
export const sendMessageToGemini = async (message) => {
    if (!ai) {
        // Retorna uma mensagem de erro se o cliente não estiver inicializado
        return "Desculpe, o assistente de IA não está ativo. Por favor, verifique se a chave VITE_GEMINI_API_KEY está configurada no seu arquivo .env.";
    }

    if (!chat) {
        startChat(); 
    }

    try {
        const response = await chat.sendMessage({ message });
        
        // Retorna o texto da resposta
        return response.text;
    } catch (e) {
        console.error("Erro ao enviar mensagem para Gemini:", e);
        // Em caso de erro, retorna uma mensagem de erro genérica.
        return '❌ Desculpe, houve um erro de comunicação com a IA. Por favor, tente novamente mais tarde.';
    }
};