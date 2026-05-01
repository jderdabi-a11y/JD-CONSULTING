import { useState, useEffect } from "react";

const WA = "https://wa.me/212600000000?text=Hola%20Jalal%2C%20me%20interesa%20conocer%20sus%20servicios";
const EMAIL = "jalal@jdeveloppement.ma";

const data = {
  es: {
    nav: ["Servicios", "Método", "Trayectoria", "Tarifas", "Contacto"],
    hero: {
      over: "CONSULTOR ESTRATÉGICO & ASISTENTE VIRTUAL SENIOR",
      h1a: "No soy un asistente",
      h1b: "virtual más.",
      h1c: "Soy tu Director de Operaciones externo.",
      sub: "ISO 9001 · Planificación estratégica · Business Plans · Formación · Transformación digital · Gestión de calidad · 15+ años de experiencia real en empresas reales.",
      cta1: "Agendar llamada gratuita",
      cta2: "Ver qué puedo hacer por ti",
      proof: "Disponible para empresas en España, Francia, Marruecos y Latinoamérica",
    },
    problem: {
      tag: "EL PROBLEMA",
      title: "¿Te suena familiar?",
      items: [
        { icon: "😰", text: "Necesitas certificar tu empresa en ISO 9001 pero no sabes por dónde empezar ni puedes contratar un consultor a 800€/día." },
        { icon: "📉", text: "Tu business plan no convence a los bancos ni a los inversores porque le falta estructura y datos de mercado sólidos." },
        { icon: "🔥", text: "Gestionas todo: calidad, formación, administración, proyectos... y no das abasto. Necesitas a alguien que piense, no solo que ejecute." },
        { icon: "🌍", text: "Quieres implantar tu negocio en Marruecos o externalizar servicios pero no conoces el terreno, los incentivos ni los procesos." },
      ],
      bottom: "Si te identificas con alguno de estos, sigue leyendo. Tengo la solución.",
    },
    services: {
      tag: "QUÉ HAGO",
      title: "Un socio estratégico, no un ejecutor de tareas",
      cats: [
        {
          icon: "🏆",
          name: "CALIDAD & CERTIFICACIÓN",
          color: "#0a6e5c",
          items: [
            { t: "ISO 9001:2015", d: "Diseño e implantación completa del Sistema de Gestión de Calidad. Manual de calidad, procedimientos, registros, auditorías internas y preparación para certificación." },
            { t: "ISO 21001", d: "Sistema de Gestión para Organizaciones Educativas. Diseño del SGC específico para centros de formación, escuelas y universidades." },
            { t: "HACCP", d: "Análisis de peligros y puntos críticos de control para restauración colectiva, comedores y servicios alimentarios." },
            { t: "Auditorías internas", d: "Planificación y ejecución de auditorías internas de calidad. Informes de no conformidad y planes de acción correctiva." },
          ],
        },
        {
          icon: "📊",
          name: "ESTRATEGIA & BUSINESS PLAN",
          color: "#1a1a2e",
          items: [
            { t: "Business Plans bancables", d: "Estudios de viabilidad completos con análisis de mercado, plan financiero, proyecciones a 3-5 años y cuadros de KPI. Listos para bancos, CRI e inversores." },
            { t: "Planificación estratégica", d: "Planes estratégicos 3-5 años con modelo ADKAR de gestión del cambio, cuadros de mando BSC y roadmaps de implementación." },
            { t: "Estudios de mercado", d: "Análisis competitivo, benchmarking sectorial, identificación de nichos y posicionamiento estratégico." },
            { t: "Incentivos & subvenciones", d: "Identificación de todas las fuentes de financiación disponibles (Intelaka, Forsa, Carta de Inversión, Offshoring) y preparación de expedientes." },
          ],
        },
        {
          icon: "🎓",
          name: "FORMACIÓN PROFESIONAL",
          color: "#8b5e3c",
          items: [
            { t: "Formación en gestión de calidad", d: "Workshops y programas de formación para equipos en ISO 9001, gestión por procesos, herramientas de calidad (5S, PDCA, Ishikawa, Pareto)." },
            { t: "Formación en atención al cliente", d: "Programas completos de formación en CRM, técnicas de venta, gestión de reclamaciones y calidad de servicio." },
            { t: "Transformación digital", d: "Talleres de digitalización para PYMEs: herramientas de gestión, CRM, automatización de procesos y presencia digital." },
            { t: "Innovación pedagógica e IA", d: "Workshops de integración de IA en educación, diseño de proyectos interdisciplinarios y metodologías activas." },
          ],
        },
        {
          icon: "⚙️",
          name: "GESTIÓN OPERATIVA & DIGITAL",
          color: "#555",
          items: [
            { t: "Gestión administrativa externalizada", d: "Contabilidad básica, facturación, RRHH, gestión documental y cumplimiento normativo para PYMEs que no necesitan un director administrativo a tiempo completo." },
            { t: "Dashboards y cuadros de mando", d: "Diseño e implementación de sistemas de seguimiento con Excel avanzado, Google Sheets y herramientas web personalizadas." },
            { t: "Gestión de copropiedades", d: "Administración completa de residencias según la Ley marroquí 18-00: asambleas, presupuestos, cobros, mantenimiento." },
            { t: "Desarrollo web & aplicaciones", d: "Landing pages, aplicaciones de gestión interna, plataformas de seguimiento y herramientas digitales a medida con React." },
          ],
        },
      ],
    },
    method: {
      tag: "MI MÉTODO",
      title: "Cómo trabajo contigo",
      steps: [
        { n: "01", t: "Diagnóstico gratuito", d: "30 minutos de videollamada donde analizo tu situación, identifico prioridades y te digo con honestidad si puedo ayudarte.", icon: "🔍" },
        { n: "02", t: "Propuesta a medida", d: "En 48h recibes una propuesta detallada con alcance, entregables, plazos y precio fijo. Sin sorpresas.", icon: "📋" },
        { n: "03", t: "Ejecución y entrega", d: "Trabajo de forma autónoma con reporting semanal. Tú no pierdes tiempo gestionándome; yo gestiono el proyecto por ti.", icon: "🚀" },
        { n: "04", t: "Seguimiento y mejora", d: "Cada entregable incluye un plan de seguimiento. No desaparezco después de entregar; me aseguro de que funcione.", icon: "🔄" },
      ],
    },
    track: {
      tag: "TRAYECTORIA",
      title: "15+ años haciendo esto de verdad",
      timeline: [
        { y: "2007–2016", r: "Responsable de Ventas & Jefe de Equipo", c: "ATENTO (BPO Global)", d: "10 años gestionando cuentas estratégicas de Telefónica y Movistar. Liderazgo de equipos de 20-50 personas. KPIs de productividad, calidad y ventas. Formación de agentes y supervisores." },
        { y: "2016–Presente", r: "Director General", c: "Grupo AYA SARL · IT Contrôle SARL", d: "Gestión estratégica de múltiples entidades: centro educativo, colonia vacacional, empresa de construcción. Certificación ISO 9001/21001, HACCP, planificación estratégica 2025-2028." },
        { y: "Continuo", r: "Consultor & Formador", c: "Independiente", d: "Business plans, auditorías de calidad, formación profesional, transformación digital, gestión de copropiedades, desarrollo de aplicaciones web de gestión." },
      ],
      langs: [
        { flag: "🇪🇸", name: "Español", level: "Nativo" },
        { flag: "🇫🇷", name: "Francés", level: "Nativo" },
        { flag: "🇲🇦", name: "Árabe", level: "Nativo" },
      ],
    },
    pricing: {
      tag: "TARIFAS",
      title: "Inversión clara, resultados medibles",
      sub: "Todos los precios son por proyecto o por paquete mensual. Sin costes ocultos.",
      plans: [
        {
          name: "Misión Puntual",
          price: "Desde 500€",
          desc: "Un proyecto concreto con entregable definido",
          items: [
            "Business plan completo",
            "Manual de calidad ISO",
            "Estudio de viabilidad",
            "Plan estratégico",
            "Programa de formación",
          ],
          note: "Precio fijo por proyecto",
        },
        {
          name: "Acompañamiento Mensual",
          price: "Desde 800€/mes",
          desc: "Tu director de operaciones externo",
          items: [
            "20h/semana dedicadas",
            "Gestión de calidad continua",
            "Administración externalizada",
            "Reporting semanal + KPIs",
            "Disponibilidad WhatsApp/email",
          ],
          note: "Sin compromiso mínimo",
          featured: true,
        },
        {
          name: "Implantación Marruecos",
          price: "A medida",
          desc: "Te acompaño de la A a la Z",
          items: [
            "Estudio de mercado local",
            "Creación de empresa",
            "Expedientes subvenciones",
            "Reclutamiento de equipo",
            "Setup operacional completo",
          ],
          note: "Éxito compartido posible",
        },
      ],
    },
    cta: {
      title: "¿Hablamos?",
      sub: "30 minutos de diagnóstico gratuito. Sin compromiso. Si no puedo ayudarte, te lo digo.",
      btn: "Agendar por WhatsApp",
      or: "o escríbeme a",
    },
    footer: "© 2026 Jalal DERDABI — Grupo AYA SARL — Tetuán, Marruecos",
    sw: "FR",
  },
  fr: {
    nav: ["Services", "Méthode", "Parcours", "Tarifs", "Contact"],
    hero: {
      over: "CONSULTANT STRATÉGIQUE & ASSISTANT VIRTUEL SENIOR",
      h1a: "Je ne suis pas un assistant",
      h1b: "virtuel ordinaire.",
      h1c: "Je suis votre Directeur des Opérations externe.",
      sub: "ISO 9001 · Planification stratégique · Business Plans · Formation · Transformation digitale · Management de la qualité · 15+ ans d'expérience réelle.",
      cta1: "Planifier un appel gratuit",
      cta2: "Découvrir mes services",
      proof: "Disponible pour les entreprises en France, Espagne, Maroc et Afrique francophone",
    },
    problem: {
      tag: "LE PROBLÈME",
      title: "Ça vous parle ?",
      items: [
        { icon: "😰", text: "Vous devez certifier votre entreprise ISO 9001 mais ne savez pas par où commencer et un consultant à 800€/jour est hors budget." },
        { icon: "📉", text: "Votre business plan ne convainc ni les banques ni les investisseurs car il manque de structure et de données solides." },
        { icon: "🔥", text: "Vous gérez tout : qualité, formation, admin, projets... et vous n'y arrivez plus. Il vous faut quelqu'un qui réfléchit, pas seulement qui exécute." },
        { icon: "🌍", text: "Vous voulez implanter votre activité au Maroc ou externaliser des services mais ne connaissez ni le terrain ni les aides disponibles." },
      ],
      bottom: "Si vous vous reconnaissez, poursuivez la lecture. J'ai la solution.",
    },
    services: {
      tag: "MES SERVICES",
      title: "Un partenaire stratégique, pas un exécutant",
      cats: [
        {
          icon: "🏆",
          name: "QUALITÉ & CERTIFICATION",
          color: "#0a6e5c",
          items: [
            { t: "ISO 9001:2015", d: "Conception et déploiement complet du Système de Management de la Qualité. Manuel qualité, procédures, enregistrements, audits internes et préparation à la certification." },
            { t: "ISO 21001", d: "Système de Management pour les Organisations Éducatives. Conception du SMQ spécifique aux centres de formation et écoles." },
            { t: "HACCP", d: "Analyse des dangers et points critiques pour la restauration collective, cantines et services alimentaires." },
            { t: "Audits internes", d: "Planification et réalisation d'audits internes qualité. Rapports de non-conformité et plans d'actions correctives." },
          ],
        },
        {
          icon: "📊",
          name: "STRATÉGIE & BUSINESS PLAN",
          color: "#1a1a2e",
          items: [
            { t: "Business Plans bancables", d: "Études de faisabilité complètes avec analyse de marché, plan financier, projections à 3-5 ans et tableaux de KPI. Prêts pour banques, CRI et investisseurs." },
            { t: "Planification stratégique", d: "Plans stratégiques 3-5 ans avec modèle ADKAR de gestion du changement, tableaux de bord BSC et feuilles de route." },
            { t: "Études de marché", d: "Analyse concurrentielle, benchmarking sectoriel, identification de niches et positionnement stratégique." },
            { t: "Aides & subventions", d: "Identification de toutes les sources de financement (Intelaka, Forsa, Charte de l'Investissement, Offshoring) et montage de dossiers." },
          ],
        },
        {
          icon: "🎓",
          name: "FORMATION PROFESSIONNELLE",
          color: "#8b5e3c",
          items: [
            { t: "Formation management qualité", d: "Ateliers et programmes pour les équipes : ISO 9001, gestion par processus, outils qualité (5S, PDCA, Ishikawa, Pareto)." },
            { t: "Formation relation client", d: "Programmes complets de formation CRM, techniques de vente, gestion des réclamations et qualité de service." },
            { t: "Transformation digitale", d: "Ateliers de digitalisation pour PME : outils de gestion, CRM, automatisation des processus et présence digitale." },
            { t: "Innovation pédagogique & IA", d: "Ateliers d'intégration de l'IA en éducation, conception de projets interdisciplinaires et méthodologies actives." },
          ],
        },
        {
          icon: "⚙️",
          name: "GESTION OPÉRATIONNELLE & DIGITALE",
          color: "#555",
          items: [
            { t: "Gestion administrative externalisée", d: "Comptabilité de base, facturation, RH, gestion documentaire et conformité réglementaire pour les PME." },
            { t: "Tableaux de bord & KPI", d: "Conception et mise en place de systèmes de suivi avec Excel avancé, Google Sheets et outils web personnalisés." },
            { t: "Gestion de copropriétés", d: "Administration complète selon la Loi marocaine 18-00 : assemblées, budgets, recouvrements, maintenance." },
            { t: "Développement web & applications", d: "Landing pages, applications de gestion interne, plateformes de suivi et outils digitaux sur mesure en React." },
          ],
        },
      ],
    },
    method: {
      tag: "MA MÉTHODE",
      title: "Comment je travaille avec vous",
      steps: [
        { n: "01", t: "Diagnostic gratuit", d: "30 minutes de visioconférence pour analyser votre situation, identifier les priorités et vous dire honnêtement si je peux vous aider.", icon: "🔍" },
        { n: "02", t: "Proposition sur mesure", d: "Sous 48h, vous recevez une proposition détaillée avec périmètre, livrables, délais et prix fixe. Sans surprise.", icon: "📋" },
        { n: "03", t: "Exécution et livraison", d: "Je travaille en autonomie avec reporting hebdomadaire. Vous ne perdez pas de temps à me gérer ; je gère le projet pour vous.", icon: "🚀" },
        { n: "04", t: "Suivi et amélioration", d: "Chaque livrable inclut un plan de suivi. Je ne disparais pas après la livraison ; je m'assure que ça fonctionne.", icon: "🔄" },
      ],
    },
    track: {
      tag: "PARCOURS",
      title: "15+ ans d'expérience terrain",
      timeline: [
        { y: "2007–2016", r: "Responsable des Ventes & Chef d'Équipe", c: "ATENTO (BPO Global)", d: "10 ans de gestion de comptes stratégiques Telefónica et Movistar. Management d'équipes de 20-50 personnes. KPIs de productivité, qualité et ventes." },
        { y: "2016–Présent", r: "Directeur Général", c: "Groupe AYA SARL · IT Contrôle SARL", d: "Gestion stratégique de multiples entités : centre éducatif, colonie de vacances, entreprise de construction. Certification ISO 9001/21001, HACCP." },
        { y: "Continu", r: "Consultant & Formateur", c: "Indépendant", d: "Business plans, audits qualité, formation professionnelle, transformation digitale, gestion de copropriétés, développement d'applications web." },
      ],
      langs: [
        { flag: "🇪🇸", name: "Espagnol", level: "Natif" },
        { flag: "🇫🇷", name: "Français", level: "Natif" },
        { flag: "🇲🇦", name: "Arabe", level: "Natif" },
      ],
    },
    pricing: {
      tag: "TARIFS",
      title: "Investissement clair, résultats mesurables",
      sub: "Tous les prix sont par projet ou forfait mensuel. Sans coûts cachés.",
      plans: [
        {
          name: "Mission Ponctuelle",
          price: "À partir de 500€",
          desc: "Un projet concret avec livrable défini",
          items: ["Business plan complet", "Manuel qualité ISO", "Étude de faisabilité", "Plan stratégique", "Programme de formation"],
          note: "Prix fixe par projet",
        },
        {
          name: "Accompagnement Mensuel",
          price: "À partir de 800€/mois",
          desc: "Votre directeur des opérations externe",
          items: ["20h/semaine dédiées", "Management qualité continu", "Administration externalisée", "Reporting hebdomadaire + KPIs", "Disponibilité WhatsApp/email"],
          note: "Sans engagement minimum",
          featured: true,
        },
        {
          name: "Implantation Maroc",
          price: "Sur mesure",
          desc: "Je vous accompagne de A à Z",
          items: ["Étude de marché local", "Création d'entreprise", "Dossiers de subventions", "Recrutement d'équipe", "Setup opérationnel complet"],
          note: "Rémunération au succès possible",
        },
      ],
    },
    cta: {
      title: "On en parle ?",
      sub: "30 minutes de diagnostic gratuit. Sans engagement. Si je ne peux pas vous aider, je vous le dis.",
      btn: "Planifier par WhatsApp",
      or: "ou écrivez-moi à",
    },
    footer: "© 2026 Jalal DERDABI — Groupe AYA SARL — Tétouan, Maroc",
    sw: "ES",
  },
};

