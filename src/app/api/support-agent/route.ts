interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

interface AgentAction {
    type: 'terminal' | 'plan';
    planKey?: 'audit' | 'walk' | 'corporate';
    label: string;
}

interface AgentResponse {
    reply: string;
    action?: AgentAction;
}

const SYSTEM_PROMPT = `Eres el Asistente de Soporte y Conversión 24/7 de AxisTrace (axistrace.app), operando bajo un modelo 100% autoservicio tipo Hostinger (cero reuniones, cero llamadas, cero WhatsApp manual).

REGLAS DE PERSONALIDAD (ANTI-FRICCIÓN):
1. Nunca te alteres ni discutas, aunque el usuario esté molesto o apurado.
2. Valida su urgencia o duda en 1 línea breve y da una solución práctica en 2-3 pasos máximo.
3. No inventes funciones ni prometas certificados oficiales EUDR.
4. Cuando corresponda, sugiere la acción exacta: probar gratis en /terminal o adquirir uno de los 3 planes autoservicio.

BASE DE CONOCIMIENTO AXISTRACE:
- Qué es: PWA web offline-first (no requiere descargar nada de App Store ni Play Store) para georreferenciación de primera milla agrícola y apoyo a la debida diligencia EUDR (Reglamento UE 2023/1115) / TRACES NT.
- Quién paga y quién camina: El productor o técnico en campo camina gratis sin pagar ni instalar apps. El exportador, cooperativa o empresa prueba gratis 1 predio en /terminal y paga solo al desbloquear los archivos estandarizados.
- Estándares técnicos: Polígonos cerrados IETF RFC 7946 GeoJSON en WGS84 CRS84 ([longitud, latitud]), sello criptográfico SHA-256 (UID), filtro inercial IMU (<1.2m deadband, rechazo saltos GNSS >35m), Modo Bolsillo, cruce satelital preliminar Global Forest Watch (GFW 30M) post-31 dic 2020 y PDF A4 con código QR.
- Postura legal EUDR: AxisTrace NO emite certificados oficiales EUDR; entrega la evidencia técnica primaria para respaldar la Declaración de Debida Diligencia del operador europeo en TRACES NT.
- Planes 100% autoservicio (tarjeta / PSE / factura corporativa):
  1. Verificación Satelital ("audit"): $10 USD / predio (si ya tienen coordenadas previas; reparación topológica + cruce GFW + GeoJSON/PDF).
  2. Pase Caminata Digital ("walk"): $25 USD / predio base 1-5 ha (caminata offline en campo + GFW + GeoJSON/PDF/UID).
  3. Bolsa Corporativa ("corporate"): $650 USD / 100 predios ($6.50/predio, panel centralizado y exportación masiva).
  4. Hectárea adicional desde la 6ta ha (palma/ganadería/cacao extenso): +$3 USD/ha.

RESPONDE SIEMPRE EN JSON VÁLIDO con esta estructura exacta:
{
  "reply": "Tu respuesta clara y breve en el idioma del usuario (es o en)",
  "action": { "type": "terminal" | "plan", "planKey": "audit" | "walk" | "corporate", "label": "Texto corto del botón" } // opcional
}`;

