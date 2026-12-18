import {
  EnterpriseProject,
  OtherEnterpriseWorkSection,
  PersonalProject,
  PersonalProjectsHeaderData,
  PortfolioImpactConsolidation,
  ProductPillar,
  TalksSectionData,
} from "@/types";

export const siteMetadata = {
  name: "Iván Castillero",
  role: "Product Manager",
  edition: {
    en: "PRODUCT & SYSTEMS PORTFOLIO",
    es: "PORTAFOLIO DE PRODUCTO Y SISTEMAS",
  },
  location: {
    en: "Panama City · Open to Global Remote",
    es: "Ciudad de Panamá · Disponible Remoto Global",
  },
  email: "ivancastillero102@gmail.com",
  github: "https://github.com/IvanCastillero",
  linkedin: "https://www.linkedin.com/in/ivan-castillero",
};

export const navigationLinks = [
  {
    key: "impact",
    index: "01",
    href: "#impact",
    label: { en: "Impact", es: "Impacto" },
  },
  {
    key: "enterprise",
    index: "02",
    href: "#enterprise",
    label: { en: "Enterprise Experience", es: "Experiencia Empresarial" },
  },
  {
    key: "work",
    index: "03",
    href: "#work",
    label: { en: "Personal Projects", es: "Proyectos Personales" },
  },
  {
    key: "about",
    index: "04",
    href: "#about",
    label: { en: "About & Philosophy", es: "Sobre mí y Filosofía" },
  },
];

export const heroContent = {
  badge: {
    en: "Product Manager · Psychology, Data Science & AI",
    es: "Product Manager · Psicología, Ciencia de Datos e IA",
  },
  status: {
    en: "",
    es: "",
  },
  headlinePre: {
    en: "Building products where data, technology and",
    es: "Construyo productos donde se encuentran los datos, la tecnología y",
  },
  headlineSerif: {
    en: "people meet.",
    es: "las personas.",
  },
  subtitle: {
    en: "Welcome to my Product Manager portfolio. I turn **complex operational problems** into digital products people actually use, focusing on __understanding users__, **measuring what matters**, and partnering closely with engineering.",
    es: "Bienvenido a mi portafolio como Product Manager. Convierto **problemas operativos complejos** en productos digitales que la gente realmente usa, enfocándome en __entender a los usuarios__, **medir lo que importa** y construir junto a ingeniería.",
  },
  buttons: {
    exploreWork: {
      en: "Explore Work",
      es: "Explorar Proyectos",
    },
    githubProfile: {
      en: "GitHub Profile",
      es: "Perfil de GitHub",
    },
    copyEmail: {
      en: "Copy Email",
      es: "Copiar Correo",
    },
    emailCopied: {
      en: "Copied to clipboard",
      es: "¡Correo copiado!",
    },
    viewResume: {
      en: "Resume / CV (PDF)",
      es: "Ver CV (PDF)",
    },
  },
  stats: [
    {
      value: "~10 Workshops",
      label: {
        en: "Executive discovery & prioritization sessions",
        es: "Talleres de descubrimiento y priorización directiva",
      },
    },
    {
      value: "~US$75K–$80K/yr",
      label: {
        en: "Consolidated operational savings",
        es: "Ahorro operativo anual consolidado",
      },
    },
    {
      value: "1,200+ hrs/mo",
      label: {
        en: "Engineering & operations capacity freed",
        es: "Capacidad de ingeniería y operación liberada al mes",
      },
    },
  ],
};

