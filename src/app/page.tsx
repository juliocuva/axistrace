'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
    Compass, 
    ShieldCheck, 
    Satellite, 
    ArrowRight, 
    CheckCircle2, 
    Lock, 
    FileText,
    Users,
    Smartphone,
    PlusCircle,
    Activity,
    Zap,
    CreditCard,
    Landmark,
    ChevronDown,
    HelpCircle
} from 'lucide-react';
import { translations, Language } from '@/translations/content';
import ScopeTimeline from '@/components/ScopeTimeline';
import PaymentModal, { PlanPaymentInfo } from '@/components/PaymentModal';
import SupportAgentWidget from '@/components/SupportAgentWidget';

export default function LandingPage() {
    const [lang, setLang] = useState<Language>('en');
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
    const [paymentModalOpen, setPaymentModalOpen] = useState(false);
    const [paymentModalTab, setPaymentModalTab] = useState<'card' | 'pse' | 'bank'>('card');
    const [selectedPlanForPayment, setSelectedPlanForPayment] = useState<PlanPaymentInfo | null>(null);
    const t = translations[lang];

    useEffect(() => {
        if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('es')) {
            setLang('es');
        }
    }, []);

    const openPaymentForPlan = (
        title: string,
        priceUsd: string,
        priceCop: string,
        tab: 'card' | 'pse' | 'bank' = 'card'
    ) => {
        setSelectedPlanForPayment({ title, priceUsd, priceCop });
        setPaymentModalTab(tab);
        setPaymentModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-[#082840] text-[#FAF2CA] flex flex-col selection:bg-[#83DF9C] selection:text-[#0C3C60] font-sans overflow-x-clip">
            {/* Top Navigation (Unificado con la Terminal) */}
            <header className="sticky top-0 z-50 bg-[#082840]/95 backdrop-blur-xl border-b border-[#0C3C60]/60 px-4 py-3.5 transition-all shadow-xl">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="h-9 relative flex items-center group-hover:scale-105 transition-transform">
                            <Image
                                src="/logo-axistrace-light.svg"
                                alt="AxisTrace Logo"
                                width={150}
                                height={48}
                                className="h-9 w-auto object-contain"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Nav Links */}
                    <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#FAF2CA]/75">
                        <a href="#alcance" className="hover:text-[#83DF9C] transition-colors">{t.nav.scope}</a>
                        <a href="#plataforma" className="hover:text-[#83DF9C] transition-colors">{t.nav.solutions}</a>
                        <a href="#planes" className="hover:text-[#83DF9C] transition-colors">{t.nav.pricing}</a>
                        <a href="#faq" className="hover:text-[#83DF9C] transition-colors">{t.nav.faq}</a>
                    </nav>

                    <div className="flex items-center gap-3">
                        {/* Language Switcher (EN / ES) */}
                        <div className="flex items-center p-0.5 rounded-xl bg-[#082840] border border-[#0C3C60] text-xs font-bold">
                            <button
                                onClick={() => setLang('en')}
                                className={`px-2.5 py-1 rounded-lg transition-all ${
                                    lang === 'en'
                                        ? 'bg-[#83DF9C] text-[#040E17] shadow-sm'
                                        : 'text-[#FAF2CA]/60 hover:text-white'
                                }`}
                                title="English (Default)"
                            >
                                EN
                            </button>
                            <button
                                onClick={() => setLang('es')}
                                className={`px-2.5 py-1 rounded-lg transition-all ${
                                    lang === 'es'
                                        ? 'bg-[#83DF9C] text-[#040E17] shadow-sm'
                                        : 'text-[#FAF2CA]/60 hover:text-white'
                                }`}
                                title="Español (Secundario)"
                            >
                                ES
                            </button>
                        </div>

                        <Link
                            href="/terminal"
                            className="px-4 py-2 rounded-xl bg-[#83DF9C] hover:bg-[#9cf0b3] text-[#040E17] font-extrabold text-xs shadow-lg shadow-[#83DF9C]/20 hover:scale-[1.03] transition-all flex items-center gap-1.5"
                        >
                            <Compass className="w-4 h-4 text-[#040E17]" />
                            <span>{t.nav.terminal}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#040E17]" />
                        </Link>
                    </div>
                </div>
            </header>

            {/* HERO SECTION (FULL WIDTH EDGE-TO-EDGE, SIN BORDES REDONDEADOS) */}
            <section className="relative z-10 w-full overflow-hidden border-b border-[#0C3C60]/50">
                {/* Full-bleed Landscape Background - Zero opacity on center and right */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/hero-agritech.jpg"
                        alt="AxisTrace Precision Landscape"
                        fill
                        priority
                        className="object-cover object-center filter brightness-[1.0] contrast-[1.04]"
                    />
                    {/* Stronger left gradient for crisp text contrast while keeping center/right landscape clear */}
                    <div className="absolute inset-y-0 left-0 w-full sm:w-3/5 bg-gradient-to-r from-[#040E17]/95 via-[#082840]/75 to-transparent pointer-events-none" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-14 pb-14 sm:pb-20 flex flex-col justify-between min-h-[600px] sm:min-h-[650px]">
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#040E17]/70 backdrop-blur-md border border-[#83DF9C]/40 text-[#83DF9C] text-xs font-semibold shadow-lg">
                            <ShieldCheck className="w-4 h-4 text-[#83DF9C]" />
                            <span>{t.hero.badge}</span>
                        </div>
                        <span className="text-[11px] text-[#FAF2CA]/75 hidden sm:inline-flex items-center gap-1.5 bg-[#040E17]/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                            <span className="text-[#83DF9C]">★</span> {t.hero.rating}
                        </span>
                    </div>

                    <div className="max-w-3xl">
                        <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white tracking-tight leading-[1.08] drop-shadow-md">
                            {t.hero.title1} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#83DF9C] via-[#FAF2CA] to-[#83DF9C]">
                                {t.hero.title2}
                            </span> <br />
                            <span className="sm:whitespace-nowrap">{t.hero.title3}</span>
                        </h1>

                        <p className="mt-5 text-sm sm:text-base md:text-lg text-[#FAF2CA]/90 font-medium leading-relaxed drop-shadow">
                            {t.hero.description}
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3.5">
                            <Link
                                href="/terminal"
                                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#83DF9C] hover:bg-[#9cf0b3] text-[#040E17] font-black text-sm shadow-xl shadow-[#83DF9C]/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                            >
                                <Compass className="w-5 h-5 text-[#040E17]" />
                                <span>{t.hero.ctaPrimary}</span>
                                <ArrowRight className="w-4 h-4 text-[#040E17]" />
                            </Link>
                        </div>
                        <div className="mt-3 text-[11px] text-[#FAF2CA]/70 flex flex-wrap items-center gap-2">
                            <span>✓ {t.hero.perks[0]}</span>
                            <span>•</span>
                            <span>✓ {t.hero.perks[1]}</span>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#FAF2CA]/80">
                        <div className="flex items-center gap-6">
                            <span className="flex items-center gap-1.5 font-medium">
                                <CheckCircle2 className="w-4 h-4 text-[#83DF9C]" /> {t.hero.bottom.selfService}
                            </span>
                            <span className="hidden sm:flex items-center gap-1.5 font-medium">
                                <CheckCircle2 className="w-4 h-4 text-[#83DF9C]" /> {t.hero.bottom.resolution}
                            </span>
                            <span className="hidden md:flex items-center gap-1.5 font-medium">
                                <CheckCircle2 className="w-4 h-4 text-[#83DF9C]" /> {t.hero.bottom.standard}
                            </span>
                        </div>
                        <div className="text-[11px] text-[#FAF2CA]/50 font-mono">
                            CRS: OGC:1.3:CRS84 (WGS84)
                        </div>
                    </div>
                </div>
            </section>

            {/* TRUST & STANDARDS BAR (SEO / GEO) */}
            <section aria-label="Technical Standards" className="relative z-10 py-6 px-4 bg-[#040E17] border-b border-[#0C3C60]/50">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FAF2CA]/60">
                        {t.trust.label}
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                        {t.trust.badges.map((badge, idx) => (
                            <span
                                key={idx}
                                className="px-3 py-1 rounded-full bg-[#082840] border border-[#0C3C60] text-[11px] font-semibold text-[#83DF9C]"
                            >
                                {badge}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECCIÓN CÓMO FUNCIONA (DIDÁCTICA EN 3 PASOS VISUALES) */}
            <section id="plataforma" className="relative z-10 py-16 sm:py-24 px-4 bg-white text-[#040E17] border-b border-[#E2ECE7]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="inline-block text-[11px] uppercase font-black px-3.5 py-1 rounded-full bg-[#83DF9C]/40 text-[#082840] border border-[#83DF9C] mb-3">
                            {t.hero.demo.badge}
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-black text-[#082840] tracking-tight">
                            {t.hero.demo.title}
                        </h2>
                        <p className="mt-2.5 text-xs sm:text-sm text-[#082840]/75 font-medium leading-relaxed">
                            {t.hero.demo.subtitle}
                        </p>
                    </div>

                    {process.env.NEXT_PUBLIC_DEMO_VIDEO_URL && (
                        <div className="max-w-3xl mx-auto mb-12 aspect-video rounded-2xl overflow-hidden border border-[#D4E2DC] bg-black shadow-lg">
                            <iframe
                                src={process.env.NEXT_PUBLIC_DEMO_VIDEO_URL}
                                title={t.hero.demo.title}
                                className="w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Paso 1: En Finca */}
                        <div className="group p-6 sm:p-7 rounded-3xl bg-[#E7F8ED] hover:bg-[#082840] border border-[#83DF9C]/60 hover:border-[#83DF9C] shadow-sm hover:shadow-2xl hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-5">
                                    <div className="w-11 h-11 rounded-2xl bg-[#082840] group-hover:bg-[#83DF9C] text-[#83DF9C] group-hover:text-[#040E17] transition-colors duration-300 flex items-center justify-center">
                                        <Smartphone className="w-5 h-5" />
                                    </div>
                                    <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#83DF9C]/45 group-hover:bg-[#83DF9C]/20 text-[#082840] group-hover:text-[#83DF9C] transition-colors duration-300">
                                        {lang === 'es' ? 'Paso 1 • En Finca' : 'Step 1 • In Field'}
                                    </span>
                                </div>
                                <h3 className="text-lg font-black text-[#082840] group-hover:text-white transition-colors duration-300 mb-2">
                                    {lang === 'es' ? 'El productor camina gratis' : 'Producer walks for free'}
                                </h3>
                                <p className="text-xs sm:text-sm text-[#082840]/80 group-hover:text-[#FAF2CA]/85 transition-colors duration-300 leading-relaxed">
                                    {lang === 'es'
                                        ? 'Abre el enlace en su celular sin descargar apps ni tener señal. Recorre el lindero en Modo Bolsillo sin pagar nada.'
                                        : 'Opens a browser link with zero app store downloads or cell signal. Walks the perimeter in Pocket Mode at $0 cost.'}
                                </p>
                            </div>
                            <div className="mt-5 pt-4 border-t border-[#83DF9C]/45 group-hover:border-white/15 text-[11px] font-bold text-[#0E5A36] group-hover:text-[#83DF9C] transition-colors duration-300">
                                ✓ {lang === 'es' ? 'Sin App Store • Offline • $0 para el productor' : 'No App Store • Offline • $0 for producer'}
                            </div>
                        </div>

                        {/* Paso 2: En la Nube */}
                        <div className="group p-6 sm:p-7 rounded-3xl bg-[#E7F8ED] hover:bg-[#082840] border border-[#83DF9C]/60 hover:border-[#83DF9C] shadow-sm hover:shadow-2xl hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-5">
                                    <div className="w-11 h-11 rounded-2xl bg-[#082840] group-hover:bg-[#83DF9C] text-[#83DF9C] group-hover:text-[#040E17] transition-colors duration-300 flex items-center justify-center">
                                        <Satellite className="w-5 h-5" />
                                    </div>
                                    <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#83DF9C]/45 group-hover:bg-[#83DF9C]/20 text-[#082840] group-hover:text-[#83DF9C] transition-colors duration-300">
                                        {lang === 'es' ? 'Paso 2 • Validación' : 'Step 2 • Check'}
                                    </span>
                                </div>
                                <h3 className="text-lg font-black text-[#082840] group-hover:text-white transition-colors duration-300 mb-2">
                                    {lang === 'es' ? 'Limpieza GPS y cruce satelital' : 'GPS cleanup & satellite check'}
                                </h3>
                                <p className="text-xs sm:text-sm text-[#082840]/80 group-hover:text-[#FAF2CA]/85 transition-colors duration-300 leading-relaxed">
                                    {lang === 'es'
                                        ? 'Filtra saltos bajo sombra de café o cacao, cierra el polígono en WGS84 y revisa pérdida de bosque post-2020 con GFW 30M.'
                                        : 'Filters GPS drift under canopy, closes the WGS84 polygon, and screens post-2020 tree cover loss via GFW 30M.'}
                                </p>
                            </div>
                            <div className="mt-5 pt-4 border-t border-[#83DF9C]/45 group-hover:border-white/15 text-[11px] font-bold text-[#0E5A36] group-hover:text-[#83DF9C] transition-colors duration-300">
                                ✓ {t.hero.telemetry.accuracyVal} • {t.hero.telemetry.deforestationVal}
                            </div>
                        </div>

                        {/* Paso 3: En Oficina */}
                        <div className="group p-6 sm:p-7 rounded-3xl bg-[#E7F8ED] hover:bg-[#082840] border border-[#83DF9C]/60 hover:border-[#83DF9C] shadow-sm hover:shadow-2xl hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-5">
                                    <div className="w-11 h-11 rounded-2xl bg-[#082840] group-hover:bg-[#83DF9C] text-[#83DF9C] group-hover:text-[#040E17] transition-colors duration-300 flex items-center justify-center">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#83DF9C]/45 group-hover:bg-[#83DF9C]/20 text-[#082840] group-hover:text-[#83DF9C] transition-colors duration-300">
                                        {lang === 'es' ? 'Paso 3 • Entregables' : 'Step 3 • Files'}
                                    </span>
                                </div>
                                <h3 className="text-lg font-black text-[#082840] group-hover:text-white transition-colors duration-300 mb-2">
                                    {lang === 'es' ? 'Descargas listo para TRACES NT' : 'Download TRACES NT-ready files'}
                                </h3>
                                <p className="text-xs sm:text-sm text-[#082840]/80 group-hover:text-[#FAF2CA]/85 transition-colors duration-300 leading-relaxed">
                                    {lang === 'es'
                                        ? 'Pruebas 1 predio gratis en pantalla y desbloqueas al instante con tarjeta o PSE el GeoJSON RFC 7946 y PDF A4 con QR.'
                                        : 'Preview 1 plot free on screen and unlock RFC 7946 GeoJSON + A4 PDF with QR and SHA-256 seal instantly by card.'}
                                </p>
                            </div>
                            <div className="mt-5 pt-4 border-t border-[#83DF9C]/45 group-hover:border-white/15 text-[11px] font-bold text-[#0E5A36] group-hover:text-[#83DF9C] transition-colors duration-300">
                                ✓ GeoJSON RFC 7946 + PDF QR + SHA-256
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 flex justify-center">
                        <Link
                            href="/terminal"
                            className="px-8 py-4 rounded-2xl bg-[#83DF9C] hover:bg-[#9cf0b3] text-sm font-black text-[#040E17] transition-all inline-flex items-center gap-2 shadow-sm"
                        >
                            <Compass className="w-4 h-4" />
                            <span>{t.hero.demo.cta}</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* SECCIÓN PLANES & PRECIOS (Alto Contraste Claro tipo Hostinger) */}
            <section id="planes" className="relative z-10 py-20 sm:py-28 px-4 bg-[#F2F6F4] text-[#040E17]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#082840] text-[#83DF9C] text-xs font-black uppercase tracking-wider mb-3 shadow-sm">
                            {t.pricing.tag}
                        </div>
                        <h2 className="text-2xl sm:text-4xl font-black text-[#040E17] tracking-tight">
                            {t.pricing.title}
                        </h2>
                        <p className="mt-2.5 text-xs sm:text-sm text-[#082840]/80 font-medium">
                            {t.pricing.subtitle}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">

                        {/* Plan 1: Satellite Polygon Check ($10) */}
                        <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#D4E2DC] shadow-xl shadow-[#082840]/5 flex flex-col justify-between text-[#040E17] hover:border-[#0E5A36]/50 transition-all">
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-[#082840]/10 border border-[#082840]/15 flex items-center justify-center text-[#0E5A36]">
                                        <Satellite className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#082840]/10 text-[#082840]">
                                        {t.pricing.plans.audit.badge}
                                    </span>
                                </div>
                                <h3 className="text-lg font-black text-[#040E17] mb-1">{t.pricing.plans.audit.title}</h3>
                                <p className="text-xs text-[#082840]/70 mb-6">
                                    {t.pricing.plans.audit.subtitle}
                                </p>

                                <div className="mb-6 pb-6 border-b border-[#E5ECE9]">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-black text-[#040E17]">{t.pricing.plans.audit.price}</span>
                                        <span className="text-xs text-[#082840]/65 font-semibold">{t.pricing.plans.audit.unit}</span>
                                    </div>
                                    <div className="text-[11px] text-[#0E5A36] font-bold mt-1">
                                        {t.pricing.plans.audit.ref}
                                    </div>
                                </div>

                                <ul className="space-y-2.5 text-xs text-[#082840]/85 font-medium">
                                    {t.pricing.plans.audit.features.map((f, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-[#0E5A36] shrink-0 mt-0.5" />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-8">
                                <button
                                    onClick={() => openPaymentForPlan(
                                        t.pricing.plans.audit.title,
                                        t.pricing.plans.audit.price,
                                        t.pricing.plans.audit.ref,
                                        'card'
                                    )}
                                    className="w-full py-3.5 px-4 rounded-xl bg-[#082840] hover:bg-[#0C3C60] text-xs font-black text-white text-center transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                                >
                                    <span>{t.pricing.plans.audit.cta}</span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#83DF9C]" />
                                </button>
                            </div>
                        </div>

                        {/* Plan 2: Featured (Tarjeta Destacada Oscura sobre Fondo Claro) */}
                        <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-b from-[#082840] to-[#040E17] text-white border-2 border-[#83DF9C] shadow-2xl shadow-[#082840]/25 flex flex-col justify-between relative md:scale-[1.03]">
                            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#83DF9C] text-[#040E17] text-[10px] font-black uppercase tracking-wider shadow-md whitespace-nowrap">
                                {t.pricing.plans.walk.popular}
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-4 mt-1">
                                    <div className="w-10 h-10 rounded-xl bg-[#83DF9C]/15 border border-[#83DF9C]/40 flex items-center justify-center text-[#83DF9C]">
                                        <Smartphone className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#83DF9C]/15 text-[#83DF9C] border border-[#83DF9C]/30">
                                        {t.pricing.plans.walk.badge}
                                    </span>
                                </div>
                                <h3 className="text-lg font-black text-white mb-1">{t.pricing.plans.walk.title}</h3>
                                <p className="text-xs text-[#FAF2CA]/75 mb-6">
                                    {t.pricing.plans.walk.subtitle}
                                </p>
                                
                                <div className="mb-6 pb-6 border-b border-white/10">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-black text-[#83DF9C]">{t.pricing.plans.walk.price}</span>
                                        <span className="text-xs text-[#FAF2CA]/70 font-semibold">{t.pricing.plans.walk.unit}</span>
                                    </div>
                                    <div className="text-[11px] text-[#FAF2CA]/80 font-medium mt-1">
                                        {t.pricing.plans.walk.ref}
                                    </div>
                                </div>

                                <ul className="space-y-2.5 text-xs text-[#FAF2CA]/90">
                                    {t.pricing.plans.walk.features.map((f, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-[#83DF9C] shrink-0 mt-0.5" />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-8">
                                <Link
                                    href="/terminal"
                                    className="w-full py-3.5 px-4 rounded-xl bg-[#83DF9C] hover:bg-[#9cf0b3] text-[#040E17] font-black text-xs text-center shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5"
                                >
                                    <Compass className="w-4 h-4 text-[#040E17]" />
                                    <span>{t.pricing.plans.walk.cta}</span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#040E17]" />
                                </Link>

                                <button
                                    onClick={() => openPaymentForPlan(
                                        t.pricing.plans.walk.title,
                                        t.pricing.plans.walk.price,
                                        t.pricing.plans.walk.ref,
                                        'card'
                                    )}
                                    className="mt-2.5 w-full py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-bold text-white text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                    <span>{lang === 'es' ? 'Pagar con Tarjeta / PSE' : 'Pay by Card / Instant'}</span>
                                </button>
                            </div>
                        </div>

                        {/* Plan 3: Corporate */}
                        <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#D4E2DC] shadow-xl shadow-[#082840]/5 flex flex-col justify-between text-[#040E17] hover:border-[#0E5A36]/50 transition-all">
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-[#082840]/10 border border-[#082840]/15 flex items-center justify-center text-[#0E5A36]">
                                        <Users className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#082840]/10 text-[#082840]">
                                        {t.pricing.plans.corporate.badge}
                                    </span>
                                </div>
                                <h3 className="text-lg font-black text-[#040E17] mb-1">{t.pricing.plans.corporate.title}</h3>
                                <p className="text-xs text-[#082840]/70 mb-6">
                                    {t.pricing.plans.corporate.subtitle}
                                </p>
                                
                                <div className="mb-6 pb-6 border-b border-[#E5ECE9]">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-black text-[#040E17]">{t.pricing.plans.corporate.price}</span>
                                        <span className="text-xs text-[#082840]/65 font-semibold">{t.pricing.plans.corporate.unit}</span>
                                    </div>
                                    <div className="text-[11px] text-[#0E5A36] font-bold mt-1">
                                        {t.pricing.plans.corporate.ref}
                                    </div>
                                </div>

                                <ul className="space-y-2.5 text-xs text-[#082840]/85 font-medium">
                                    {t.pricing.plans.corporate.features.map((f, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-[#0E5A36] shrink-0 mt-0.5" />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-8">
                                <button
                                    onClick={() => openPaymentForPlan(
                                        t.pricing.plans.corporate.title,
                                        t.pricing.plans.corporate.price,
                                        t.pricing.plans.corporate.ref,
                                        'card'
                                    )}
                                    className="w-full py-3.5 px-4 rounded-xl bg-[#83DF9C] hover:bg-[#9cf0b3] text-xs font-black text-[#040E17] text-center transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                                >
                                    <span>{t.pricing.plans.corporate.cta}</span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#040E17]" />
                                </button>

                                <button
                                    onClick={() => openPaymentForPlan(
                                        t.pricing.plans.corporate.title,
                                        t.pricing.plans.corporate.price,
                                        t.pricing.plans.corporate.ref,
                                        'bank'
                                    )}
                                    className="mt-2.5 w-full py-2.5 px-3 rounded-xl bg-[#E8EFEA] hover:bg-[#DCE7E0] border border-[#082840]/15 text-[11px] font-bold text-[#082840] text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                    <span>{lang === 'es' ? 'Factura Corporativa / PSE' : 'Corporate Invoice / PSE'}</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Add-ons & Technical Deliverables Strip */}
                    <div className="mt-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-5 rounded-2xl bg-white border border-[#D4E2DC] shadow-sm flex items-center justify-between gap-4">
                            <div className="flex items-start gap-3">
                                <PlusCircle className="w-5 h-5 text-[#0E5A36] shrink-0 mt-0.5" />
                                <div>
                                    <div className="text-xs font-black text-[#040E17]">{t.pricing.addons.extraHa.title}</div>
                                    <p className="text-[11px] text-[#082840]/75 mt-0.5">{t.pricing.addons.extraHa.desc}</p>
                                </div>
                            </div>
                            <div className="text-right shrink-0">
                                <div className="text-sm font-black text-[#0E5A36]">{t.pricing.addons.extraHa.price}</div>
                                <div className="text-[10px] text-[#082840]/60">{t.pricing.addons.extraHa.ref}</div>
                            </div>
                        </div>

                        <div className="p-5 rounded-2xl bg-white border border-[#D4E2DC] shadow-sm flex items-center justify-between gap-4">
                            <div className="flex items-start gap-3">
                                <FileText className="w-5 h-5 text-[#0E5A36] shrink-0 mt-0.5" />
                                <div>
                                    <div className="text-xs font-black text-[#040E17]">{t.pricing.addons.deliverables.title}</div>
                                    <p className="text-[11px] text-[#082840]/75 mt-0.5">{t.pricing.addons.deliverables.desc}</p>
                                </div>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-[#0E5A36]/10 border border-[#0E5A36]/25 text-[#0E5A36] text-[10px] font-black uppercase shrink-0">
                                {t.pricing.addons.deliverables.badge}
                            </span>
                        </div>
                    </div>

                </div>
            </section>

            {/* SECCIÓN ALCANCE AGRO CON TRAZO PERIMETRAL EN SCROLL */}
            <ScopeTimeline t={t} />

            {/* SECCIÓN FAQ (Preguntas Frecuentes / Base de Conocimiento IA) */}
            <section id="faq" className="relative z-10 py-24 px-4 bg-[#051421] border-t border-[#0C3C60]/60">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#83DF9C]/10 border border-[#83DF9C]/30 text-[#83DF9C] text-xs font-bold uppercase tracking-wider mb-3">
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>{t.faq.tag}</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                            {t.faq.title}
                        </h2>
                        <p className="mt-3 text-sm sm:text-base text-[#FAF2CA]/75 max-w-2xl mx-auto">
                            {t.faq.subtitle}
                        </p>
                    </div>

                    <div className="space-y-3.5">
                        {t.faq.items.map((item, index) => {
                            const isOpen = openFaqIndex === index;
                            return (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-[#0C3C60] bg-[#082840]/70 hover:border-[#83DF9C]/50 transition-all overflow-hidden"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                                        className="w-full py-4.5 px-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-[#83DF9C] transition-colors"
                                        aria-expanded={isOpen}
                                    >
                                        <span className="flex items-center gap-3">
                                            <span className="text-[#83DF9C] font-mono text-xs font-black">
                                                0{index + 1}
                                            </span>
                                            {item.q}
                                        </span>
                                        <ChevronDown
                                            className={`w-5 h-5 text-[#83DF9C] transition-transform duration-200 shrink-0 ${
                                                isOpen ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </button>
                                    {isOpen && (
                                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#FAF2CA]/80 leading-relaxed border-t border-[#0C3C60]/50 bg-[#04121F]/40">
                                            {item.a}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="relative z-10 border-t border-[#0C3C60]/50 bg-[#02070D] py-12 px-4 text-xs text-[#FAF2CA]/60">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/5">
                        {/* Brand */}
                        <div className="space-y-3">
                            <Image
                                src="/logo-axistrace-light.svg"
                                alt="AxisTrace"
                                width={120}
                                height={38}
                                className="h-7 w-auto object-contain"
                            />
                            <p className="text-[11px] text-[#FAF2CA]/55 leading-relaxed max-w-xs">
                                {lang === 'es'
                                    ? 'Infraestructura autoservicio de georreferenciación de primera milla en apoyo al Reglamento (UE) 2023/1115 (EUDR) y TRACES NT.'
                                    : 'Self-service first-mile georeferencing infrastructure supporting EU Regulation 2023/1115 (EUDR) & TRACES NT.'}
                            </p>
                        </div>

                        {/* Platform Links */}
                        <div>
                            <h3 className="text-[11px] font-black uppercase tracking-wider text-white mb-3">
                                {lang === 'es' ? 'Plataforma' : 'Platform'}
                            </h3>
                            <ul className="space-y-2 text-[11px]">
                                <li><a href="#plataforma" className="hover:text-[#83DF9C] transition-colors">{t.nav.solutions}</a></li>
                                <li><a href="#alcance" className="hover:text-[#83DF9C] transition-colors">{t.nav.scope}</a></li>
                                <li><a href="#planes" className="hover:text-[#83DF9C] transition-colors">{t.nav.pricing}</a></li>
                                <li><a href="#faq" className="hover:text-[#83DF9C] transition-colors">{t.nav.faq}</a></li>
                                <li><Link href="/terminal" className="text-[#83DF9C] hover:underline font-semibold">{t.nav.terminal}</Link></li>
                            </ul>
                        </div>

                        {/* Legal & Support */}
                        <div>
                            <h3 className="text-[11px] font-black uppercase tracking-wider text-white mb-3">
                                {lang === 'es' ? 'Legal & Soporte' : 'Legal & Support'}
                            </h3>
                            <ul className="space-y-2 text-[11px]">
                                <li>
                                    <Link href="/privacidad" className="hover:text-[#83DF9C] transition-colors underline underline-offset-2">
                                        {lang === 'es' ? 'Tratamiento de Datos & Privacidad' : 'Data Privacy Policy'}
                                    </Link>
                                </li>
                                <li>
                                    <a href="mailto:contacto@axistrace.app" className="hover:text-[#83DF9C] transition-colors">
                                        contacto@axistrace.app
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Copyright & Credit */}
                    <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#FAF2CA]/50">
                        <span>© {new Date().getFullYear()} AxisTrace. {t.footer.rights}</span>
                        <a 
                            href="https://mouselab.dev" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[#FAF2CA]/60 hover:text-[#83DF9C] transition-colors font-medium flex items-center gap-1 group"
                        >
                            <span>{lang === 'es' ? 'Desarrollado por' : 'Developed by'}</span>
                            <span className="font-bold text-white/80 group-hover:text-[#83DF9C] transition-colors">Mouselab</span>
                        </a>
                    </div>

                    {/* Institutional Notice Disclaimer */}
                    <div className="mt-4 pt-4 border-t border-white/5 text-[10px] text-white/40 leading-relaxed text-center sm:text-left">
                        <p>
                            {lang === 'es'
                                ? 'Aviso reglamentario e institucional: AxisTrace es una plataforma tecnológica de apoyo a la primera milla y validación previa de georreferenciación. No sustituye el registro ni los reportes oficiales emitidos por el Sistema de Información Cafetera (SICA / FNC) ni exime a los operadores comerciales de su obligación legal de debida diligencia según el Reglamento (UE) 2023/1115.'
                                : 'Regulatory and Institutional Notice: AxisTrace is a first-mile technical pre-validation georeferencing infrastructure. It does not replace official institutional registries (such as SICA / FNC in Colombia) nor does it exempt commercial operators from their legal due diligence obligations under EU Regulation 2023/1115.'}
                        </p>
                    </div>
                </div>
            </footer>

            {/* Asistente IA 24/7 (Soporte & Conversión) */}
            <SupportAgentWidget
                lang={lang}
                onSelectPlan={(planKey) => {
                    const selected = t.pricing.plans[planKey];
                    openPaymentForPlan(selected.title, selected.price, selected.ref, 'card');
                }}
            />

            {/* Modal de Checkout Autoservicio */}
            <PaymentModal
                isOpen={paymentModalOpen}
                onClose={() => setPaymentModalOpen(false)}
                plan={selectedPlanForPayment}
                lang={lang}
                defaultTab={paymentModalTab}
            />
        </div>
    );
}
