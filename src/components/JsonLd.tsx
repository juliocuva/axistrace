import React from 'react';

export default function JsonLd() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://axistrace.app/#organization',
    name: 'AxisTrace',
    url: 'https://axistrace.app',
    logo: 'https://axistrace.app/logo-axistrace-03.svg',
    image: 'https://axistrace.app/logo.png',
    description:
      'Infraestructura digital de georreferenciación de primera milla en apoyo a la debida diligencia ambiental bajo el Reglamento (UE) 2023/1115 (EUDR).',
    email: 'contacto@axistrace.app',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'CO',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        email: 'contacto@axistrace.app',
        contactType: 'customer service',
        availableLanguage: ['es', 'en'],
        areaServed: ['CO', 'PE', 'EC', 'BR', 'MX', 'GT', 'HN', 'EU', 'Global'],
      },
    ],
  };

  const softwareApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://axistrace.app/#software',
    name: 'AxisTrace',
    alternateName: 'AxisTrace Field Terminal',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any Web Browser, iOS, Android (Mobile GNSS)',
    url: 'https://axistrace.app/terminal',
    softwareVersion: '1.0.0',
    description:
      'Herramienta web PWA de georreferenciación de primera milla y verificación preliminar de deforestación post-2020 para exportadores bajo el Reglamento EUDR (UE) 2023/1115.',
    featureList: [
      'Captura de polígonos perimetrales sin conexión a internet',
      'Exportación en estándar IETF RFC 7946 GeoJSON para TRACES NT',
      'Cruce satelital con línea base de bosque Global Forest Watch (GFW 30M)',
      'Sello criptográfico de integridad SHA-256 (UID)',
      'Informe cartográfico en PDF con código QR verificable',
    ],
    offers: [
      {
        '@type': 'Offer',
        name: 'Verificación Satelital de Coordenadas (Satellite Polygon Check)',
        price: '10.00',
        priceCurrency: 'USD',
        description: 'Reparación topológica del polígono y cruce satelital post-2020 con entregable RFC 7946 + PDF.',
        url: 'https://axistrace.app/#planes',
      },
      {
        '@type': 'Offer',
        name: 'Pase Caminata Digital (Digital Walk Pass 1-5 ha)',
        price: '25.00',
        priceCurrency: 'USD',
        description: 'Autoservicio en terreno con smartphone, telemetría inercial, cruce satelital y sello UID.',
        url: 'https://axistrace.app/#planes',
      },
      {
        '@type': 'Offer',
        name: 'Bolsa Corporativa (Corporate Bulk Pack 100 Lots)',
        price: '650.00',
        priceCurrency: 'USD',
        description: '100 pases para cooperativas, asociaciones y exportadores con panel centralizado.',
        url: 'https://axistrace.app/#planes',
      },
    ],
  };

  const faqPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://axistrace.app/#faq',
    mainEntity: [
      {
        '@type': 'Question',
        name: '¿Qué es AxisTrace y cómo apoya el cumplimiento del EUDR?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'AxisTrace es una plataforma digital de georreferenciación de primera milla y verificación preliminar de deforestación para productores, cooperativas y exportadores agrícolas. Permite recorrer el perímetro con un smartphone para generar archivos GeoJSON (RFC 7946) e informes técnicos PDF con sello de integridad (UID) requeridos para la debida diligencia del Reglamento (UE) 2023/1115 (EUDR).',
        },
      },
      {
        '@type': 'Question',
        name: '¿AxisTrace emite un certificado oficial de cumplimiento EUDR?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. Conforme al Reglamento (UE) 2023/1115, la responsabilidad legal de la debida diligencia recae sobre el operador europeo importador ante el sistema TRACES NT. AxisTrace aporta la evidencia técnica primaria: polígonos perimetrales validados, cruce satelital preliminar y sellos de integridad SHA-256 para sustentar dicha declaración.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Qué formato de polígono y coordenadas exige TRACES NT?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'La aduana de la Unión Europea y TRACES NT exigen polígonos cerrados bajo el estándar IETF RFC 7946 GeoJSON, en coordenadas WGS84 CRS84 con orden estricto [longitud, latitud] y precisión mínima de 6 decimales. AxisTrace genera y valida automáticamente este formato exacto.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Los productores deben descargar una app de Play Store o App Store?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. AxisTrace funciona como una Aplicación Web Progresiva (PWA) directamente en el navegador del teléfono (Chrome, Safari, Firefox). Accede a los sensores GNSS del celular y funciona sin conexión a internet en campo, eliminando descargas obligatorias de tiendas de apps.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Cómo se verifica la fecha de corte de deforestación del 31 de diciembre de 2020?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'El polígono capturado se contrasta contra la cobertura forestal satelital de Global Forest Watch (GFW 30M) y datos Copernicus. Se analiza si hubo eventos de pérdida de bosque posteriores al 31 de diciembre de 2020. Si se detecta deforestación, se señala en el informe; si no, queda validado como conforme a la línea base.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Cómo funciona la caminata digital bajo dosel espeso de café o cacao y sin señal?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'AxisTrace cuenta con arquitectura offline. Durante el recorrido bajo árboles de sombra o dosel tupido, el sistema almacena localmente los vértices satelitales y filtra rebotes espurios mediante telemetría inercial (IMU). Al volver a tener señal celular o Wi-Fi, se sincroniza y se genera el dossier digital descargable.',
        },
      },
      {
        '@type': 'Question',
        name: '¿Cuáles son los precios y medios de pago disponibles?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Modelo 100% autoservicio sin reuniones ni suscripciones forzosas: Verificación Satelital ($10 USD / predio), Pase Caminata Digital ($25 USD / predio de 1 a 5 ha) y Bolsa Corporativa ($650 USD / 100 predios, $6,50 por predio). Pago automático con tarjeta de crédito/débito, PSE y medios electrónicos locales o internacionales.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do agricultural exporters and EU importers use AxisTrace for EUDR lot geolocation?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Exporters and European importers use AxisTrace to collect verified, lot-level IETF RFC 7946 GeoJSON polygons directly from origin (such as specific coffee or cocoa lots within a farm), screen them against Global Forest Watch post-2020 deforestation baselines, and receive a SHA-256 integrity seal (UID) to accelerate their TRACES NT Due Diligence Statement without customs delays.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does AxisTrace replace official operator due diligence under EU Regulation 2023/1115?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. AxisTrace accelerates first-mile geolocation and eliminates coordinate uncertainty at origin, but legal responsibility for the Due Diligence Statement (DDS) in TRACES NT remains with the EU operator or importer.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
    </>
  );
}