export const portfolioImpact2026: PortfolioImpactConsolidation = {
  sectionIndex: "01 / PORTFOLIO IMPACT",
  tag: {
    en: "Quantitative Impact Summary",
    es: "Resumen de Impacto Acumulado",
  },
  title: {
    en: "Measurable Results Across Enterprise Initiatives",
    es: "Resultados Medibles en Soluciones Empresariales",
  },
  subtitle: {
    en: "A concise view of **achieved operational outcomes** across led and co-led initiatives, separated from __projected portfolio scale__.",
    es: "Un resumen claro del **impacto operativo y financiero logrado** en iniciativas lideradas y co-lideradas, separado del __potencial proyectado a escala__.",
  },
  modes: {
    direct: {
      label: {
        en: "Directly Led",
        es: "Liderados Directamente",
      },
      description: {
        en: "Baseline operational savings and capacity released in initiatives led end to end.",
        es: "Ahorro operativo base y capacidad liberada en iniciativas lideradas de principio a fin.",
      },
      metrics: [
        {
          value: "~US$4K–$5K/mo",
          unit: { en: "~US$50K / year base", es: "~US$50K / año base" },
          label: {
            en: "Direct Operational Savings",
            es: "Ahorro Operativo Directo",
          },
          detail: {
            en: "Baseline savings across service report automation and internal support workflows.",
            es: "Ahorro base combinando automatización de informes de servicio y flujos de soporte.",
          },
          highlight: "emerald",
        },
        {
          value: "1,200+ hrs/mo",
          unit: { en: "Reallocated capacity", es: "Capacidad reasignada" },
          label: {
            en: "Engineering & Agent Time Freed",
            es: "Tiempo de Ingeniería y Operación Liberado",
          },
          detail: {
            en: "Over 1,200 hrs/mo of specialized engineers plus ~80 hrs/mo of back-office agents freed.",
            es: "Más de 1.200 hrs/mes de ingenieros y ~80 hrs/mes en back-office liberadas.",
          },
          highlight: "terracotta",
        },
        {
          value: "~10 Workshops",
          unit: { en: "Strategic Alignment", es: "Alineación Estratégica" },
          label: {
            en: "Executive Discovery & Prioritization",
            es: "Descubrimiento y Priorización Directiva",
          },
          detail: {
            en: "Supported initiative discovery and roadmap prioritization across strategic regional accounts.",
            es: "Apoyo en descubrimiento y priorización de hojas de ruta en cuentas estratégicas regionales.",
          },
          highlight: "amber",
        },
      ],
    },
    total: {
      label: {
        en: "Total Consolidated",
        es: "Total Consolidado",
      },
      description: {
        en: "Combined impact across led and co-led deployments.",
        es: "Impacto combinado en iniciativas lideradas y co-lideradas.",
      },
      metrics: [
        {
          value: "~US$6K–$7K/mo",
          unit: { en: "~US$75K–$80K / year", es: "~US$75K–$80K / año" },
          label: {
            en: "Combined Operational Savings",
            es: "Ahorro Operativo Consolidado",
          },
          detail: {
            en: "Directly led automations plus observability dispatch savings.",
            es: "Iniciativas lideradas directamente más ahorro en operaciones de observabilidad.",
          },
          highlight: "emerald",
        },
        {
          value: "~30% Fewer Hrs",
          unit: { en: "+ 1,200+ hrs/mo freed", es: "+ 1.200+ hrs/mes liberadas" },
          label: {
            en: "Operational Capacity Gain",
            es: "Eficiencia en Capacidad Operativa",
          },
          detail: {
            en: "Reduction in manual alert handling alongside engineering time saved.",
            es: "Reducción en gestión manual de alertas sumada al tiempo de ingeniería liberado.",
          },
          highlight: "terracotta",
        },
        {
          value: "Multi-Region",
          unit: {
            en: "LATAM · Caribbean · Europe",
            es: "Centroamérica · Caribe · Europa",
          },
          label: {
            en: "Commercial & Service Footprint",
            es: "Alcance Regional y Nuevos Servicios",
          },
          detail: {
            en: "Solutions operating across Central America, the Caribbean, South America, and Europe.",
            es: "Soluciones operando en Centroamérica y el Caribe, con despliegues en Sudamérica y Europa.",
          },
          highlight: "amber",
        },
      ],
    },
    scale: {
      label: {
        en: "Projected Scale",
        es: "Potencial a Escala",
      },
      description: {
        en: "Combined projected savings as active initiatives scale across enterprise contracts.",
        es: "Ahorro combinado proyectado a medida que las iniciativas activas escalan en más contratos.",
      },
      metrics: [
        {
          value: "Up to ~US$18K/mo",
          unit: { en: "~US$200K+ / year", es: "~US$200K+ / año" },
          label: {
            en: "Projected Annualized Savings",
            es: "Potencial de Ahorro Anualizado",
          },
          detail: {
            en: "Combined portfolio potential across automation, reporting, support, and observability initiatives.",
            es: "Potencial combinado sumando automatización de procesos, soporte y observabilidad.",
          },
          highlight: "amber",
        },
        {
          value: "~50 → 200+",
          unit: { en: "4x Contract Scale", es: "Escalamiento 4x" },
          label: {
            en: "Enterprise Contract Coverage",
            es: "Cobertura de Contratos Empresariales",
          },
          detail: {
            en: "Unified architecture designed to scale 4x across managed-service contracts.",
            es: "Arquitectura unificada diseñada para escalar 4x en contratos regionales.",
          },
          highlight: "emerald",
        },
        {
          value: "New B2B Service",
          unit: { en: "Commercialized AI Offering", es: "Nuevo Servicio Comercializable" },
          label: {
            en: "External Service Enablement",
            es: "Habilitación de Nuevos Servicios",
          },
          detail: {
            en: "Conversational AI automation validated with international clients as a managed service.",
            es: "Automatización con IA conversacional validada en Sudamérica y Europa como servicio comercializable.",
          },
          highlight: "terracotta",
        },
      ],
    },
  },
  keyAccountsSummary: {
    title: {
      en: "Regional Scope & Strategic Contributions",
      es: "Alcance Regional y Aportes Estratégicos",
    },
    items: [
      {
        client: {
          en: "Public Sector · Central America",
          es: "Sector Público · Centroamérica",
        },
        metric: {
          en: "Strategic Account (~US$9M)",
          es: "Cuenta Estratégica (~US$9M)",
        },
        description: {
          en: "Supported **roadmap prioritization** through executive workshops on a strategic account valued around **US$9M**, unlocking a __new modernization initiative__.",
          es: "Apoyé la **priorización de iniciativas** mediante talleres directivos en una cuenta estratégica de alrededor de **US$9M**, facilitando un __nuevo proyecto de modernización__.",
        },
      },
      {
        client: {
          en: "Consumer Goods · Regional Tech Event",
          es: "Consumo Masivo · Evento Regional",
        },
        metric: {
          en: "New Opportunities",
          es: "Nuevas Oportunidades",
        },
        description: {
          en: "Led product discovery and presentation during a regional cloud innovation event, generating __new commercial demand__ and **B2B opportunities**.",
          es: "Lideré la presentación y el descubrimiento en un evento regional de innovación en la nube, generando __nueva demanda comercial__ y **oportunidades B2B**.",
        },
      },
      {
        client: {
          en: "Managed Operations · LATAM & Europe",
          es: "Operaciones · Sudamérica y Europa",
        },
        metric: {
          en: "New Service Line",
          es: "Nueva Línea de Servicio",
        },
        description: {
          en: "Co-led a conversational automation pilot across **South America and Europe**, enabling an internal tool as a __commercializable B2B service__.",
          es: "Co-lideré el piloto conversacional en **Sudamérica y Europa**, habilitando una herramienta interna como __servicio B2B comercializable__.",
        },
      },
    ],
  },
};

export const enterpriseIntro = {
  en: "Product solutions delivered with **engineering and UX/UI teams** across __Central America, the Caribbean, South America, and Europe__, spanning banking, retail, consumer goods, and the public sector.",
  es: "Soluciones de producto desarrolladas junto a **equipos de ingeniería y UX/UI** en __Centroamérica, el Caribe, Sudamérica y Europa__, en industrias como banca, retail, consumo masivo y sector público.",
};

