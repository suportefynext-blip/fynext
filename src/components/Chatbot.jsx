// src/components/Chatbot.jsx

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Loader } from 'lucide-react'; 
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
// Importações de serviço
import { startChat, sendMessageToGemini } from '@/lib/gemini'; 
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw'; 
import ContactActions from '@/components/ContactActions'; 

// === FUNÇÕES DE PERSISTÊNCIA E TIMEOUT (5 MINUTOS) ===

const MESSAGES_STORAGE_KEY = 'chatbotMessages';
const CLOSED_TIMESTAMP_STORAGE_KEY = 'chatbotClosedTimestamp';
const TIMEOUT_MS = 5 * 60 * 1000; // 5 minutos em milissegundos

/**
 * Tenta carregar as mensagens do localStorage, limpando-as se o timeout tiver expirado.
 * @returns {Array} Array de mensagens ou vazio.
 */
const getMessagesFromStorage = () => {
    try {
        const storedMessages = localStorage.getItem(MESSAGES_STORAGE_KEY);
        const storedTimestamp = localStorage.getItem(CLOSED_TIMESTAMP_STORAGE_KEY);
        
        if (storedMessages && storedTimestamp) {
            const lastClosedTime = parseInt(storedTimestamp, 10);
            const currentTime = Date.now();
            
            // Verifica o timeout
            if (currentTime - lastClosedTime < TIMEOUT_MS) {
                return JSON.parse(storedMessages);
            }
        }
    } catch (error) {
        console.error("Erro ao carregar mensagens do localStorage:", error);
    }
    // Se houver erro, se expirou o tempo, ou se não há nada: limpa e retorna vazio.
    localStorage.removeItem(MESSAGES_STORAGE_KEY);
    localStorage.removeItem(CLOSED_TIMESTAMP_STORAGE_KEY);
    return [];
};

/**
 * Salva as mensagens e o timestamp de fechamento no localStorage.
 * @param {Array} messages Array de mensagens.
 */
const saveMessagesToStorage = (messages) => {
    try {
        localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
        localStorage.setItem(CLOSED_TIMESTAMP_STORAGE_KEY, Date.now().toString());
    } catch (error) {
        console.error("Erro ao salvar mensagens no localStorage:", error);
    }
};

// =======================================================