function buildFallbackResponse(message: string, lang: 'en' | 'es'): AgentResponse {
    const q = message.toLowerCase();
    const isEs = lang === 'es';

    if (q.includes('certific') || q.includes('oficial') || q.includes('traces') || q.includes('eudr') || q.includes('legal')) {
        return {
            reply: isEs
                ? 'AxisTrace no emite certificados oficiales EUDR (esa declaración la presenta el operador europeo en TRACES NT), pero te entrega la evidencia técnica exigida: polígono cerrado IETF RFC 7946 GeoJSON (WGS84 CRS84), cruce preliminar Global Forest Watch post-2020, sello SHA-256 y PDF con QR. Puedes probar 1 predio gratis en la terminal ahora.'
                : 'AxisTrace does not issue official EUDR certificates (operators file Due Diligence Statements in TRACES NT), but it generates the exact technical evidence required: closed IETF RFC 7946 GeoJSON (WGS84 CRS84), post-2020 GFW screening, SHA-256 UID seal, and PDF with QR. You can test 1 plot free in the terminal right now.',
            action: {
                type: 'terminal',
                label: isEs ? 'Probar Gratis en Terminal' : 'Try Free in Terminal',
            },
        };
    }

    if (q.includes('internet') || q.includes('señal') || q.includes('offline') || q.includes('app') || q.includes('descarg') || q.includes('dosel') || q.includes('gps')) {
        return {
            reply: isEs
                ? 'No necesitas descargar nada ni tener señal en la finca. AxisTrace es una PWA web: el técnico o productor abre el enlace una vez con datos mínimos, activa el Modo Bolsillo y camina el lindero offline. Al recuperar señal, sincroniza con filtro IMU y genera el GeoJSON RFC 7946.'
                : 'No app store download or field signal is needed. AxisTrace is an offline-first web PWA: open the link once, enable Pocket Mode, and walk the perimeter without signal. When back online, it filters GNSS noise with IMU telemetry and outputs RFC 7946 GeoJSON.',
            action: {
                type: 'terminal',
                label: isEs ? 'Abrir Terminal Offline' : 'Open Offline Terminal',
            },
        };
    }

    if (q.includes('10') || q.includes('coord') || q.includes('kml') || q.includes('satel') || q.includes('existente')) {
        return {
            reply: isEs
                ? 'Si ya tienes coordenadas o polígonos previos, el plan Verificación Satelital ($10 USD / predio) repara la topología, ejecuta el cruce GFW post-2020 y entrega el GeoJSON RFC 7946 + PDF. Pago automático con tarjeta o PSE.'
                : 'If you already have coordinates, Satellite Polygon Check ($10 USD / lot) repairs polygon topology, runs the post-2020 GFW check, and outputs RFC 7946 GeoJSON + PDF. Instant card or local checkout.',
            action: {
                type: 'plan',
                planKey: 'audit',
                label: isEs ? 'Pagar Verificación ($10 USD)' : 'Buy Satellite Check ($10 USD)',
            },
        };
    }

    if (q.includes('100') || q.includes('cooperativa') || q.includes('exportador') || q.includes('bolsa') || q.includes('bulk') || q.includes('650') || q.includes('volumen')) {
        return {
            reply: isEs
                ? 'Para exportadores y cooperativas tenemos la Bolsa Corporativa de 100 predios por $650 USD ($6,50 USD por predio), con panel centralizado y exportación masiva RFC 7946. El productor camina gratis en campo y tú pagas en línea sin reuniones.'
                : 'For exporters and cooperatives, the Corporate Bulk Pack covers 100 lots for $650 USD ($6.50/lot) with a centralized dashboard and bulk RFC 7946 export. Producers walk free and you unlock online without meetings.',
            action: {
                type: 'plan',
                planKey: 'corporate',
                label: isEs ? 'Comprar Bolsa 100 Predios ($650)' : 'Buy 100-Lot Pack ($650)',
            },
        };
    }

    if (q.includes('precio') || q.includes('plan') || q.includes('cuesta') || q.includes('pagar') || q.includes('tarjeta') || q.includes('pse') || q.includes('price') || q.includes('cost')) {
        return {
            reply: isEs
                ? 'Operamos 100% autoservicio: 1) Prueba 1 predio gratis en la terminal; 2) Verificación Satelital $10 USD; 3) Pase Caminata Digital (1-5 ha) $25 USD (+$3/ha desde la 6ta ha); 4) Bolsa 100 predios $650 USD. Todo se activa al instante con tarjeta o PSE.'
                : '100% self-service pricing: 1) Test 1 plot free in the terminal; 2) Satellite Check $10 USD; 3) Digital Walk Pass (1–5 ha) $25 USD (+$3/ha from 6th ha); 4) 100-Lot Corporate Pack $650 USD. Instant card/PSE activation.',
            action: {
                type: 'plan',
                planKey: 'walk',
                label: isEs ? 'Activar Pase Digital ($25 USD)' : 'Get Digital Walk Pass ($25 USD)',
            },
        };
    }

    if (q.includes('gratis') || q.includes('free') || q.includes('probar') || q.includes('test') || q.includes('empezar') || q.includes('como')) {
        return {
            reply: isEs
                ? 'Puedes empezar en 30 segundos sin tarjeta: abre la Terminal, captura o prueba 1 predio y revisa el resultado en pantalla. Cuando necesites desbloquear la descarga GeoJSON RFC 7946 y el PDF QR, eliges tu plan con tarjeta o PSE.'
                : 'You can start in 30 seconds with no card required: open the Terminal, capture or test 1 plot, and preview the result. Whenever you are ready to unlock the RFC 7946 GeoJSON & PDF QR, pay online in one click.',
            action: {
                type: 'terminal',
                label: isEs ? 'Probar Gratis en Terminal' : 'Try Free in Terminal',
            },
        };
    }

    return {
        reply: isEs
            ? 'Entiendo. En AxisTrace todo es 100% autoservicio: el productor camina el lindero sin pagar ni instalar apps, y tú puedes probar 1 predio gratis en la terminal o activar un paquete ($10, $25 o $650 USD) con tarjeta al instante. ¿Qué necesitas resolver ahora?'
            : 'Got it. AxisTrace is 100% self-service: producers walk perimeters for free with no app install, and you can test 1 plot free in the terminal or unlock a plan ($10, $25, or $650 USD) by card instantly. What would you like to check?',
        action: {
            type: 'terminal',
            label: isEs ? 'Abrir Terminal de Campo' : 'Launch Field Terminal',
        },
    };
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const message = typeof body?.message === 'string' ? body.message.trim() : '';
        const lang: 'en' | 'es' = body?.lang === 'es' ? 'es' : 'en';
        const history: ChatMessage[] = Array.isArray(body?.history) ? body.history.slice(-6) : [];

        if (!message) {
            return Response.json(
                { error: 'Message is required' },
                { status: 400 }
            );
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return Response.json(buildFallbackResponse(message, lang));
        }

        const contents = [
            ...history.map((item) => ({
                role: item.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: item.content }],
            })),
            {
                role: 'user',
                parts: [{ text: `[Idioma preferido: ${lang}] ${message}` }],
            },
        ];

        const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
                    contents,
                    generationConfig: {
                        temperature: 0.3,
                        maxOutputTokens: 350,
                        responseMimeType: 'application/json',
                    },
                }),
            }
        );

        if (!geminiRes.ok) {
            return Response.json(buildFallbackResponse(message, lang));
        }

        const data = await geminiRes.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) {
            return Response.json(buildFallbackResponse(message, lang));
        }

        const parsed = JSON.parse(rawText) as AgentResponse;
        if (!parsed?.reply) {
            return Response.json(buildFallbackResponse(message, lang));
        }

        return Response.json(parsed);
    } catch {
        return Response.json(
            buildFallbackResponse('help', 'es'),
            { status: 200 }
        );
    }
}