export const enterpriseProjects: EnterpriseProject[] = [
  {
    id: "coe-reports",
    code: "PROJECT 01",
    leadershipType: "direct",
    leadershipBadge: {
      en: "Product Manager · Led End to End",
      es: "Product Manager · Liderado de Principio a Fin",
    },
    statusBadge: {
      en: "Incubation & Handover",
      es: "Incubación y Traspaso",
    },
    category: {
      en: "Data & Process Automation",
      es: "Datos y Automatización",
    },
    title: {
      en: "Client Service Report Automation",
      es: "Automatización de Informes de Servicio",
    },
    role: {
      en: "Product Manager · Discovery, Data Unification & Rollout",
      es: "Product Manager · Descubrimiento, Unificación de Datos y Despliegue",
    },
    problem: {
      en: "Engineers built monthly client reports manually from **scattered data sources**, losing hundreds of technical hours to repetitive formatting.",
      es: "El equipo técnico armaba informes mensuales a mano desde **fuentes dispersas**, perdiendo cientos de horas en tareas repetitivas.",
    },
    action: {
      en: "Unified data into a __single standardized model__ with dev and UX/UI teams, rolling out **~50 initial contracts** architected for **~200+ contracts**.",
      es: "Unifiqué los datos en un __modelo estandarizado__ junto a desarrollo y UX/UI, iniciando con **~50 contratos** preparados para escalar a **~200+ contratos**.",
    },
    resultSummary: {
      en: "**~US$45K/yr** baseline savings (**~80% fewer manual hours**) and up to **1,200 engineering hrs/mo** freed for higher-value work.",
      es: "**~US$45K/año** de ahorro base (**~80% menos horas manuales**) y hasta **1.200 horas/mes** de ingeniería liberadas para tareas de mayor valor.",
    },
    keyMetrics: [
      {
        value: "~US$45K/yr",
        label: {
          en: "Baseline Savings",
          es: "Ahorro Base",
        },
        sublabel: {
          en: "~US$3.5K–$4K/mo (~50 contracts)",
          es: "~US$3.5K–$4K/mes (~50 contratos)",
        },
        tone: "emerald",
      },
      {
        value: "~80% Less",
        label: {
          en: "Manual Effort",
          es: "Esfuerzo Manual",
        },
        sublabel: {
          en: "Unified automated reporting base",
          es: "Base unificada y automatizada",
        },
        tone: "amber",
      },
      {
        value: "~1,200 hrs/mo",
        label: {
          en: "Capacity Freed",
          es: "Capacidad Liberada",
        },
        sublabel: {
          en: "Reallocated to technical work",
          es: "Reasignada a mayor valor",
        },
        tone: "terracotta",
      },
    ],
    dossier: {
      goal: {
        en: "Eliminate manual report compilation bottlenecks and free engineering bandwidth without reducing headcount.",
        es: "Eliminar el cuello de botella en la creación manual de informes y liberar capacidad técnica sin reducción de personal.",
      },
      researchAndDiscovery: {
        en: "Shadowed engineers and service leaders, finding that ~80% of reporting time went into reconciling inconsistent data formats rather than analysis.",
        es: "Acompañé a ingenieros y líderes de servicio, detectando que ~80% del tiempo se perdía conciliando formatos incompatibles en lugar de analizar resultados.",
      },
      decisionsAndTradeoffs: {
        en: [
          "**Standardization over custom templates**: Enforced one unified core schema for the first ~50 contracts so the system could scale 4x without rewrites.",
          "**Human-in-the-loop review**: Automated data ingestion while keeping an executive commentary step for engineers to accelerate adoption.",
        ],
        es: [
          "**Estandarización sobre plantillas a medida**: Prioricé un modelo unificado para los primeros ~50 contratos para habilitar un escalamiento 4x sin rehacer el sistema.",
          "**Revisión experta integrada**: Automaticé la ingesta manteniendo un espacio de validación para el ingeniero, acelerando la adopción en el traspaso.",
        ],
      },
      keyLearnings: {
        en: "Internal automation succeeds when engineers experience it as relief from administrative toil so they can focus on high-impact engineering.",
        es: "La automatización interna funciona cuando el equipo técnico la percibe como alivio de carga administrativa para enfocarse en ingeniería de alto valor.",
      },
    },
    frameworks: [
      "Data Unification",
      "Process Automation",
      "Scrum",
      "UX/UI Collaboration",
    ],
    impactBadges: {
      en: ["~US$45K/yr baseline", "~80% fewer manual hours", "~1,200 hrs/mo freed"],
      es: ["~US$45K/año base", "~80% menos horas manuales", "~1.200 hrs/mes liberadas"],
    },
    highlights: {
      en: [
        "Led **end-to-end product delivery** with development and UX/UI teams to replace manual reporting with a __unified data foundation__.",
        "Architected a phased rollout starting at **~50 contracts** with a clean scaling path toward **~200+ contracts**.",
      ],
      es: [
        "Lideré la **entrega de principio a fin** junto a desarrollo y UX/UI para reemplazar reportes manuales con una __base de datos unificada__.",
        "Estructuré un despliegue gradual desde **~50 contratos** con arquitectura lista para escalar a **~200+ contratos**.",
      ],
    },
  },
  {
    id: "strategy-workshops",
    code: "PROJECT 02",
    leadershipType: "direct",
    leadershipBadge: {
      en: "Strategy Facilitator · Led End to End",
      es: "Facilitador de Estrategia · Principio a Fin",
    },
    statusBadge: {
      en: "Executive Discovery",
      es: "Descubrimiento Directivo",
    },
    category: {
      en: "Strategy & Facilitation",
      es: "Estrategia y Facilitación",
    },
    title: {
      en: "Ideation, Prioritization & Alignment Workshops",
      es: "Talleres de Ideación, Priorización y Alineación",
    },
    role: {
      en: "Strategy Facilitator · ~10 Regional Leadership Sessions",
      es: "Facilitador de Estrategia · ~10 Sesiones Directivas Regionales",
    },
    problem: {
      en: "Leadership teams had **too many competing initiatives** and lacked a shared framework to decide what truly mattered for users.",
      es: "Los comités directivos tenían **demasiadas iniciativas compitiendo** y carecían de una estructura común para priorizar desde el usuario.",
    },
    action: {
      en: "Facilitated **~10 regional workshops** adapting __Working Backwards__ and __Design Thinking__ to banking, retail, consumer goods, and public-sector leadership.",
      es: "Facilité **~10 talleres regionales** adaptando __Working Backwards__ y __Design Thinking__ para equipos directivos de banca, retail, consumo masivo y sector público.",
    },
    resultSummary: {
      en: "Supported **modernization prioritization** on a strategic public-sector account (~US$9M) and helped open __new B2B commercial opportunities__ at a regional tech event.",
      es: "Apoyé la **priorización de un nuevo proyecto** en una cuenta estratégica del sector público (~US$9M) y ayudé a generar __nuevas oportunidades B2B__ en un evento regional.",
    },
    keyMetrics: [
      {
        value: "~10 Sessions",
        label: {
          en: "Executive Workshops",
          es: "Talleres Directivos",
        },
        sublabel: {
          en: "Virtual & in-person across LATAM",
          es: "Virtuales y presenciales en la región",
        },
        tone: "terracotta",
      },
      {
        value: "Key Accounts",
        label: {
          en: "Discovery Support",
          es: "Apoyo en Cuentas Clave",
        },
        sublabel: {
          en: "Including strategic ~US$9M account",
          es: "Incluyendo cuenta estratégica (~US$9M)",
        },
        tone: "amber",
      },
      {
        value: "4 Industries",
        label: {
          en: "Sector Breadth",
          es: "Alcance Sectorial",
        },
        sublabel: {
          en: "Banking, retail, CPG & public sector",
          es: "Banca, retail, consumo y sector público",
        },
        tone: "emerald",
      },
    ],
    dossier: {
      goal: {
        en: "Help executive teams discard low-impact ideas, prioritize high-value initiatives backed by user needs, and align on a clear roadmap.",
        es: "Ayudar a comités directivos a descartar ideas de bajo valor, priorizar iniciativas centradas en el usuario y alinear una hoja de ruta clara.",
      },
      researchAndDiscovery: {
        en: "Ran pre-workshop stakeholder interviews to surface operational constraints and end-user pain points before bringing executives into the room.",
        es: "Realicé entrevistas previas con actores clave para identificar restricciones operativas y dolores del usuario antes de cada sesión.",
      },
      decisionsAndTradeoffs: {
        en: [
          "**Pragmatic adaptation over rigid playbooks**: Stripped away methodology jargon so leadership teams could reach clear discard/prioritize decisions fast.",
          "**Problem-first framing at innovation events**: Anchored sessions on concrete operational bottlenecks rather than abstract technology pitches.",
        ],
        es: [
          "**Adaptación pragmática sobre teoría rígida**: Simplifiqué los marcos metodológicos para lograr acuerdos concretos de descarte y priorización en tiempo acotado.",
          "**Enfoque en dolores reales**: En eventos de innovación centré la conversación en problemas operativos tangibles, detonando seguimiento comercial.",
        ],
      },
      keyLearnings: {
        en: "Structured discovery builds executive trust: helping a leadership team clarify its own roadmap strengthens long-term strategic partnerships.",
        es: "El descubrimiento estructurado construye confianza directiva: ayudar a un cliente a ordenar su hoja de ruta fortalece relaciones estratégicas a largo plazo.",
      },
    },
    frameworks: [
      "Working Backwards",
      "Design Thinking",
      "Prioritization",
      "Miro",
    ],
    impactBadges: {
      en: ["~10 executive workshops", "Strategic account discovery", "4 industries"],
      es: ["~10 talleres directivos", "Descubrimiento en cuentas clave", "4 industrias"],
    },
    highlights: {
      en: [
        "Adapted **Working Backwards** and **Design Thinking** to regional corporate culture so leadership teams walked away with __data-backed roadmaps__.",
        "Contributed to executive alignment on a **strategic public-sector account (~US$9M)** and co-executed discovery at a regional cloud innovation event.",
      ],
      es: [
        "Adapté **Working Backwards** y **Design Thinking** a la cultura regional para que cada comité saliera con __prioridades respaldadas por datos__.",
        "Apoyé la alineación directiva en una **cuenta estratégica del sector público (~US$9M)** y ejecuté sesiones en un evento regional de innovación.",
      ],
    },
  },
  {
    id: "servicebot",
    code: "PROJECT 03",
    leadershipType: "direct",
    leadershipBadge: {
      en: "Product Manager · Led End to End",
      es: "Product Manager · Liderado de Principio a Fin",
    },
    statusBadge: {
      en: "Production & Handover",
      es: "Producción y Traspaso",
    },
    category: {
      en: "Service Desk Automation",
      es: "Automatización de Soporte",
    },
    title: {
      en: "Automated Service Desk & Back-Office Assistant",
      es: "Asistente Automatizado para Service Desk y Back Office",
    },
    role: {
      en: "Product Manager · Scoping, MVP Delivery & Handover",
      es: "Product Manager · Alcance, Entrega de MVP y Traspaso",
    },
    problem: {
      en: "Support agents spent dozens of hours monthly on **repetitive ticket triage and routing**, reducing time for complex incidents.",
      es: "Los agentes de soporte dedicaban decenas de horas al mes a **clasificación y seguimiento rutinario**, restando foco a casos complejos.",
    },
    action: {
      en: "Scoped and led the MVP around the __highest-frequency back-office workflows__, preparing full operational handover to production.",
      es: "Acoté y lideré el MVP en torno a los __flujos de mayor volumen en Back Office__, estructurando el traspaso completo a operación.",
    },
    resultSummary: {
      en: "**~US$5K/yr** (~US$400–$500/mo) in direct Service Desk savings and **~80 hrs/mo** (~960 hrs/yr) of back-office agent capacity freed.",
      es: "**~US$5K/año** (~US$400–$500/mes) en ahorro directo para Service Desk y **~80 hrs/mes** (~960 hrs/año) liberadas en Back Office.",
    },
    keyMetrics: [
      {
        value: "~US$5K/yr",
        label: {
          en: "Direct Savings",
          es: "Ahorro Directo",
        },
        sublabel: {
          en: "~US$400–$500/mo baseline",
          es: "~US$400–$500/mes base",
        },
        tone: "emerald",
      },
      {
        value: "~80 hrs/mo",
        label: {
          en: "Agent Time Freed",
          es: "Tiempo Liberado",
        },
        sublabel: {
          en: "~960 back-office hrs/year",
          es: "~960 hrs/año en Back Office",
        },
        tone: "terracotta",
      },
      {
        value: "Handover",
        label: {
          en: "Operational Transfer",
          es: "Traspaso Operativo",
        },
        sublabel: {
          en: "Production-ready MVP scope",
          es: "MVP transferido a operación",
        },
        tone: "amber",
      },
    ],
    dossier: {
      goal: {
        en: "Automate high-frequency, low-complexity Service Desk interactions to reclaim ~80 hours/month of back-office capacity.",
        es: "Automatizar las gestiones repetitivas más frecuentes del Service Desk para liberar ~80 horas/mes de capacidad en Back Office.",
      },
      researchAndDiscovery: {
        en: "Audited historical ticket logs with support coordinators to isolate request categories where manual handling added zero diagnostic value.",
        es: "Analicé el historial de tickets junto a coordinadores para aislar las categorías donde la intervención manual no agregaba valor diagnóstico.",
      },
      decisionsAndTradeoffs: {
        en: [
          "**Deterministic scope first**: Prioritized structured high-volume flows over open-ended chat to guarantee reliability during handover.",
          "**Context-rich escalation**: Passed pre-collected ticket context straight to human agents on edge cases.",
        ],
        es: [
          "**Alcance determinista primero**: Prioricé flujos estructurados de alto volumen antes de conversación abierta para asegurar estabilidad en el traspaso.",
          "**Escalamiento con contexto**: Las excepciones pasan al agente humano con toda la información previa pre-cargada.",
        ],
      },
      keyLearnings: {
        en: "Compact, well-scoped operational automations deliver immediate relief when built from day one around the team maintaining them.",
        es: "Las automatizaciones bien acotadas generan impacto inmediato cuando se diseñan desde el inicio para el equipo que las operará.",
      },
    },
    frameworks: [
      "Service Desk Automation",
      "Workflow Design",
      "Scrum",
      "Handover",
    ],
    impactBadges: {
      en: ["~US$5K/yr savings", "~80 hrs/mo freed", "Operational handover"],
      es: ["~US$5K/año ahorro", "~80 hrs/mes liberadas", "Traspaso operativo"],
    },
    highlights: {
      en: [
        "Defined a **focused MVP** targeting the top administrative bottlenecks in Service Desk and Back Office operations.",
        "Delivered measurable monthly time savings (**~80 hrs/mo**) with a clean __operational handover__.",
      ],
      es: [
        "Definí un **MVP acotado** dirigido a los principales cuellos de botella administrativos en Service Desk y Back Office.",
        "Entregué un ahorro mensual medible (**~80 hrs/mes**) con un __traspaso operativo__ ordenado.",
      ],
    },
  },
  {
    id: "omnibot",
    code: "PROJECT 04",
    leadershipType: "co-led",
    leadershipBadge: {
      en: "Product Manager · Co-Led & Releases",
      es: "Product Manager · Co-Liderazgo",
    },
    statusBadge: {
      en: "Production & Expansion",
      es: "Producción y Expansión",
    },
    category: {
      en: "Conversational AI & Operations",
      es: "IA Conversacional y Operaciones",
    },
    title: {
      en: "Omnichannel Alert Automation",
      es: "Automatización Omnicanal de Alertas",
    },
    role: {
      en: "Product Manager · Feature Launches & International Pilot",
      es: "Product Manager · Lanzamientos y Piloto Internacional",
    },
    problem: {
      en: "Observability agents spent **~30% of their time** manually notifying resolver groups on every alert, reducing preventive focus.",
      es: "Los agentes de observabilidad dedicaban **~30% de su tiempo** a notificar manualmente a grupos resolutores ante cada alerta.",
    },
    action: {
      en: "Co-led **conversational AI feature releases** across regional NOC operations and supported the __international commercial pilot__ in South America and Europe.",
      es: "Co-lideré lanzamientos de **IA conversacional** en operaciones NOC regionales y apoyé el __piloto comercial internacional__ en Sudamérica y Europa.",
    },
    resultSummary: {
      en: "**~US$28K–$30K/yr** direct savings, **~30% fewer agent hours** (1,000+ min/mo automated at **100% SLA**), and a new B2B service line.",
      es: "**~US$28K–$30K/año** en ahorro directo, **~30% menos horas de agentes** (1.000+ min/mes al **100% SLA**) y un nuevo servicio B2B.",
    },
    keyMetrics: [
      {
        value: "~US$28K–$30K/yr",
        label: {
          en: "Direct NOC Savings",
          es: "Ahorro Directo NOC",
        },
        sublabel: {
          en: "~US$2K–$2.5K/mo in production",
          es: "~US$2K–$2.5K/mes en producción",
        },
        tone: "emerald",
      },
      {
        value: "~30% Fewer Hrs",
        label: {
          en: "Agent Efficiency",
          es: "Eficiencia Operativa",
        },
        sublabel: {
          en: "1,000+ min/mo · 100% SLA",
          es: "1.000+ min/mes · 100% SLA",
        },
        tone: "terracotta",
      },
      {
        value: "LATAM & Europe",
        label: {
          en: "Commercial Expansion",
          es: "Expansión Internacional",
        },
        sublabel: {
          en: "New sellable managed service",
          es: "Nuevo servicio comercializable",
        },
        tone: "amber",
      },
    ],
    dossier: {
      goal: {
        en: "Automate repetitive multi-channel incident dispatch and evolve an internal operations tool into a sellable managed service.",
        es: "Automatizar el despacho omnicanal de incidentes y evolucionar una herramienta interna hasta convertirla en servicio comercializable.",
      },
      researchAndDiscovery: {
        en: "Reviewed observability response times and SLA compliance with NOC operators to replace manual follow-ups with conversational confirmation loops.",
        es: "Analicé tiempos de respuesta y SLAs junto a operadores NOC para sustituir seguimientos manuales por confirmaciones conversacionales.",
      },
      decisionsAndTradeoffs: {
        en: [
          "**Internal proof before commercialization**: Consolidated the ~30% hour reduction at 100% SLA internally before taking the pilot to external clients.",
          "**Proactive reallocation**: Automated critical alerts first so agents could focus freed bandwidth on preventive, non-critical monitoring.",
        ],
        es: [
          "**Solidez interna antes de comercializar**: Consolidamos primero el ahorro de ~30% en horas y 100% de SLA internamente antes del piloto externo.",
          "**Reasignación preventiva**: Al automatizar alertas críticas inmediatas, los agentes pudieron enfocarse en alertas no críticas de forma preventiva.",
        ],
      },
      keyLearnings: {
        en: "Proving measurable operational savings internally is the strongest foundation for packaging a B2B tool for external markets.",
        es: "Demostrar ahorros operativos medibles internamente es la mejor base para llevar un producto B2B al mercado externo.",
      },
    },
    frameworks: [
      "Conversational AI",
      "Observability & SLA",
      "Scrum",
      "Release Planning",
    ],
    impactBadges: {
      en: ["~US$28K–$30K/yr", "~30% fewer hours", "LATAM & Europe"],
      es: ["~US$28K–$30K/año", "~30% menos horas", "Latinoamérica y Europa"],
    },
    highlights: {
      en: [
        "Co-led **platform version launches** automating **1,000+ minutes/month** of manual notifications at __100% SLA compliance__.",
        "Helped expand the platform beyond Central America and the Caribbean into **South America and Europe** as a commercializable service.",
      ],
      es: [
        "Co-lideré **lanzamientos de versiones** que automatizan **1.000+ minutos/mes** de notificaciones manuales al __100% de cumplimiento SLA__.",
        "Apoyé la expansión más allá de Centroamérica y el Caribe hacia **Sudamérica y Europa** como nuevo servicio comercializable.",
      ],
    },
  },
];

