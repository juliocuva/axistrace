'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, ArrowRight, Compass, Sparkles, CreditCard } from 'lucide-react';

interface AgentAction {
    type: 'terminal' | 'plan';
    planKey?: 'audit' | 'walk' | 'corporate';
    label: string;
}

interface ChatItem {
    role: 'user' | 'assistant';
    content: string;
    action?: AgentAction;
}

interface SupportAgentWidgetProps {
    lang: 'en' | 'es';
    onSelectPlan: (planKey: 'audit' | 'walk' | 'corporate') => void;
}

export default function SupportAgentWidget({ lang, onSelectPlan }: SupportAgentWidgetProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [messages, setMessages] = useState<ChatItem[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    const welcomeMessage: ChatItem = {
        role: 'assistant',
        content:
            lang === 'es'
                ? 'Hola, soy el Asistente 24/7 de AxisTrace. Resuelvo dudas técnicas de EUDR, formato GeoJSON RFC 7946 o pagos autoservicio al instante. ¿En qué te ayudo?'
                : 'Hi, I am the AxisTrace 24/7 Assistant. I can help with EUDR requirements, RFC 7946 GeoJSON, offline field capture, or instant self-service plans. How can I help?',
    };

    const quickChips =
        lang === 'es'
            ? [
                  '¿Cómo pruebo gratis?',
                  '¿Cumple con TRACES NT?',
                  '¿Funciona sin internet?',
                  'Ver precios y planes',
              ]
            : [
                  'How do I try for free?',
                  'Is it TRACES NT ready?',
                  'Does it work offline?',
                  'Show plans & pricing',
              ];

    useEffect(() => {
        setMessages([welcomeMessage]);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lang]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const sendMessage = async (text: string) => {
        const trimmed = text.trim();
        if (!trimmed || isLoading) return;

        const userMsg: ChatItem = { role: 'user', content: trimmed };
        const nextHistory = [...messages, userMsg];
        setMessages(nextHistory);
        setInput('');
        setIsLoading(true);

        try {
            const res = await fetch('/api/support-agent', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: trimmed,
                    lang,
                    history: nextHistory.slice(-6).map((m) => ({ role: m.role, content: m.content })),
                }),
            });
            const data = await res.json();
            setMessages((prev) => [
                ...prev,
                {
                    role: 'assistant',
                    content: data.reply || welcomeMessage.content,
                    action: data.action,
                },
            ]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    role: 'assistant',
                    content:
                        lang === 'es'
                            ? 'Puedes probar 1 predio gratis directamente en la Terminal o revisar nuestros planes autoservicio.'
                            : 'You can test 1 parcel free in the Field Terminal or review our self-service plans.',
                    action: {
                        type: 'terminal',
                        label: lang === 'es' ? 'Abrir Terminal' : 'Launch Terminal',
                    },
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#040E17] hover:bg-[#082840] text-white border-2 border-[#83DF9C]/60 shadow-2xl shadow-[#83DF9C]/20 transition-all hover:scale-105"
                aria-label={lang === 'es' ? 'Abrir asistente 24/7' : 'Open 24/7 assistant'}
            >
                <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#83DF9C] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#83DF9C]" />
                </span>
                <Bot className="w-5 h-5 text-[#83DF9C]" />
                <span className="text-xs font-black tracking-wide hidden sm:inline">
                    {lang === 'es' ? 'Asistente 24/7' : '24/7 Assistant'}
                </span>
            </button>

            {/* Chat Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                        className="fixed bottom-20 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[75vh] rounded-3xl bg-[#040E17] border-2 border-[#83DF9C]/45 shadow-2xl flex flex-col overflow-hidden text-white"
                    >
                        {/* Header */}
                        <div className="px-4 py-3.5 bg-gradient-to-r from-[#082840] to-[#040E17] border-b border-[#0C3C60] flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-xl bg-[#83DF9C]/15 border border-[#83DF9C]/40 flex items-center justify-center text-[#83DF9C]">
                                    <Sparkles className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className="text-xs font-black text-white">
                                        {lang === 'es' ? 'Asistente AxisTrace 24/7' : 'AxisTrace 24/7 Assistant'}
                                    </div>
                                    <div className="text-[10px] text-[#83DF9C] font-semibold">
                                        {lang === 'es' ? 'Soporte Técnico & Autoservicio' : 'Technical Support & Self-Service'}
                                    </div>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white"
                                aria-label="Close"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#02070D]">
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                                >
                                    <div
                                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                                            msg.role === 'user'
                                                ? 'bg-[#83DF9C] text-[#040E17] font-semibold'
                                                : 'bg-[#082840] text-[#FAF2CA] border border-[#0C3C60]'
                                        }`}
                                    >
                                        {msg.content}
                                    </div>

                                    {msg.action && msg.role === 'assistant' && (
                                        <div className="mt-2">
                                            {msg.action.type === 'terminal' ? (
                                                <Link
                                                    href="/terminal"
                                                    onClick={() => setIsOpen(false)}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#83DF9C] hover:bg-[#9cf0b3] text-[#040E17] text-[11px] font-black shadow transition-all"
                                                >
                                                    <Compass className="w-3.5 h-3.5" />
                                                    <span>{msg.action.label}</span>
                                                    <ArrowRight className="w-3 h-3" />
                                                </Link>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setIsOpen(false);
                                                        onSelectPlan(msg.action?.planKey || 'walk');
                                                    }}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#83DF9C] hover:bg-[#9cf0b3] text-[#040E17] text-[11px] font-black shadow transition-all"
                                                >
                                                    <CreditCard className="w-3.5 h-3.5" />
                                                    <span>{msg.action.label}</span>
                                                    <ArrowRight className="w-3 h-3" />
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}

                            {isLoading && (
                                <div className="text-[11px] text-[#83DF9C] font-semibold animate-pulse">
                                    {lang === 'es' ? 'Analizando consulta...' : 'Checking answer...'}
                                </div>
                            )}
                        </div>

                        {/* Quick Chips */}
                        <div className="px-3 py-2 bg-[#040E17] border-t border-[#0C3C60]/60 flex flex-wrap gap-1.5">
                            {quickChips.map((chip) => (
                                <button
                                    key={chip}
                                    type="button"
                                    onClick={() => sendMessage(chip)}
                                    className="px-2.5 py-1 rounded-full bg-[#082840] hover:bg-[#0C3C60] border border-[#0C3C60] text-[10px] font-semibold text-[#FAF2CA] transition-colors"
                                >
                                    {chip}
                                </button>
                            ))}
                        </div>

                        {/* Input */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                sendMessage(input);
                            }}
                            className="p-3 bg-[#040E17] border-t border-[#0C3C60] flex items-center gap-2"
                        >
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={lang === 'es' ? 'Escribe tu duda EUDR o de pago...' : 'Ask about EUDR or pricing...'}
                                className="flex-1 px-3 py-2 rounded-xl bg-black/50 border border-[#0C3C60] focus:border-[#83DF9C] outline-none text-xs text-white placeholder:text-white/35"
                            />
                            <button
                                type="submit"
                                disabled={isLoading || !input.trim()}
                                className="p-2.5 rounded-xl bg-[#83DF9C] hover:bg-[#9cf0b3] disabled:opacity-40 text-[#040E17] transition-all"
                                aria-label="Send"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