const Chatbot = () => {
    const { toast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    
    // ✅ PONTO DE PERSISTÊNCIA: Inicializa o estado com as mensagens salvas ou com um novo chat.
    const [messages, setMessages] = useState(() => {
        const persistedMessages = getMessagesFromStorage();
        if (persistedMessages.length > 0) {
            return persistedMessages;
        }
        // Se não houver, inicia um novo chat (e a sessão Gemini)
        return [{ from: 'bot', text: startChat() }];
    });
    
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false); 
    
    // 💡 REFERÊNCIAS
    const inputRef = useRef(null); 
    const chatEndRef = useRef(null); 

    // ❌ REMOVIDO: O useEffect de inicialização, pois o useState já faz a lógica.

    // Efeito para rolar automaticamente para a última mensagem
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]); 

    // Efeito para focar o input na abertura do chat
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 300); 
        }
    }, [isOpen]);


    // Função de envio de mensagem
    const handleSendMessage = useCallback(async () => {
        if (inputValue.trim() === '' || isLoading) return;

        const userMessage = inputValue.trim();
        setInputValue('');
        
        // 1. Adiciona a mensagem do usuário
        setMessages(prev => [...prev, { from: 'user', text: userMessage }]);
        setIsLoading(true);

        try {
            // 2. Envia a mensagem para a IA e espera a resposta
            const aiResponseText = await sendMessageToGemini(userMessage);

            // 3. Adiciona a resposta da IA
            setMessages(prev => [...prev, { from: 'bot', text: aiResponseText }]);

        } catch (error) {
            console.error("Erro ao comunicar com a IA:", error);
            setMessages(prev => [...prev, { 
                from: 'bot', 
                text: '🤖 Desculpe, tive um problema de comunicação. Por favor, tente novamente ou entre em contato direto.' 
            }]);
            toast({
                title: "❌ Erro de IA",
                description: "Não foi possível obter uma resposta da IA.",
                variant: "destructive",
            });
        } finally {
            // 4. Finaliza o loading e volta o foco para o input
            setIsLoading(false);
            inputRef.current?.focus(); 
        }
    }, [inputValue, isLoading, toast]);

    // Função para tratar a tecla Enter
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    // ✅ FUNÇÃO DE FECHAMENTO: Salva o estado atual.
    const handleCloseChat = useCallback(() => {
        setIsOpen(false); 
        
        // Salva o histórico e o timestamp ao fechar
        if (messages.length > 0) {
            saveMessagesToStorage(messages);
            console.log("LOG: Chat fechado. Histórico e timestamp salvos para persistência.");
        }
    }, [messages]);

    // Componentes de Markdown Customizados
    const markdownComponents = {
        'contact-actions': ({ email, phone }) => <ContactActions email={email} phone={phone} />,
        a: ({node, ...props}) => <a {...props} target="_blank" rel="noopener noreferrer" className="text-pink-600 underline hover:text-pink-600/80 transition-colors" />,
    };


    return (
        <>
            {/* Botão flutuante de abertura */}
            <Button
                variant="default"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-2xl shadow-pink-600/40 transition-transform duration-300 hover:scale-105"
            >
                {isOpen ? <X className="w-6 h-6 text-white" /> : <MessageSquare className="w-6 h-6 text-white" />}
            </Button>
            
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 50 }}
                        transition={{ duration: 0.3 }}
                        className="fixed bottom-24 right-6 w-full max-w-sm h-[80vh] max-h-[600px] bg-background border border-border rounded-xl shadow-2xl flex flex-col z-[99] overflow-hidden"
                    >
                        {/* 1. Header do Chatbot */}
                        <header className="p-4 border-b border-border flex justify-between items-center bg-muted">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground">Alice <span className='text-xs text-green-500'>(Online)</span></h3>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" onClick={handleCloseChat} className="text-foreground hover:text-pink-600/80">
                                <X className="w-5 h-5" />
                            </Button>
                        </header>

                        {/* 2. Área de Mensagens */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
                            <div className="flex flex-col gap-4">
                                {messages.map((msg, index) => (
                                    <div 
                                        key={index} 
                                        className={`flex ${msg.from === 'bot' ? 'justify-start' : 'justify-end'}`}
                                    >
                                        {msg.from === 'bot' && (
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0 mr-2">
                                                <Bot className="w-5 h-5 text-white" />
                                            </div>
                                        )}
                                        <div className={`max-w-[75%] p-3 rounded-xl text-sm break-words ${
                                            msg.from === 'bot' 
                                                ? 'bg-muted rounded-bl-none text-foreground' 
                                                : 'bg-purple-600 text-white rounded-br-none'
                                        }`}>
                                            <ReactMarkdown 
                                                rehypePlugins={[rehypeRaw]}
                                                components={markdownComponents}
                                            >
                                                {msg.text}
                                            </ReactMarkdown>
                                        </div>
                                        {msg.from === 'user' && (
                                            <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center flex-shrink-0 ml-2">
                                                <User className="w-5 h-5 text-background" />
                                            </div>
                                        )}
                                    </div>
                                ))}
                                {/* Estado de carregamento da IA */}
                                {isLoading && (
                                    <div className="flex justify-start">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0 mr-2">
                                            <Loader className="w-5 h-5 text-white animate-spin" />
                                        </div>
                                        <div className="max-w-[75%] p-3 rounded-xl bg-muted rounded-bl-none text-foreground text-sm">
                                            Digitando...
                                        </div>
                                    </div>
                                )}
                                <div ref={chatEndRef} />
                            </div>
                        </div>

                        {/* 3. Footer (Input de Envio) */}
                        <footer className="p-4 border-t border-border bg-muted">
                            <div className="flex items-center gap-2">
                                <Input
                                    ref={inputRef} 
                                    placeholder="Pergunte sobre sistemas, sites ou automações..."
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    disabled={isLoading}
                                    className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-purple-600"
                                />
                                <Button
                                    size="icon"
                                    onClick={handleSendMessage}
                                    disabled={isLoading || inputValue.trim() === ''}
                                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 flex-shrink-0"
                                >
                                    <Send className="w-5 h-5" />
                                </Button>
                            </div>
                        </footer>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Chatbot;