export const otherEnterpriseWork: OtherEnterpriseWorkSection = {
  title: {
    en: "Other Enterprise Projects",
    es: "Otros Proyectos Empresariales",
  },
  items: [
    {
      tag: { en: "AI Assessment MVP", es: "MVP con IA" },
      title: {
        en: "AI Candidate Evaluation System",
        es: "Sistema de Evaluación con IA",
      },
      en: "Defined the **MVP**, ran field tests, and structured data collection and processing for an __AI-assisted evaluation system__.",
      es: "Definí el **MVP**, ejecuté pruebas en campo y estructuré el procesamiento de datos de un __sistema de evaluación con IA__.",
    },
    {
      tag: { en: "Innovation Workflow", es: "Flujo de Innovación" },
      title: {
        en: "Enterprise Innovation Facilitation",
        es: "Facilitación de Innovación",
      },
      en: "Helped design the **enterprise innovation workflow** and coached product squads on __prototyping and user testing__.",
      es: "Ayudé a diseñar el **flujo de innovación empresarial** y acompañé células de producto en __prototipado y pruebas__.",
    },
    {
      tag: { en: "Financial Tooling", es: "Herramientas Financieras" },
      title: {
        en: "Cash Flow Reporting Benchmark",
        es: "Benchmarking de Flujo de Caja",
      },
      en: "Benchmarked technical and functional solutions to streamline **automated cash flow reporting**.",
      es: "Realicé el benchmarking técnico y funcional para agilizar la **generación de reportes de flujo de caja**.",
    },
  ],
};