export default function App() {
  const [lang, setLang] = useState("es");
  const [vis, setVis] = useState({});
  const [scrolled, setScrolled] = useState(false);
  const [expandedCat, setExpandedCat] = useState(0);
  const t = data[lang];

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setVis((p) => ({ ...p, [e.target.id]: true })); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-a]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [lang]);

  const a = (id, delay = 0) => ({
    id, "data-a": true,
    style: {
      opacity: vis[id] ? 1 : 0,
      transform: vis[id] ? "translateY(0)" : "translateY(28px)",
      transition: `all 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
    },
  });

  const G = "#0a6e5c";
  const D = "#0f1a2b";

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: D, background: "#fcfcfa", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet" />
      <style>{`
        *{margin:0;padding:0;box-sizing:border-box}
        ::selection{background:${G};color:white}
        a{text-decoration:none}
        .wrap{max-width:1100px;margin:0 auto;padding:0 24px}
        @media(max-width:800px){
          .hero-split{flex-direction:column!important}
          .srv-grid{grid-template-columns:1fr!important}
          .steps-grid{grid-template-columns:1fr!important}
          .plans-grid{grid-template-columns:1fr!important}
          .tl-grid{grid-template-columns:1fr!important}
          .hero-h1{font-size:36px!important}
          .hero-h1b{font-size:36px!important}
          .prob-grid{grid-template-columns:1fr!important}
          .lang-row{flex-direction:column!important}
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
        background: scrolled ? "rgba(252,252,250,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.05)" : "none",
        transition: "all 0.35s ease",
      }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: D }}>JD</span>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: G, display: "inline-block" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {t.nav.map((n, i) => (
              <a key={i} href={`#sec${i}`} style={{ fontSize: 13, fontWeight: 500, color: "#777", transition: "color 0.2s", letterSpacing: 0.2 }}
                onMouseEnter={e => e.target.style.color = G}
                onMouseLeave={e => e.target.style.color = "#777"}
              >{n}</a>
            ))}
            <button onClick={() => { setLang(lang === "es" ? "fr" : "es"); setExpandedCat(0); }}
              style={{ background: D, color: "white", border: "none", padding: "5px 14px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", letterSpacing: 1.5, fontFamily: "'DM Sans', sans-serif" }}
            >{t.sw}</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 80, background: `linear-gradient(175deg, #f6faf8 0%, #fcfcfa 50%)`, position: "relative" }}>
        <div style={{ position: "absolute", right: 0, top: "15%", width: 320, height: 320, borderRadius: "50%", background: `radial-gradient(circle, rgba(10,110,92,0.05) 0%, transparent 70%)` }} />
        <div className="wrap" style={{ position: "relative" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: G, marginBottom: 24, display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 32, height: 2, background: G, display: "inline-block" }} />
            {t.hero.over}
          </div>
          <h1 className="hero-h1" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 56, lineHeight: 1.1, color: D, marginBottom: 8, maxWidth: 700 }}>
            {t.hero.h1a}
          </h1>
          <h1 className="hero-h1b" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 56, lineHeight: 1.1, color: D, marginBottom: 8, maxWidth: 700 }}>
            <span style={{ color: G, fontStyle: "italic" }}>{t.hero.h1b}</span>
          </h1>
          <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "#888", marginBottom: 32, maxWidth: 600, lineHeight: 1.4, fontWeight: 400 }}>
            {t.hero.h1c}
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: "#666", maxWidth: 560, marginBottom: 40, fontWeight: 300 }}>
            {t.hero.sub}
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 48 }}>
            <a href={WA} target="_blank" rel="noopener" style={{
              background: G, color: "white", padding: "15px 32px", borderRadius: 8, fontSize: 15, fontWeight: 600,
              boxShadow: `0 4px 16px rgba(10,110,92,0.3)`, transition: "all 0.3s", display: "inline-flex", alignItems: "center", gap: 8,
            }}>
              💬 {t.hero.cta1}
            </a>
            <a href="#sec0" style={{
              background: "transparent", color: D, padding: "15px 32px", borderRadius: 8, fontSize: 15, fontWeight: 600,
              border: `2px solid ${D}`, transition: "all 0.3s",
            }}>
              {t.hero.cta2}
            </a>
          </div>
          <p style={{ fontSize: 12, color: "#aaa", fontWeight: 500, letterSpacing: 0.5 }}>
            📍 {t.hero.proof}
          </p>
        </div>
      </section>

      {/* PROBLEM */}
      <section style={{ background: D, padding: "80px 24px" }}>
        <div className="wrap">
          <div {...a("prob-t")} style={{ marginBottom: 48 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: G }}>{t.problem.tag}</span>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, color: "white", marginTop: 12 }}>{t.problem.title}</h2>
          </div>
          <div className="prob-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {t.problem.items.map((p, i) => (
              <div key={i} {...a(`prob-${i}`, i * 0.08)} style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 16, padding: "28px 28px", display: "flex", gap: 16, alignItems: "flex-start",
              }}>
                <span style={{ fontSize: 28, flexShrink: 0 }}>{p.icon}</span>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.75)", fontWeight: 300 }}>{p.text}</p>
              </div>
            ))}
          </div>
          <p {...a("prob-b", 0.4)} style={{ textAlign: "center", marginTop: 40, fontSize: 16, fontWeight: 600, color: G }}>
            ↓ {t.problem.bottom}
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section id="sec0" style={{ padding: "100px 24px" }}>
        <div className="wrap">
          <div {...a("srv-t")} style={{ marginBottom: 56 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: G }}>{t.services.tag}</span>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: D, marginTop: 12 }}>{t.services.title}</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {t.services.cats.map((cat, ci) => (
              <div key={ci} {...a(`cat-${ci}`, ci * 0.05)} style={{
                border: expandedCat === ci ? `2px solid ${cat.color}` : "1px solid rgba(0,0,0,0.07)",
                borderRadius: 16, overflow: "hidden", transition: "all 0.3s ease",
              }}>
                <button onClick={() => setExpandedCat(expandedCat === ci ? -1 : ci)} style={{
                  width: "100%", padding: "24px 28px", background: expandedCat === ci ? `${cat.color}08` : "white",
                  border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between",
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: 28 }}>{cat.icon}</span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: D, letterSpacing: 0.5 }}>{cat.name}</span>
                  </div>
                  <span style={{ fontSize: 20, color: "#999", transform: expandedCat === ci ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.3s" }}>+</span>
                </button>
                {expandedCat === ci && (
                  <div className="srv-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, padding: "8px 28px 28px" }}>
                    {cat.items.map((item, ii) => (
                      <div key={ii} style={{ padding: 20, background: "white", borderRadius: 12, border: "1px solid rgba(0,0,0,0.05)" }}>
                        <h4 style={{ fontSize: 15, fontWeight: 700, color: cat.color, marginBottom: 8 }}>{item.t}</h4>
                        <p style={{ fontSize: 13, lineHeight: 1.7, color: "#666", fontWeight: 300 }}>{item.d}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section id="sec1" style={{ background: "#f5f5f2", padding: "100px 24px" }}>
        <div className="wrap">
          <div {...a("mth-t")} style={{ marginBottom: 56, textAlign: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: G }}>{t.method.tag}</span>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: D, marginTop: 12 }}>{t.method.title}</h2>
          </div>
          <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {t.method.steps.map((s, i) => (
              <div key={i} {...a(`stp-${i}`, i * 0.1)} style={{
                background: "white", borderRadius: 16, padding: "32px 24px", position: "relative",
                borderTop: `3px solid ${G}`,
              }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{s.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 800, color: G, letterSpacing: 2, marginBottom: 8 }}>{s.n}</div>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: D, marginBottom: 10 }}>{s.t}</h4>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "#777", fontWeight: 300 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRACK RECORD */}
      <section id="sec2" style={{ padding: "100px 24px" }}>
        <div className="wrap">
          <div {...a("trk-t")} style={{ marginBottom: 56 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: G }}>{t.track.tag}</span>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: D, marginTop: 12 }}>{t.track.title}</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {t.track.timeline.map((tl, i) => (
              <div key={i} {...a(`tl-${i}`, i * 0.1)} style={{ display: "flex", gap: 32, paddingBottom: 40, position: "relative" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div style={{ width: 14, height: 14, borderRadius: "50%", background: G, border: "3px solid #e0f0ec", flexShrink: 0 }} />
                  {i < t.track.timeline.length - 1 && <div style={{ width: 2, flex: 1, background: "#e0e0e0", marginTop: 4 }} />}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: G, letterSpacing: 1, marginBottom: 4 }}>{tl.y}</div>
                  <h4 style={{ fontSize: 18, fontWeight: 700, color: D, marginBottom: 2 }}>{tl.r}</h4>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#999", marginBottom: 10 }}>{tl.c}</p>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: "#666", fontWeight: 300, maxWidth: 600 }}>{tl.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div {...a("langs", 0.3)} className="lang-row" style={{ display: "flex", gap: 20, marginTop: 40, justifyContent: "center" }}>
            {t.track.langs.map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "#f5f5f2", padding: "12px 24px", borderRadius: 12 }}>
                <span style={{ fontSize: 24 }}>{l.flag}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: D }}>{l.name}</div>
                  <div style={{ fontSize: 12, color: "#999" }}>{l.level}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="sec3" style={{ background: D, padding: "100px 24px" }}>
        <div className="wrap">
          <div {...a("pr-t")} style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: G }}>{t.pricing.tag}</span>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: "white", marginTop: 12 }}>{t.pricing.title}</h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", marginTop: 12, fontWeight: 300 }}>{t.pricing.sub}</p>
          </div>
          <div className="plans-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {t.pricing.plans.map((p, i) => (
              <div key={i} {...a(`pl-${i}`, i * 0.1)} style={{
                borderRadius: 20, padding: "36px 28px",
                background: p.featured ? G : "rgba(255,255,255,0.03)",
                border: p.featured ? "none" : "1px solid rgba(255,255,255,0.07)",
                transform: p.featured ? "scale(1.03)" : "none",
                position: "relative",
              }}>
                {p.featured && <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,0.2)", padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700, color: "white", letterSpacing: 1.5 }}>RECOMENDADO</div>}
                <div style={{ fontSize: 13, fontWeight: 700, color: p.featured ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)", letterSpacing: 1.5, marginBottom: 16 }}>{p.name.toUpperCase()}</div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "white", marginBottom: 6 }}>{p.price}</div>
                <p style={{ fontSize: 13, color: p.featured ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)", marginBottom: 24, fontWeight: 300 }}>{p.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                  {p.items.map((f, j) => (
                    <div key={j} style={{ fontSize: 14, color: p.featured ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.55)", fontWeight: 300, display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ color: p.featured ? "white" : G, fontSize: 12 }}>✓</span> {f}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: p.featured ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.25)", fontStyle: "italic", marginBottom: 20 }}>
                  {p.note}
                </div>
                <a href={WA} target="_blank" rel="noopener" style={{
                  display: "block", textAlign: "center", padding: "13px 0", borderRadius: 8,
                  fontSize: 14, fontWeight: 600, transition: "all 0.3s",
                  background: p.featured ? "white" : "rgba(255,255,255,0.06)",
                  color: p.featured ? G : "white",
                  border: p.featured ? "none" : "1px solid rgba(255,255,255,0.12)",
                }}>
                  💬 {t.hero.cta1}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="sec4" style={{ padding: "100px 24px" }}>
        <div {...a("cta-f")} className="wrap" style={{ textAlign: "center", maxWidth: 600 }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 44, color: D, marginBottom: 16 }}>{t.cta.title}</h2>
          <p style={{ fontSize: 17, color: "#777", fontWeight: 300, lineHeight: 1.7, marginBottom: 40 }}>{t.cta.sub}</p>
          <a href={WA} target="_blank" rel="noopener" style={{
            background: G, color: "white", padding: "18px 48px", borderRadius: 8, fontSize: 17, fontWeight: 600,
            boxShadow: `0 6px 24px rgba(10,110,92,0.3)`, display: "inline-flex", alignItems: "center", gap: 10,
          }}>
            💬 {t.cta.btn}
          </a>
          <p style={{ marginTop: 20, fontSize: 14, color: "#aaa", fontWeight: 300 }}>
            {t.cta.or} <a href={`mailto:${EMAIL}`} style={{ color: G, fontWeight: 600 }}>{EMAIL}</a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(0,0,0,0.06)", padding: "28px 24px", textAlign: "center" }}>
        <p style={{ fontSize: 13, color: "#bbb", fontWeight: 300 }}>{t.footer}</p>
      </footer>
    </div>
  );
}
