'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Globe, ShieldCheck, ArrowRight, CheckCircle2, Mail, Lock, Building2, Compass } from 'lucide-react';
import Link from 'next/link';

export interface PlanPaymentInfo {
    title: string;
    priceUsd: string;
    priceCop: string;
    checkoutUrl?: string;
}

export type PaymentTab = 'card' | 'pse' | 'bank' | 'nequi' | 'international';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    plan: PlanPaymentInfo | null;
    lang: 'en' | 'es';
    defaultTab?: PaymentTab;
}

/**
 * LOGO NEQUI - UN SOLO TONO (Monocromático Vectorial)
 */
export function NequiIcon({ className = "w-4 h-4" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M5 19V5h3.2l6.8 9.5V5H18v14h-3.2L8 9.5V19H5z"
                fill="currentColor"
            />
            <circle cx="19.5" cy="4.5" r="2.2" fill="currentColor" />
        </svg>
    );
}

/**
 * LOGO BANCOLOMBIA - UN SOLO TONO (Monocromático Vectorial)
 */
export function BancolombiaIcon({ className = "w-5 h-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 28 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M2.5 16.5c2.5-3.8 6.5-6 11-6h3c3.2 0 6-1.5 7.8-3.8"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
            />
            <path
                d="M5.5 20c3-3.5 7-5.5 11.5-5.5h3c2.5 0 4.8-1 6.2-2.8"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
            />
            <path
                d="M9 9.5c2.2-2.5 5.5-4 9-4h4"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
            />
        </svg>
    );
}

function normalizeTab(tab?: PaymentTab): 'card' | 'pse' | 'bank' {
    if (tab === 'pse' || tab === 'nequi') return 'pse';
    if (tab === 'bank') return 'bank';
    return 'card';
}

function resolveCheckoutUrl(
    tab: 'card' | 'pse' | 'bank',
    plan: PlanPaymentInfo | null
): string {
    if (plan?.checkoutUrl) return plan.checkoutUrl;

    const price = plan?.priceUsd || '';
    const isAudit = price.includes('10');
    const isCorporate = price.includes('650');

    if (tab === 'pse') {
        if (isAudit && process.env.NEXT_PUBLIC_WOMPI_AUDIT_URL) return process.env.NEXT_PUBLIC_WOMPI_AUDIT_URL;
        if (isCorporate && process.env.NEXT_PUBLIC_WOMPI_CORPORATE_URL) return process.env.NEXT_PUBLIC_WOMPI_CORPORATE_URL;
        if (!isAudit && !isCorporate && process.env.NEXT_PUBLIC_WOMPI_WALK_URL) return process.env.NEXT_PUBLIC_WOMPI_WALK_URL;
        return process.env.NEXT_PUBLIC_WOMPI_CHECKOUT_URL || process.env.NEXT_PUBLIC_CHECKOUT_URL || '';
    }

    if (isAudit && process.env.NEXT_PUBLIC_STRIPE_AUDIT_URL) return process.env.NEXT_PUBLIC_STRIPE_AUDIT_URL;
    if (isCorporate && process.env.NEXT_PUBLIC_STRIPE_CORPORATE_URL) return process.env.NEXT_PUBLIC_STRIPE_CORPORATE_URL;
    if (!isAudit && !isCorporate && process.env.NEXT_PUBLIC_STRIPE_WALK_URL) return process.env.NEXT_PUBLIC_STRIPE_WALK_URL;
    return process.env.NEXT_PUBLIC_STRIPE_CHECKOUT_URL || process.env.NEXT_PUBLIC_CHECKOUT_URL || '';
}