export const talks: TalksSectionData = {
  title: {
    en: "Talks & Webinars",
    es: "Charlas y Webinars",
  },
  intro: {
    en: "I regularly share talks and webinars on **AI and data science** for professionals, universities, and schools across the region.",
    es: "Comparto charlas y webinars sobre **IA y ciencia de datos** para profesionales, universidades y colegios de la región.",
  },
  topics: [
    {
      en: "The future of work in the age of AI",
      es: "El futuro del trabajo en la era de la IA",
    },
    {
      en: "AI: myths and realities",
      es: "IA: mitos y realidades",
    },
    {
      en: "Data science for non-technical people",
      es: "Ciencia de datos para no tecnólogos",
    },
  ],
};

export const personalProjectsHeader: PersonalProjectsHeaderData = {
  tag: {
    en: "03 / PERSONAL PROJECTS",
    es: "03 / PROYECTOS PERSONALES",
  },
  title: {
    en: "Personal software built through Spec-Driven Development.",
    es: "Software propio desarrollado mediante Spec-Driven Development.",
  },
  description: {
    en: "Tools and games built to solve everyday friction through **Spec-Driven Development (SDD)**, turning __clear PM specifications__ into working software with AI agents.",
    es: "Herramientas y videojuegos creados mediante **Spec-Driven Development (SDD)**, convirtiendo __especificaciones claras de PM__ en software funcional con agentes de IA.",
  },
};

