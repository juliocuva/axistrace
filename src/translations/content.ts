export type Language = 'en' | 'es';

export const translations = {
    en: {
        banner: {
            title: "Mandatory EU Deforestation Regulation (EU) 2023/1115 (EUDR) Due Diligence Support",
            subtitle: "First-mile perimeter georeferencing and preliminary satellite checks"
        },
        nav: {
            scope: "Agri Scope",
            solutions: "Platform",
            pricing: "Plans & Pricing",
            faq: "FAQ",
            terminal: "Launch Terminal"
        },
        hero: {
            badge: "EUDR (EU) 2023/1115 Due Diligence Support",
            rating: "100% Self-Service • Zero Meetings",
            title1: "EUDR Polygons",
            title2: "Without Field Friction.",
            title3: "Ready for TRACES NT.",
            description: "Producers walk the perimeter offline for free with zero app downloads. Exporters and co-ops test 1 plot free in the terminal and unlock RFC 7946 GeoJSON + PDF QR dossiers instantly by card.",
            ctaPrimary: "Try Free in Terminal",
            ctaSecondary: "View Plans ($10–$650)",
            perks: ["1 free test plot • Zero meetings", "Producer walks free • Instant card unlock"],
            demo: {
                badge: "90s Walkthrough",
                title: "See How AxisTrace Works",
                subtitle: "From offline smartphone perimeter walk to TRACES NT-ready GeoJSON & PDF dossier.",
                steps: [
                    "1. Producer opens PWA link offline ($0 cost)",
                    "2. IMU noise filter + GFW 30M post-2020 check",
                    "3. Unlock RFC 7946 GeoJSON + PDF QR by card"
                ],
                cta: "Test Live Terminal Now"
            },
            telemetry: {
                title: "Live GNSS Farm Telemetry",
                status: "Live",
                accuracy: "GPS Precision:",
                accuracyVal: "± 3.0 m (Mobile GNSS)",
                deforestation: "Deforestation Check:",
                deforestationVal: "Zero post-2020",
                crypto: "Security Code:",
                cryptoVal: "SHA-256 UID"
            },
            bottom: {
                selfService: "100% Self-Service Web PWA",
                resolution: "Global Forest Watch (GFW 30M) Baseline Check",
                standard: "IETF RFC 7946 GeoJSON Standard"
            }
        },
        trust: {
            label: "Technical Standards Supporting Due Diligence:",
            badges: ["EUDR (EU) 2023/1115 Formats", "Global Forest Watch (GFW 30M)", "IETF RFC 7946 GeoJSON", "WGS84 Coordinates"]
        },
        scope: {
            tag: "Agricultural Scope & Regulated Chains",
            title1: "How Far Does the Platform Reach?",
            title2: "Precision Perimeter Mapping for Every Sector",
            subtitle: "Follow the perimeter trajectory. Each numbered vertex illustrates a key regulated commodity preparing for European market compliance.",
            items: {
                coffee: {
                    node: "11",
                    tag: "Coffee Sector",
                    badge: "Export Coffee",
                    title: "Coffee Plantations",
                    desc: "Map micro-lots and highland shade-grown coffee parcels. Enable green or specialty coffee shipments to include verified field perimeters and preliminary post-2020 deforestation checks.",
                    pills: ["Parcels >4 ha", "Exporter Cooperatives", "Digital Security Seal"]
                },
                cacao: {
                    node: "22",
                    tag: "Agroforestry Systems",
                    badge: "Cocoa & Derivatives",
                    title: "Cocoa Plantations",
                    desc: "Engineered for cacao cultivated under forest canopies in humid tropical regions. Distinguishes productive agroforestry canopy from primary deforestation to support due diligence.",
                    pills: ["Fine Flavour Cocoa", "Regenerative Agroforestry", "Offline Field Capture"]
                },
                palm: {
                    node: "35",
                    tag: "Large Acreage Holdings",
                    badge: "Oil Palm",
                    title: "Oil Palm Plantations",
                    desc: "High-throughput topological boundary verification for commercial oil palm blocks. Scales seamlessly from the 6th hectare upward at $3 USD/ha, supporting due diligence that production areas align with pre-2020 forest baselines.",
                    pills: ["Scalable >100 ha", "Satellite Forest Baseline", "Mill Traceability"]
                },
                cattle: {
                    node: "48",
                    tag: "Sustainable Livestock",
                    badge: "Bovine & Hides",
                    title: "Cattle Ranching & Leather",
                    desc: "Georeference rotational grazing paddocks and silvopastoral systems. Generate technical records supporting due diligence for deforestation-free livestock supply chains.",
                    pills: ["EUDR Beef & Leather", "Silvopastoral Systems", "Closed Geometric Rings"]
                },
                closing: {
                    node: "58",
                    badge: "Geoclosure Vertex #58 • Verified Polygon",
                    question: "Which Agricultural Supply Chain Do You Need to Georeference for Europe?",
                    desc: "Whether you export or source coffee, cocoa, palm, rubber, timber, soy, or livestock, AxisTrace gives your field teams a zero-install offline PWA so you receive standardized EUDR perimeters without meetings.",
                    ctaPrimary: "Try Free in Terminal",
                    ctaSecondaryText: "View Plans & Pricing"
                }
            }
        },
        unifiedPlatform: {
            tag: "How it works",
            title1: "The producer walks the plot.",
            title2: "You get the evidence.",
            subtitle: "Georeferencing done by the person who knows the boundaries, with a report you can review.",
            cards: [
                {
                    tag: "Step 01",
                    title: "1. Digital walk",
                    desc: "The producer walks the perimeter with their phone. Capture works without a connection and filters GPS noise under the canopy.",
                    bullet: "Offline capture under the canopy"
                },
                {
                    tag: "Step 02",
                    title: "2. Preliminary satellite check",
                    desc: "Looks for tree cover loss after 31 December 2020. Until it completes, the status shows as UNVERIFIED.",
                    bullet: "Post-2020 tree cover loss screening"
                },
                {
                    tag: "Step 03",
                    title: "3. Report and file",
                    desc: "A PDF with a QR code and a GeoJSON (RFC 7946), with an integrity seal and timestamp. It supports your due diligence; it is not a certificate.",
                    bullet: "RFC 7946 GeoJSON & PDF for due diligence"
                }
            ]
        },
        pricing: {
            tag: "100% Self-Service • Zero Meetings",
            title: "Transparent Self-Service Plans",
            subtitle: "Test 1 parcel free in the terminal. Unlock standardized RFC 7946 GeoJSON & PDF downloads instantly by card—no calls or contracts.",
            plans: {
                audit: {
                    badge: "No walk needed",
                    title: "Satellite Polygon Check",
                    subtitle: "For parcels with existing surveyor coordinates.",
                    price: "$10",
                    unit: "USD / lot",
                    ref: "~ 40,000 COP",
                    features: [
                        "Topological repair of vertex sequence",
                        "Post-2020 satellite forest baseline check",
                        "Standardized GeoJSON (RFC 7946) + Cartographic PDF"
                    ],
                    cta: "Check Coordinates"
                },
                walk: {
                    popular: "Instant Self-Service",
                    badge: "1 to 5 Hectares",
                    title: "Digital Walk Pass",
                    subtitle: "On-site self-service mapping with instant card unlock.",
                    price: "$25",
                    unit: "USD / base lot",
                    ref: "~ 100,000 COP • Instant card unlock",
                    features: [
                        "Pocket mode with inertial telemetry to mitigate tampering",
                        "Global Forest Watch (GFW) post-2020 screening",
                        "A4 Cartographic PDF report with QR",
                        "RFC 7946 GeoJSON with Integrity Identifier (UID)"
                    ],
                    cta: "Try Free in Terminal"
                },
                corporate: {
                    badge: "Up to 100 Lots",
                    title: "Corporate Bulk Pack",
                    subtitle: "For producer associations, cooperatives & exporters.",
                    price: "$650",
                    unit: "USD / pack",
                    ref: "$6.50 USD / lot (~ 2,600,000 COP total)",
                    features: [
                        "100 mapping passes for internal technicians",
                        "Centralized dashboard for member lots",
                        "Bulk batch export in RFC 7946 format"
                    ],
                    cta: "Buy 100-Lot Pack"
                }
            },
            addons: {
                extraHa: {
                    title: "Additional Hectare (Large Acreage)",
                    desc: "Applies from the 6th hectare onward for oil palm, cattle ranches, or large cocoa estates.",
                    price: "+$3 USD",
                    ref: "~ 12,000 COP / ha"
                },
                deliverables: {
                    title: "Technical Deliverables Included",
                    desc: "A4 Cartographic PDF Report with QR + RFC 7946 GeoJSON with Unique Identifier (UID).",
                    badge: "Included"
                }
            }
        },
        faq: {
            tag: "Knowledge Base & Answers",
            title: "Frequently Asked Questions",
            subtitle: "Direct technical answers regarding EUDR compliance, formats, and field operations.",
            items: [
                {
                    q: "What is AxisTrace and how does it support EUDR compliance?",
                    a: "AxisTrace is a first-mile digital georeferencing and satellite deforestation screening infrastructure designed for agricultural producers, cooperatives, and exporters. It enables field mapping via mobile smartphones to generate RFC 7946 GeoJSON files and cartographic PDF dossiers required for Due Diligence Statements under European Union Deforestation Regulation (EU) 2023/1115 (EUDR)."
                },
                {
                    q: "Does AxisTrace issue an official EUDR certificate?",
                    a: "No. Under Regulation (EU) 2023/1115, only competent authorities and European operators holding due diligence responsibility can submit Due Diligence Statements in TRACES NT. AxisTrace provides the primary technical evidence: verified perimeter polygons, satellite deforestation baseline screenings, and tamper-evident SHA-256 integrity seals (UID) that support compliance."
                },
                {
                    q: "What polygon standard is generated for TRACES NT?",
                    a: "AxisTrace generates geographic files in strict compliance with the IETF RFC 7946 GeoJSON standard in WGS84 CRS84 coordinates ([longitude, latitude] order) with closed linear rings (where the first and last vertex are identical). This geometry is directly consumable by the European Commission's TRACES NT customs platform."
                },
                {
                    q: "Do producers need to download an app from Google Play or App Store?",
                    a: "No. AxisTrace operates as a 100% web-based Progressive Web App (PWA) inside any standard mobile browser (Chrome, Safari, Firefox). It utilizes native device GNSS hardware and runs offline in remote rural fields without requiring any store installation."
                },
                {
                    q: "How is the December 31, 2020 deforestation cutoff date verified?",
                    a: "The captured polygon is screened against Global Forest Watch (GFW 30M) and Copernicus satellite tree cover loss layers. The platform checks whether any forest canopy loss took place after the strict EUDR cutoff date of December 31, 2020. If deforestation is detected, it is flagged in the report; otherwise, it is validated against the pre-2020 baseline."
                },
                {
                    q: "How does the digital walk work under dense canopy without mobile signal?",
                    a: "AxisTrace features an offline-first architecture. When field technicians walk the parcel perimeter under dense tree cover (coffee or cocoa shade), native GNSS coordinates and inertial telemetry (IMU) are buffered locally. Once the device reconnects to Wi-Fi or cellular network, the data syncs to generate the final GeoJSON and PDF dossier."
                },
                {
                    q: "What are the pricing plans and payment options?",
                    a: "100% self-service with zero meetings or mandatory monthly lock-ins: Satellite Check ($10 USD / plot), Digital Walk Pass ($25 USD / base plot 1–5 ha), and Corporate Bulk Pack ($650 USD / 100 plots, ~$6.50/plot). Instant automated checkout via credit/debit card, PSE, and local/international payment rails."
                }
            ]
        },
        finalCta: {
            title: "Start Georeferencing Today",
            subtitle: "100% self-service on your smartphone. Try it in the terminal and unlock your deliverables instantly.",
            button: "Launch Field Terminal Now",
            secondaryButton: "View Plans & Pricing"
        },
        footer: {
            rights: "All rights reserved. Designed for Global Agricultural First-Mile Traceability."
        }
    },
    es: {
        banner: {
            title: "Apoyo para la debida diligencia del Reglamento contra la Deforestación (UE) 2023/1115 (EUDR)",
            subtitle: "Georreferenciación de primera milla y verificación satelital preliminar"
        },
        nav: {
            scope: "Alcance Agro",
            solutions: "Plataforma",
            pricing: "Planes & Precios",
            faq: "Preguntas Frecuentes",
            terminal: "Abrir Terminal"
        },
        hero: {
            badge: "Apoyo para Debida Diligencia EUDR 2023/1115",
            rating: "100% Autoservicio • Cero Reuniones",
            title1: "Polígonos EUDR",
            title2: "Sin Fricción en Campo.",
            title3: "Listos para TRACES NT.",
            description: "El productor camina el lindero sin conexión y sin pagar ni instalar apps. Exportadores y cooperativas prueban 1 predio gratis en la terminal y desbloquean GeoJSON RFC 7946 + PDF con QR al instante con tarjeta.",
            ctaPrimary: "Probar Gratis en Terminal",
            ctaSecondary: "Ver Planes ($10–$650)",
            perks: ["1 predio de prueba gratis • Cero reuniones", "Productor camina gratis • Pago con tarjeta"],
            demo: {
                badge: "Demo en 90 seg",
                title: "Cómo Funciona AxisTrace",
                subtitle: "De caminata offline en celular a expediente GeoJSON RFC 7946 y PDF con QR para TRACES NT.",
                steps: [
                    "1. El productor abre el link PWA sin internet ($0)",
                    "2. Filtro IMU + cruce satelital GFW 30M post-2020",
                    "3. Desbloqueo inmediato con tarjeta (GeoJSON + PDF)"
                ],
                cta: "Probar Terminal en Vivo"
            },
            telemetry: {
                title: "Telemetría GNSS en Finca",
                status: "En Vivo",
                accuracy: "Precisión GPS:",
                accuracyVal: "± 3.0 m (GNSS Móvil)",
                deforestation: "Cruce Deforestación:",
                deforestationVal: "Cero post-2020",
                crypto: "Sello de Integridad:",
                cryptoVal: "SHA-256 UID"
            },
            bottom: {
                selfService: "PWA Web 100% Autoservicio",
                resolution: "Cruce con Global Forest Watch (GFW 30M)",
                standard: "Validación IETF RFC 7946"
            }
        },
        trust: {
            label: "Estándares Técnicos de Apoyo a la Debida Diligencia:",
            badges: ["Formatos EUDR Comisión Europea", "Global Forest Watch (GFW 30M)", "IETF RFC 7946 GeoJSON", "Coordenadas WGS84"]
        },
        scope: {
            tag: "Alcance Agrícola & Cadenas Productivas",
            title1: "¿Hasta Dónde Llega el Sistema?",
            title2: "Delimitación Precisa para Cada Sector",
            subtitle: "Sigue el recorrido perimetral. Cada vértice numerado ilustra una de las cadenas reguladas que apoyamos en su debida diligencia de exportación.",
            items: {
                coffee: {
                    node: "11",
                    tag: "Sector Cafetero",
                    badge: "Café de Exportación",
                    title: "Plantaciones de Café",
                    desc: "Delimita microlotes y fincas cafeteras tradicionales o bajo sombra en laderas de alta montaña. Permite que el café de exportación cuente con su delimitación perimetral y validación técnica previa de no deforestación post-2020.",
                    pills: ["Lotes >4 ha", "Asociaciones Cafeteras", "Sello Digital UID"]
                },
                cacao: {
                    node: "22",
                    tag: "Sistemas Agroforestales",
                    badge: "Cacao & Derivados",
                    title: "Plantaciones de Cacao",
                    desc: "Ideal para cacaotales bajo dosel forestal en zonas tropicales húmedas. La app discrimina la cobertura arbórea productiva de la deforestación primaria, apoyando a los pequeños cacaocultores en el cumplimiento técnico de debida diligencia de la UE.",
                    pills: ["Cacao Fino y de Aroma", "Agroforestería Regenerativa", "Captura sin Conexión"]
                },
                palm: {
                    node: "35",
                    tag: "Grandes Extensiones",
                    badge: "Palma de Aceite",
                    title: "Plantaciones de Palma",
                    desc: "Monitoreo perimetral y topológico de parcelas palmicultoras. Aplica a partir de la 6ta hectárea con tarifa escalable de $3 USD/ha, respaldando la debida diligencia sobre áreas alineadas con la línea base forestal pre-2020.",
                    pills: ["Escalabilidad >100 ha", "Línea Base Satelital", "Trazabilidad Almazaras"]
                },
                cattle: {
                    node: "48",
                    tag: "Ganadería Sostenible",
                    badge: "Bovinos & Pastoreo",
                    title: "Ganadería Bovina & Cueros",
                    desc: "Georreferenciación de potreros y rotación silvopastoril. Aporta registros técnicos georreferenciados para respaldar la debida diligencia de hatos ganaderos en predios sin deforestación post-2020.",
                    pills: ["Carne & Cueros EUDR", "Predios Silvopastoriles", "Perímetros Cerrados"]
                },
                closing: {
                    node: "58",
                    badge: "Punto de Geocierre #58 • Polígono Verificado",
                    question: "¿En qué rama del agro necesitas georreferenciar para ingresar a Europa?",
                    desc: "Si exportas o acopias café, cacao, palma, caucho, madera, soya o ganado, AxisTrace entrega a tu red en campo una PWA offline sin instalaciones ni pagos para que recibas perímetros EUDR listos sin reuniones.",
                    ctaPrimary: "Probar Gratis en Terminal",
                    ctaSecondaryText: "Ver Planes y Precios"
                }
            }
        },
        unifiedPlatform: {
            tag: "Cómo funciona",
            title1: "El productor camina su lote.",
            title2: "Usted recibe la evidencia.",
            subtitle: "Georreferenciación hecha por quien conoce los linderos, con un informe que usted puede revisar.",
            cards: [
                {
                    tag: "Paso 01",
                    title: "1. Caminata digital",
                    desc: "El productor recorre el perímetro con su celular. La captura no necesita conexión y filtra el ruido del GPS bajo el dosel.",
                    bullet: "Captura sin conexión bajo el dosel"
                },
                {
                    tag: "Paso 02",
                    title: "2. Verificación satelital preliminar",
                    desc: "Consulta si hubo pérdida de cobertura arbórea después del 31 de diciembre de 2020. Mientras no se complete, el estado figura como NO VERIFICADO.",
                    bullet: "Cruce preliminar con fecha de corte 2020"
                },
                {
                    tag: "Paso 03",
                    title: "3. Informe y archivo",
                    desc: "PDF con código QR y GeoJSON (RFC 7946), con sello de integridad y fecha. Es un apoyo para su debida diligencia, no un certificado.",
                    bullet: "GeoJSON RFC 7946 e informe con código QR"
                }
            ]
        },
        pricing: {
            tag: "100% Autoservicio • Cero Reuniones",
            title: "Planes Transparentes Autoservicio",
            subtitle: "Prueba 1 predio gratis en la terminal. Desbloquea la descarga estandarizada GeoJSON RFC 7946 y PDF al instante con tarjeta, sin llamadas ni contratos.",
            plans: {
                audit: {
                    badge: "Sin caminata",
                    title: "Verificación Satelital",
                    subtitle: "Para predios con coordenadas o cartografía previa.",
                    price: "$10",
                    unit: "USD / predio",
                    ref: "~ 40.000 COP",
                    features: [
                        "Reparación topológica del polígono",
                        "Cruce satelital línea base bosque post-2020",
                        "GeoJSON estandarizado (RFC 7946) + Informe PDF"
                    ],
                    cta: "Verificar Coordenadas"
                },
                walk: {
                    popular: "Autoservicio Inmediato",
                    badge: "1 a 5 Hectáreas",
                    title: "Pase Caminata Digital",
                    subtitle: "Autoservicio en terreno con desbloqueo inmediato.",
                    price: "$25",
                    unit: "USD / lote base",
                    ref: "~ 100.000 COP • Activación inmediata",
                    features: [
                        "Modo bolsillo con telemetría inercial para mitigar manipulación",
                        "Cruce satelital GFW post-2020",
                        "Informe cartográfico A4 con QR",
                        "GeoJSON RFC 7946 con Identificador de Integridad (UID)"
                    ],
                    cta: "Probar Gratis en Terminal"
                },
                corporate: {
                    badge: "Hasta 100 Predios",
                    title: "Bolsa Corporativa",
                    subtitle: "Para asociaciones, cooperativas y exportadores.",
                    price: "$650",
                    unit: "USD / bolsa",
                    ref: "$6,50 USD / predio (~ 2.600.000 COP total)",
                    features: [
                        "100 pases para técnicos propios",
                        "Panel centralizado de lotes asociados",
                        "Exportación masiva en estándar RFC 7946"
                    ],
                    cta: "Comprar Bolsa 100 Predios"
                }
            },
            addons: {
                extraHa: {
                    title: "Hectárea Adicional (Predios Extensos)",
                    desc: "A partir de la 6ta hectárea en palma, ganadería o cacao extenso.",
                    price: "+$3 USD",
                    ref: "~ 12.000 COP / ha"
                },
                deliverables: {
                    title: "Entregables Técnicos Incluidos",
                    desc: "Informe Técnico A4 + GeoJSON RFC 7946 con Identificador Único (UID).",
                    badge: "Incluido"
                }
            }
        },
        faq: {
            tag: "Base de Conocimiento & Respuestas",
            title: "Preguntas Frecuentes (FAQ)",
            subtitle: "Respuestas técnicas directas sobre la normativa EUDR, formatos de exportación y funcionamiento en finca.",
            items: [
                {
                    q: "¿Qué es AxisTrace y cómo apoya el cumplimiento del EUDR?",
                    a: "AxisTrace es una plataforma digital de georreferenciación de primera milla y verificación preliminar de deforestación para productores, cooperativas y exportadores agrícolas. Permite recorrer el perímetro con un smartphone para generar archivos GeoJSON (RFC 7946) e informes técnicos PDF con sello de integridad (UID) requeridos para la debida diligencia del Reglamento (UE) 2023/1115 (EUDR)."
                },
                {
                    q: "¿AxisTrace emite un certificado oficial de cumplimiento EUDR?",
                    a: "No. Conforme al Reglamento (UE) 2023/1115, la responsabilidad legal de la debida diligencia recae sobre el operador europeo importador ante el sistema TRACES NT. AxisTrace aporta la evidencia técnica primaria: polígonos perimetrales validados, cruce satelital preliminar y sellos de integridad SHA-256 para sustentar dicha declaración."
                },
                {
                    q: "¿Qué formato de polígono y coordenadas exige TRACES NT?",
                    a: "La aduana de la Unión Europea y TRACES NT exigen polígonos cerrados bajo el estándar IETF RFC 7946 GeoJSON, en coordenadas WGS84 CRS84 con orden estricto [longitud, latitud] y precisión mínima de 6 decimales. AxisTrace genera y valida automáticamente este formato exacto."
                },
                {
                    q: "¿Los productores deben descargar una app de Play Store o App Store?",
                    a: "No. AxisTrace funciona como una Aplicación Web Progresiva (PWA) directamente en el navegador del teléfono (Chrome, Safari, Firefox). Accede a los sensores GNSS del celular y funciona sin conexión a internet en campo, eliminando descargas obligatorias de tiendas de apps."
                },
                {
                    q: "¿Cómo se verifica la fecha de corte de deforestación del 31 de diciembre de 2020?",
                    a: "El polígono capturado se contrasta contra la cobertura forestal satelital de Global Forest Watch (GFW 30M) y datos Copernicus. Se analiza si hubo eventos de pérdida de bosque posteriores al 31 de diciembre de 2020. Si se detecta deforestación, se señala en el informe; si no, queda validado como conforme a la línea base."
                },
                {
                    q: "¿Cómo funciona la caminata digital bajo dosel espeso de café o cacao y sin señal?",
                    a: "AxisTrace cuenta con arquitectura offline. Durante el recorrido bajo árboles de sombra o dosel tupido, el sistema almacena localmente los vértices satelitales y filtra rebotes espurios mediante telemetría inercial (IMU). Al volver a tener señal celular o Wi-Fi, se sincroniza y se genera el dossier digital descargable."
                },
                {
                    q: "¿Cuáles son los precios y medios de pago disponibles?",
                    a: "Modelo 100% autoservicio sin reuniones ni suscripciones forzosas: Verificación Satelital ($10 USD / predio), Pase Caminata Digital ($25 USD / predio de 1 a 5 ha) y Bolsa Corporativa ($650 USD / 100 predios, $6,50 por predio). Pago automático con tarjeta de crédito/débito, PSE y medios electrónicos locales o internacionales."
                }
            ]
        },
        finalCta: {
            title: "Comienza a Georreferenciar Hoy Mismo",
            subtitle: "100% Autoservicio en campo con tu propio smartphone. Pruébalo en la terminal y desbloquea tus entregables al instante.",
            button: "Abrir Terminal de Campo",
            secondaryButton: "Ver Planes y Precios"
        },
        footer: {
            rights: "Todos los derechos reservados. Diseñado para la Primera Milla Agrícola Global."
        }
    }
};