export default function PaymentModal({ isOpen, onClose, plan, lang, defaultTab = 'card' }: PaymentModalProps) {
    const [activeTab, setActiveTab] = useState<'card' | 'pse' | 'bank'>(normalizeTab(defaultTab));
    const [email, setEmail] = useState('');
    const [checkoutNotice, setCheckoutNotice] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setActiveTab(normalizeTab(defaultTab));
            setCheckoutNotice(false);
        }
    }, [isOpen, defaultTab]);

    const planName = plan?.title || (lang === 'es' ? 'Pase Caminata Digital' : 'Digital Walk Pass');
    const priceText = plan ? `${plan.priceUsd} (${plan.priceCop})` : '$25 USD (~ 100.000 COP)';
    const externalCheckoutUrl = resolveCheckoutUrl(activeTab, plan);

    const handleSelfServiceCheckout = (e: React.FormEvent) => {
        e.preventDefault();
        if (externalCheckoutUrl) {
            const url = email
                ? `${externalCheckoutUrl}${externalCheckoutUrl.includes('?') ? '&' : '?'}prefilled_email=${encodeURIComponent(email)}`
                : externalCheckoutUrl;
            window.open(url, '_blank', 'noopener,noreferrer');
            return;
        }
        setCheckoutNotice(true);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md"
                    />

                    {/* Modal Window */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="relative w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#082840] via-[#040E17] to-[#02070D] border-2 border-[#83DF9C]/50 shadow-2xl p-6 sm:p-8 z-10 text-white"
                    >
                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-all"
                            aria-label={lang === 'es' ? 'Cerrar modal' : 'Close modal'}
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Modal Header */}
                        <div className="mb-6">
                            <span className="px-3 py-1 rounded-full bg-[#83DF9C]/15 border border-[#83DF9C]/30 text-[#83DF9C] text-[10px] font-black uppercase tracking-wider">
                                {lang === 'es' ? 'Autoservicio • Activación Instantánea' : 'Self-Service • Instant Activation'}
                            </span>
                            <h3 className="text-xl sm:text-2xl font-black text-white mt-2">
                                {planName}
                            </h3>
                            <p className="text-xs text-[#FAF2CA]/80 mt-1 font-semibold">
                                {priceText}
                            </p>
                        </div>

                        {/* Payment Method Tabs */}
                        <div className="grid grid-cols-3 gap-1 p-1 bg-[#040E17] border border-[#0C3C60] rounded-2xl mb-6 text-xs font-bold">
                            <button
                                type="button"
                                onClick={() => { setActiveTab('card'); setCheckoutNotice(false); }}
                                className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                                    activeTab === 'card'
                                        ? 'bg-[#0E5A36] text-[#83DF9C] border border-[#83DF9C]/50 shadow-lg'
                                        : 'text-[#FAF2CA]/60 hover:text-white'
                                }`}
                            >
                                <CreditCard className="w-3.5 h-3.5" />
                                <span>{lang === 'es' ? 'Tarjeta' : 'Card'}</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => { setActiveTab('pse'); setCheckoutNotice(false); }}
                                className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                                    activeTab === 'pse'
                                        ? 'bg-[#0E5A36] text-[#83DF9C] border border-[#83DF9C]/50 shadow-lg'
                                        : 'text-[#FAF2CA]/60 hover:text-white'
                                }`}
                            >
                                <Globe className="w-3.5 h-3.5" />
                                <span>{lang === 'es' ? 'PSE / Local' : 'Local / PSE'}</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => { setActiveTab('bank'); setCheckoutNotice(false); }}
                                className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                                    activeTab === 'bank'
                                        ? 'bg-[#0E5A36] text-[#83DF9C] border border-[#83DF9C]/50 shadow-lg'
                                        : 'text-[#FAF2CA]/60 hover:text-white'
                                }`}
                            >
                                <Building2 className="w-3.5 h-3.5" />
                                <span>{lang === 'es' ? 'Empresa' : 'Corporate'}</span>
                            </button>
                        </div>

                        <form onSubmit={handleSelfServiceCheckout} className="space-y-4">
                            {/* Tab Content: CARD */}
                            {activeTab === 'card' && (
                                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#082840]/90 to-[#04131d]/95 border border-[#83DF9C]/40 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-sm font-black text-white">
                                                {lang === 'es' ? 'Pago Automático con Tarjeta' : 'Automated Card Checkout'}
                                            </div>
                                            <div className="text-[11px] text-white/60">
                                                Visa • Mastercard • Amex • Apple Pay / Google Pay
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#83DF9C]/15 text-[#83DF9C] border border-[#83DF9C]/30">
                                            {lang === 'es' ? 'Inmediato' : 'Instant'}
                                        </span>
                                    </div>

                                    <div>
                                        <label htmlFor="checkout-email" className="block text-[11px] font-bold text-[#FAF2CA]/80 mb-1.5">
                                            {lang === 'es' ? 'Correo para recibir factura y enlace de acceso' : 'Email for receipt & instant access link'}
                                        </label>
                                        <div className="relative">
                                            <Mail className="w-4 h-4 text-[#83DF9C]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                            <input
                                                id="checkout-email"
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder={lang === 'es' ? 'equipo@exportadora.com' : 'team@exporter.com'}
                                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/50 border border-[#0C3C60] focus:border-[#83DF9C] outline-none text-xs text-white placeholder:text-white/30"
                                            />
                                        </div>
                                    </div>

                                    <ul className="space-y-1.5 text-[11px] text-[#FAF2CA]/80">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-[#83DF9C] shrink-0" />
                                            <span>{lang === 'es' ? 'Desbloqueo inmediato de GeoJSON RFC 7946 y PDF QR' : 'Instant unlock of RFC 7946 GeoJSON & PDF QR'}</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-[#83DF9C] shrink-0" />
                                            <span>{lang === 'es' ? 'Sin reuniones, sin contratos ni esperas manuales' : 'Zero meetings, contracts, or manual approvals'}</span>
                                        </li>
                                    </ul>
                                </div>
                            )}

                            {/* Tab Content: PSE / LOCAL */}
                            {activeTab === 'pse' && (
                                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#082840]/90 to-[#04131d]/95 border border-[#83DF9C]/40 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-sm font-black text-white">
                                                {lang === 'es' ? 'PSE / Nequi / Débito Local (CO & Latam)' : 'PSE / Local Instant Bank Rails'}
                                            </div>
                                            <div className="text-[11px] text-white/60">
                                                {lang === 'es' ? 'Procesado automáticamente vía pasarela Wompi / Mercado Pago' : 'Automated checkout via Wompi / Mercado Pago'}
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#83DF9C]/15 text-[#83DF9C] border border-[#83DF9C]/30">
                                            COP / USD
                                        </span>
                                    </div>

                                    <div>
                                        <label htmlFor="pse-email" className="block text-[11px] font-bold text-[#FAF2CA]/80 mb-1.5">
                                            {lang === 'es' ? 'Correo de facturación y activación' : 'Billing & activation email'}
                                        </label>
                                        <div className="relative">
                                            <Mail className="w-4 h-4 text-[#83DF9C]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                            <input
                                                id="pse-email"
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder={lang === 'es' ? 'pagos@cooperativa.com' : 'billing@cooperative.com'}
                                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/50 border border-[#0C3C60] focus:border-[#83DF9C] outline-none text-xs text-white placeholder:text-white/30"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tab Content: CORPORATE / INVOICE */}
                            {activeTab === 'bank' && (
                                <div className="p-5 rounded-2xl bg-[#082840]/80 border border-[#0C3C60] space-y-3">
                                    <div className="text-sm font-black text-white">
                                        {lang === 'es' ? 'Facturación Corporativa / SWIFT' : 'Corporate Invoicing / SWIFT'}
                                    </div>
                                    <p className="text-xs text-[#FAF2CA]/80 leading-relaxed">
                                        {lang === 'es'
                                            ? 'Para compras de Bolsa Corporativa (100+ predios) que requieran factura electrónica con RUT o transferencia internacional, ingresa tu correo para generar la orden automática o paga directo con tarjeta corporativa.'
                                            : 'For Corporate Bulk Packs (100+ lots) requiring an official tax invoice or international wire, enter your email to generate an automated order or pay directly with a corporate card.'}
                                    </p>
                                    <div>
                                        <label htmlFor="corp-email" className="block text-[11px] font-bold text-[#FAF2CA]/80 mb-1.5">
                                            {lang === 'es' ? 'Correo corporativo para orden y factura' : 'Corporate email for order & invoice'}
                                        </label>
                                        <div className="relative">
                                            <Mail className="w-4 h-4 text-[#83DF9C]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                            <input
                                                id="corp-email"
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder={lang === 'es' ? 'compras@exportadora.com' : 'procurement@exporter.com'}
                                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/50 border border-[#0C3C60] focus:border-[#83DF9C] outline-none text-xs text-white placeholder:text-white/30"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {checkoutNotice && (
                                <div className="p-3.5 rounded-xl bg-[#0E5A36]/40 border border-[#83DF9C]/50 text-xs text-[#FAF2CA] space-y-2">
                                    <div className="font-bold text-[#83DF9C]">
                                        {lang === 'es'
                                            ? 'Solicitud de activación registrada'
                                            : 'Activation request recorded'}
                                    </div>
                                    <p className="text-[11px] text-[#FAF2CA]/80">
                                        {lang === 'es'
                                            ? `Preparamos el acceso para ${email || 'tu correo'} (${planName}). Mientras se completa la confirmación, puedes probar la captura gratuita en la Terminal.`
                                            : `Access prepared for ${email || 'your email'} (${planName}). While confirmation completes, you can test free parcel capture in the Terminal.`}
                                    </p>
                                    <Link
                                        href="/terminal"
                                        onClick={onClose}
                                        className="inline-flex items-center gap-1.5 text-[11px] font-black text-[#83DF9C] underline underline-offset-2"
                                    >
                                        <Compass className="w-3.5 h-3.5" />
                                        <span>{lang === 'es' ? 'Ir a probar gratis en la Terminal' : 'Try free in Field Terminal'}</span>
                                    </Link>
                                </div>
                            )}

                            {/* Primary Self-Service Submit Button */}
                            <button
                                type="submit"
                                className="w-full py-4 px-6 rounded-2xl bg-[#83DF9C] hover:bg-[#9cf0b3] text-[#040E17] font-black text-sm shadow-xl shadow-[#83DF9C]/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                            >
                                <Lock className="w-4 h-4 text-[#040E17]" />
                                <span>
                                    {lang === 'es' ? 'Continuar al Pago Seguro' : 'Proceed to Secure Checkout'}
                                </span>
                                <ArrowRight className="w-4 h-4 text-[#040E17]" />
                            </button>
                        </form>

                        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-[#FAF2CA]/55 font-medium text-center">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#83DF9C]" />
                            <span>
                                {lang === 'es'
                                    ? 'Pago encriptado 100% autoservicio • Acceso inmediato tras confirmación'
                                    : '100% self-service encrypted checkout • Instant access upon confirmation'}
                            </span>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