export const personalProjects: PersonalProject[] = [
  {
    id: "pocket-football",
    code: {
      en: "BUILD 01 · PERSONAL GAME PROJECT",
      es: "DESARROLLO 01 · VIDEOJUEGO PERSONAL",
    },
    title: "Pocket Football",
    tagline: {
      en: "A **personal-use** retro 5v5 arcade football game created to practice __AI-assisted Spec-Driven Development__ and fulfill my dream of building video games.",
      es: "Un videojuego arcade retro 5v5 de **uso personal**, creado para practicar __desarrollo con IA bajo SDD__ y cumplir mi sueño de crear videojuegos.",
    },
    problemHypothesis: {
      en: "Tested whether disciplined **versioned specs** (`v0.4` to `Godot 4.7`) and automated acceptance tests could guide AI agents through a real-time **60 Hz deterministic game engine**.",
      es: "Puse a prueba si **especificaciones versionadas** (`v0.4` hasta `Godot 4.7`) y pruebas automatizadas permiten dirigir agentes de IA en un **motor determinista a 60 Hz**.",
    },
    actionAndArchitecture: {
      en: "Validated rules, collisions, and Gamepad controls in a zero-dependency **HTML5 Canvas** prototype before evolving into **Godot 4.7** with AI playbooks and procedural chiptune audio.",
      es: "Validé física, colisiones y mandos en un prototipo **HTML5 Canvas** sin dependencias antes de evolucionarlo a **Godot 4.7** con jugadas de IA y audio chiptune procedural.",
    },
    resultAndValidation: {
      en: "Playable personal arcade game verified by automated acceptance suites (`T01–T45` web and `G01–G18` Godot) plus a live physics tuning lab.",
      es: "Videojuego jugable de uso personal verificado con suites de aceptación (`T01–T45` web y `G01–G18` Godot) y laboratorio de parámetros en vivo.",
    },
    tradeoffNote: {
      en: "Key Decision: Validated gameplay feel in a lightweight HTML5 Canvas prototype before moving to Godot 4.7.",
      es: "Decisión de diseño: Validé primero la jugabilidad en HTML5 Canvas antes de pasar a Godot 4.7.",
    },
    keyLearning: {
      en: "Building a game is the ultimate stress test for SDD: clear state machines and verifiable criteria turn a personal dream into playable software.",
      es: "Crear un videojuego es la mejor prueba para SDD: máquinas de estados claras y criterios verificables convierten un sueño personal en software jugable.",
    },
    stack: [
      "Spec-Driven Development",
      "Godot 4.7",
      "HTML5 Canvas",
      "JavaScript (60 Hz)",
      "Gamepad API",
      "Automated Tests",
    ],
    liveUrl: "",
    githubUrl: "",
    featuredMetric: {
      en: "Personal Use · AI + SDD",
      es: "Uso Personal · IA + SDD",
    },
    statusNote: {
      en: "Personal Use Only · Non-Commercial Build",
      es: "Solo Uso Personal · Proyecto No Comercial",
    },
    images: [],
  },
  {
    id: "donny",
    code: {
      en: "BUILD 02 · DESKTOP APP",
      es: "DESARROLLO 02 · APP DE ESCRITORIO",
    },
    title: "Donny: Study Companion",
    tagline: {
      en: "A gamified **macOS study companion** combining Pomodoro focus, pixel-art rewards, and __local-first Obsidian notes__.",
      es: "Un compañero de estudio gamificado para **macOS** que combina Pomodoro, recompensas pixel-art y __notas locales en Obsidian__.",
    },
    problemHypothesis: {
      en: "Studying drops off after a few days when progress feels invisible. Pairing **game loops** with local Markdown notes makes daily consistency easier.",
      es: "La constancia al estudiar cae cuando el progreso no se ve. Combinar **mecánicas de juego** con notas locales en Markdown facilita volver cada día.",
    },
    actionAndArchitecture: {
      en: "Authored modular PM specs and built a lightweight native desktop app in **Tauri v2, Rust, and React 19** with Web Audio chiptune synthesis.",
      es: "Escribí especificaciones modulares como PM y construí una app nativa ligera en **Tauri v2, Rust y React 19** con síntesis de audio chiptune.",
    },
    resultAndValidation: {
      en: "Native macOS app with 100% local Markdown ownership, zero cloud lock-in, and full SDD acceptance coverage.",
      es: "App nativa para macOS con propiedad local total en Markdown, cero dependencia de nube y cobertura SDD.",
    },
    tradeoffNote: {
      en: "Key Decision: Chose local Obsidian Markdown files over a cloud database for total privacy and zero server cost.",
      es: "Decisión de diseño: Prioricé archivos Markdown locales sobre una base en la nube para privacidad total y costo cero.",
    },
    keyLearning: {
      en: "Writing clear acceptance criteria before generating code significantly reduced rework with AI coding agents.",
      es: "Definir criterios de aceptación claros antes de programar redujo drásticamente las iteraciones con agentes de IA.",
    },
    stack: [
      "Tauri v2",
      "Rust",
      "React 19",
      "TypeScript",
      "Web Audio API",
      "Obsidian",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/IvanCastillero/donny-study-companion",
    featuredMetric: {
      en: "Spec-Driven · Local-First",
      es: "Spec-Driven · Local-First",
    },
    images: [],
  },
  {
    id: "bill-splitter",
    code: {
      en: "BUILD 03 · MULTIMODAL AI",
      es: "DESARROLLO 03 · IA MULTIMODAL",
    },
    title: "Bill Splitter CLI",
    tagline: {
      en: "Multimodal AI receipt splitter with __zero-penny rounding leaks__ and **proportional tax and tip distribution**.",
      es: "Divisor de cuentas con IA multimodal, __cuadre exacto al centavo__ y **distribución proporcional de impuestos y propinas**.",
    },
    problemHypothesis: {
      en: "Group bill splitting is tedious and error-prone. Combining **multimodal vision** with deterministic math eliminates manual entry and penny discrepancies.",
      es: "Dividir cuentas grupales suele ser lento y propenso a errores de redondeo. Combinar **visión multimodal** con matemática exacta resuelve ambas fricciones.",
    },
    actionAndArchitecture: {
      en: "Built a CLI and QR mobile tool using **Google Gemini API** and **Pydantic** for receipt extraction, plus the **Hare-Niemeyer algorithm** for exact apportionment.",
      es: "Desarrollé una herramienta CLI y web móvil QR con **Google Gemini API** y **Pydantic** para leer facturas, y el **algoritmo Hare-Niemeyer** para prorrateo exacto.",
    },
    resultAndValidation: {
      en: "100% mathematical reconciliation verified via automated Pytest suites against printed receipt totals.",
      es: "100% de exactitud contable verificada con pruebas automatizadas en Pytest frente al total real.",
    },
    tradeoffNote: {
      en: "Key Decision: Used probabilistic AI only for receipt OCR while keeping all financial math 100% deterministic in Python.",
      es: "Decisión de diseño: Usé IA solo para leer el recibo y mantuve el cálculo financiero 100% determinista en código.",
    },
    keyLearning: {
      en: "AI tools earn user trust when probabilistic model outputs are constrained by strict schemas and deterministic logic.",
      es: "Los productos con IA ganan confianza cuando acotas la salida del modelo con esquemas estrictos y lógica determinista.",
    },
    stack: [
      "Python 3.10+",
      "Google Gemini API",
      "Pydantic",
      "Hare-Niemeyer",
      "Typer",
      "Pytest",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/IvanCastillero/bill-splitter",
    featuredMetric: {
      en: "Zero-Penny Leak Guaranteed",
      es: "Cuadre Exacto al Centavo",
    },
    images: [],
  },
  {
    id: "compound-engine",
    code: {
      en: "BUILD 04 · FINTECH SYSTEM",
      es: "DESARROLLO 04 · SISTEMA FINANCIERO",
    },
    title: "Personal Wealth & Compounding Engine",
    tagline: {
      en: "Local-first financial modeling connecting **daily expense telemetry** with __deterministic compound wealth milestones__.",
      es: "Sistema financiero local-first que conecta **telemetría diaria de gastos** con __metas de interés compuesto determinista__.",
    },
    problemHypothesis: {
      en: "Personal finance fragments across passive trackers and static spreadsheets, hiding how daily spending impacts **multi-year compounding**.",
      es: "Las finanzas personales se fragmentan entre apps pasivas y hojas estáticas, ocultando el impacto del gasto diario en el **interés compuesto a largo plazo**.",
    },
    actionAndArchitecture: {
      en: "Architecting a **local-first mobile system** under SDD combining expense telemetry, milestone modeling, and strict data sovereignty.",
      es: "Diseño de un **sistema móvil local-first** bajo SDD que combina telemetría de egresos, metas patrimoniales y soberanía de datos.",
    },
    resultAndValidation: {
      en: "Core domain specification, deterministic financial formulas, and local-first architecture in active iteration.",
      es: "Especificación funcional, fórmulas deterministas y arquitectura local-first actualmente en desarrollo.",
    },
    tradeoffNote: {
      en: "Key Decision: Prioritized offline privacy and accuracy over fragile third-party bank scraping integrations.",
      es: "Decisión de diseño: Prioricé privacidad local y precisión sobre integraciones bancarias externas frágiles.",
    },
    keyLearning: {
      en: "Connecting daily spending habits directly to long-term compounding projections changes everyday financial decisions.",
      es: "Conectar el gasto diario con proyecciones de interés compuesto cambia la forma de tomar decisiones financieras.",
    },
    stack: [
      "Mobile Architecture",
      "Local-First",
      "Financial Modeling",
      "Spec-Driven Development",
    ],
    liveUrl: "",
    githubUrl: "",
    featuredMetric: {
      en: "In Active Development",
      es: "En Desarrollo Activo",
    },
    images: [],
  },
  {
    id: "media-telemetry",
    code: {
      en: "BUILD 05 · DATA ANALYTICS",
      es: "DESARROLLO 05 · ANALÍTICA DE DATOS",
    },
    title: "Media Intelligence & Content Telemetry",
    tagline: {
      en: "Unified cross-format tracking engine and **statistical analytics** for personal __cinema, TV, and anime consumption__.",
      es: "Motor unificado de registro y **analítica estadística** para el consumo personal de __cine, series y anime__.",
    },
    problemHypothesis: {
      en: "Watch history is dispersed across siloed streaming platforms and single-medium trackers, losing **long-term behavioral insights**.",
      es: "El historial de visualización se dispersa entre plataformas y trackers aislados, perdiendo **datos históricos y patrones de hábito**.",
    },
    actionAndArchitecture: {
      en: "Building a **normalized metadata schema** and API aggregation pipeline consolidating movies, series, and anime under SDD.",
      es: "Construcción de un **esquema normalizado de metadatos** y agregación de APIs para consolidar cine, series y anime bajo SDD.",
    },
    resultAndValidation: {
      en: "Cross-format data schema and lifecycle state machine defined; analytics views in active iteration.",
      es: "Esquema unificado y máquina de estados definidos; vistas analíticas en desarrollo activo.",
    },
    tradeoffNote: {
      en: "Key Decision: Built a normalized cross-medium schema rather than forcing episodic shows into movie-centric tables.",
      es: "Decisión de diseño: Creé un esquema normalizado multi-formato en lugar de forzar series en tablas pensadas solo para cine.",
    },
    keyLearning: {
      en: "Clean data schemas defined during specification make downstream analytics far simpler to build and maintain.",
      es: "Definir esquemas de datos limpios desde la especificación simplifica enormemente la analítica posterior.",
    },
    stack: [
      "Normalized Schemas",
      "API Aggregation",
      "Statistical Analytics",
      "Spec-Driven Development",
    ],
    liveUrl: "",
    githubUrl: "",
    featuredMetric: {
      en: "In Active Development",
      es: "En Desarrollo Activo",
    },
    images: [],
  },
];

export const aboutContent = {
  sectionIndex: "04 / ABOUT & PRODUCT PERSPECTIVE",
  sectionTag: {
    en: "Product Perspective",
    es: "Perspectiva de Producto",
  },
  title: {
    en: "I work between the data, the people who use the product, and the team that builds it.",
    es: "Trabajo entre los datos, las personas que usan el producto y el equipo que lo construye.",
  },
  leadQuote: {
    en: "Good products rarely happen by luck. They come from understanding the problem deeply before writing a single line of code.",
    es: "Los buenos productos no salen por suerte. Nacen de entender muy bien el problema antes de escribir una sola línea de código.",
  },
  paragraphs: {
    en: [
      "My background is in **Psychology**, complemented by specialized training in **data science, machine learning, and design thinking**. That mix defines how I work: I start by __understanding people__, then use data and technology to build for them.",
      "Day to day, I partner closely with **engineers, designers, and business leaders**. I enjoy acting as the bridge between them, turning ambiguous operational workflows into __simple, durable software__.",
    ],
    es: [
      "Mi formación base es en **Psicología**, complementada con especialización en **ciencia de datos, machine learning y design thinking**. Esa mezcla define cómo trabajo: primero __entiendo a las personas__ y después uso datos y tecnología para construir para ellas.",
      "En mi día a día trabajo de cerca con **ingenieros, diseñadores y líderes de negocio**, actuando como puente para transformar flujos complejos en __software simple y duradero__.",
    ],
  },
};

export const productPillars: ProductPillar[] = [
  {
    number: "01",
    tag: {
      en: "How I build",
      es: "Cómo construyo",
    },
    title: {
      en: "Systems over features",
      es: "Sistemas primero",
    },
    description: {
      en: "A single feature patches a symptom. A **well-designed system** keeps compounding value as teams and contracts scale.",
      es: "Una función suelta pone un parche. Un **sistema bien diseñado** sigue sumando valor conforme escalan equipos y contratos.",
    },
    tradeoffPrinciple: {
      en: "Unify core workflows so solutions scale cleanly.",
      es: "Unificar la base del flujo para escalar sin fricción.",
    },
  },
  {
    number: "02",
    tag: {
      en: "How I decide",
      es: "Cómo decido",
    },
    title: {
      en: "Evidence-led decisions",
      es: "Decisiones con evidencia",
    },
    description: {
      en: "**Data** gives me hypotheses; __user conversations__ tell me what is actually happening in the field.",
      es: "Los **datos** me dan hipótesis; __hablar con usuarios__ me muestra lo que de verdad ocurre en operación.",
    },
    tradeoffPrinciple: {
      en: "Pair user empathy with measurable operational metrics.",
      es: "Unir empatía con métricas operativas medibles.",
    },
  },
  {
    number: "03",
    tag: {
      en: "How I collaborate",
      es: "Cómo trabajo en equipo",
    },
    title: {
      en: "Clarity for engineering",
      es: "Claridad para el equipo",
    },
    description: {
      en: "Clear **specifications**, precise __acceptance criteria__, and fast feedback let engineering teams ship with confidence.",
      es: "**Especificaciones claras**, __criterios de aceptación__ precisos y retroalimentación rápida permiten construir con confianza.",
    },
    tradeoffPrinciple: {
      en: "Clear scope, explicit trade-offs, and clean handovers.",
      es: "Alcance claro, decisiones explícitas y traspasos ordenados.",
    },
  },
];

export const credentialsContent = {
  educationLabel: {
    en: "Education",
    es: "Formación Académica",
  },
  education: [
    {
      degree: {
        en: "Postgraduate, Data Science & Data Systems Management",
        es: "Posgrado en Ciencia de Datos y Gestión de Sistemas de Datos",
      },
      institution: "The University of Texas at Austin",
      period: "2023",
    },
    {
      degree: {
        en: "B.A. in Psychology",
        es: "Licenciatura en Psicología",
      },
      institution: "Universidad Católica Santa María La Antigua (USMA)",
      period: "2019 – 2023",
    },
  ],
  certificationsLabel: {
    en: "Selected Certifications",
    es: "Certificaciones Destacadas",
  },
  certifications: [
    {
      en: "People Analytics Manager Specialization (In Progress) · IMB",
      es: "Especialización en People Analytics Manager (En curso) · IMB",
    },
    {
      en: "AI Capabilities & Effective Human-Agent Teams · Claude Academy (Anthropic)",
      es: "Capacidades de IA y Equipos Humano-Agente · Claude Academy (Anthropic)",
    },
    {
      en: "Innovation & Transformation: Working Backwards · AWS",
      es: "Innovación y Transformación: Working Backwards · AWS",
    },
    {
      en: "Data Science & Machine Learning · MIT IDSS",
      es: "Ciencia de Datos y Machine Learning · MIT IDSS",
    },
    {
      en: "Design Thinking · Stanford University",
      es: "Design Thinking · Universidad de Stanford",
    },
    {
      en: "Mathematics for ML & Data Science · DeepLearning.AI · Google Data Analytics",
      es: "Matemáticas para ML y Ciencia de Datos · DeepLearning.AI · Google Data Analytics",
    },
  ],
};
