import { useState, useEffect, useRef } from "react";

// ─── CONFIGURACIÓN ── cambia estos datos por los reales ───────────────────────
const CONFIG = {
  nombre: "Sofia Derdabi",           // Nombre de la maquilladora
  tagline: "Arte en cada trazo",     // Lema personal
  instagram: "https://www.instagram.com/",  // Enlace Instagram
  whatsapp: "https://wa.me/34600000000?text=Hola%20Sofia%2C%20me%20gustaría%20reservar%20una%20cita",
  email: "sofia@ejemplo.com",
  ubicacion: "Tetuán, Marruecos · España",
};
// ─────────────────────────────────────────────────────────────────────────────

const ROSE = "#c9826b";
const DEEP = "#3b1f1a";
const BLUSH = "#f5e6e0";
const CREAM = "#fdf8f5";
const GOLD = "#c4a882";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [vis, setVis] = useState({});
  const observerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setVis((p) => ({ ...p, [e.target.id]: true })); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const reveal = (id, delay = 0) => ({
    id,
    "data-reveal": true,
    style: {
      opacity: vis[id] ? 1 : 0,
      transform: vis[id] ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
    },
  });

  const navLinks = ["Inicio", "Servicios", "Portafolio", "Sobre mí", "Tarifas", "Contacto"];
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  return (
    <div style={{ fontFamily: "'Jost', sans-serif", color: DEEP, background: CREAM, overflowX: "hidden", minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet" />
      <style>{`
        *{margin:0;padding:0;box-sizing:border-box}
        ::selection{background:${ROSE};color:white}
        a{text-decoration:none;color:inherit}
        button{cursor:pointer;font-family:inherit}
        .wrap{max-width:1080px;margin:0 auto;padding:0 28px}
        .tag{font-size:11px;font-weight:600;letter-spacing:3.5px;text-transform:uppercase;color:${ROSE};display:flex;align-items:center;gap:10px;margin-bottom:14px}
        .tag::before{content:'';display:inline-block;width:28px;height:1px;background:${ROSE}}
        .serif{font-family:'Cormorant Garamond',serif}
        .h2{font-family:'Cormorant Garamond',serif;font-size:clamp(32px,5vw,50px);font-weight:400;line-height:1.15;color:${DEEP}}
        .h2-light{font-family:'Cormorant Garamond',serif;font-size:clamp(32px,5vw,50px);font-weight:400;line-height:1.15;color:white}
        @media(max-width:768px){
          .nav-links{display:none}
          .burger{display:flex!important}
          .hero-cols{flex-direction:column!important}
          .services-grid{grid-template-columns:1fr!important}
          .gallery-grid{grid-template-columns:1fr 1fr!important}
          .steps-row{flex-direction:column!important}
          .pricing-grid{grid-template-columns:1fr!important}
          .contact-cols{flex-direction:column!important}
          .about-cols{flex-direction:column!important}
          .testi-grid{grid-template-columns:1fr!important}
        }
        @media(max-width:480px){
          .gallery-grid{grid-template-columns:1fr!important}
        }
        .mob-menu{display:none;position:fixed;inset:0;background:${CREAM};z-index:998;flex-direction:column;align-items:center;justify-content:center;gap:32px}
        .mob-menu.open{display:flex}
        .btn-primary{display:inline-flex;align-items:center;gap:8px;background:${ROSE};color:white;padding:14px 32px;border-radius:2px;font-size:14px;font-weight:500;letter-spacing:1px;text-transform:uppercase;transition:all 0.3s;border:2px solid ${ROSE}}
        .btn-primary:hover{background:${DEEP};border-color:${DEEP}}
        .btn-outline{display:inline-flex;align-items:center;gap:8px;background:transparent;color:${DEEP};padding:14px 32px;border-radius:2px;font-size:14px;font-weight:500;letter-spacing:1px;text-transform:uppercase;transition:all 0.3s;border:2px solid ${DEEP}}
        .btn-outline:hover{background:${DEEP};color:white}
        .btn-outline-white{display:inline-flex;align-items:center;gap:8px;background:transparent;color:white;padding:14px 32px;border-radius:2px;font-size:14px;font-weight:500;letter-spacing:1px;text-transform:uppercase;transition:all 0.3s;border:2px solid white}
        .btn-outline-white:hover{background:white;color:${DEEP}}
        .service-card:hover .service-icon{transform:scale(1.08)}
        .service-card:hover{border-color:${ROSE}!important;box-shadow:0 8px 40px rgba(201,130,107,0.12)!important}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
        background: scrolled ? "rgba(253,248,245,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? `1px solid rgba(201,130,107,0.12)` : "none",
        transition: "all 0.4s ease",
        height: 68,
      }}>
        <div className="wrap" style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => scrollTo("inicio")} style={{ background: "none", border: "none", padding: 0 }}>
            <span className="serif" style={{ fontSize: 22, fontWeight: 300, color: DEEP, letterSpacing: 2 }}>
              {CONFIG.nombre.split(" ")[0].toUpperCase()}
              <span style={{ color: ROSE }}>.</span>
            </span>
          </button>
          <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {navLinks.map((n, i) => (
              <button key={i} onClick={() => scrollTo(["inicio","servicios","portafolio","sobre","tarifas","contacto"][i])}
                style={{ background: "none", border: "none", fontSize: 12, fontWeight: 500, letterSpacing: 1.5, color: "#888", transition: "color 0.2s", textTransform: "uppercase" }}
                onMouseEnter={e => e.target.style.color = ROSE}
                onMouseLeave={e => e.target.style.color = "#888"}
              >{n}</button>
            ))}
            <a href={CONFIG.instagram} target="_blank" rel="noopener" className="btn-primary" style={{ padding: "8px 20px", fontSize: 11 }}>
              Instagram
            </a>
          </div>
          <button className="burger" onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", background: "none", border: "none", flexDirection: "column", gap: 5, padding: 4 }}>
            {[0,1,2].map(i => (
              <span key={i} style={{ display: "block", width: 22, height: 1.5, background: DEEP, transition: "all 0.3s",
                transform: menuOpen && i===0 ? "rotate(45deg) translate(4px,4px)" : menuOpen && i===2 ? "rotate(-45deg) translate(4px,-4px)" : "none",
                opacity: menuOpen && i===1 ? 0 : 1 }} />
            ))}
          </button>
        </div>
      </nav>

      {/* ── MENÚ MÓVIL ── */}
      <div className={`mob-menu ${menuOpen ? "open" : ""}`}>
        {navLinks.map((n, i) => (
          <button key={i} onClick={() => scrollTo(["inicio","servicios","portafolio","sobre","tarifas","contacto"][i])}
            style={{ background: "none", border: "none", fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 300, color: DEEP }}>
            {n}
          </button>
        ))}
      </div>

      {/* ── HERO ── */}
      <section id="inicio" style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        background: `linear-gradient(135deg, ${BLUSH} 0%, ${CREAM} 60%)`,
        position: "relative", paddingTop: 68,
      }}>
        <div style={{ position: "absolute", top: "10%", right: "-80px", width: 420, height: 420, borderRadius: "50%", background: `radial-gradient(circle, rgba(201,130,107,0.08) 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "15%", left: "-60px", width: 280, height: 280, borderRadius: "50%", background: `radial-gradient(circle, rgba(196,168,130,0.07) 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div className="wrap" style={{ width: "100%" }}>
          <div className="hero-cols" style={{ display: "flex", alignItems: "center", gap: 64, minHeight: "calc(100vh - 68px)" }}>
            {/* Texto */}
            <div style={{ flex: 1, paddingTop: 40, paddingBottom: 60 }}>
              <div style={{ opacity: 1, transform: "none" }}>
                <div className="tag" style={{ marginBottom: 24 }}>Maquilladora Profesional</div>
                <h1 className="serif" style={{ fontSize: "clamp(52px,8vw,90px)", fontWeight: 300, lineHeight: 1.05, color: DEEP, marginBottom: 16 }}>
                  {CONFIG.nombre.split(" ")[0]}
                  <br />
                  <span style={{ fontStyle: "italic", color: ROSE }}>{CONFIG.nombre.split(" ")[1]}</span>
                </h1>
                <div style={{ width: 48, height: 1.5, background: GOLD, marginBottom: 28 }} />
                <p className="serif" style={{ fontSize: "clamp(20px,2.5vw,26px)", fontWeight: 300, fontStyle: "italic", color: "#7a5a52", marginBottom: 20, lineHeight: 1.5 }}>
                  "{CONFIG.tagline}"
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.9, color: "#8a6e66", fontWeight: 300, maxWidth: 420, marginBottom: 44 }}>
                  Transformo tu mirada en arte. Especialista en maquillaje nupcial, eventos especiales, sesiones editoriales y clases personalizadas.
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <a href={CONFIG.whatsapp} target="_blank" rel="noopener" className="btn-primary">
                    💬 Reservar cita
                  </a>
                  <button onClick={() => scrollTo("portafolio")} className="btn-outline">
                    Ver portafolio
                  </button>
                </div>
                <div style={{ marginTop: 44, display: "flex", gap: 32 }}>
                  {[["200+", "Novias felices"], ["5", "Años de experiencia"], ["∞", "Looks únicos"]].map(([n, l], i) => (
                    <div key={i}>
                      <div className="serif" style={{ fontSize: 32, fontWeight: 400, color: ROSE }}>{n}</div>
                      <div style={{ fontSize: 12, color: "#a08880", letterSpacing: 0.5, fontWeight: 300 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Visual */}
            <div style={{ flex: "0 0 auto", width: "min(400px, 42vw)" }}>
              <div style={{ position: "relative" }}>
                <div style={{
                  width: "100%", aspectRatio: "3/4", borderRadius: "60% 40% 55% 45% / 55% 45% 60% 40%",
                  background: `linear-gradient(145deg, ${BLUSH} 0%, rgba(201,130,107,0.15) 50%, ${BLUSH} 100%)`,
                  border: `1px solid rgba(201,130,107,0.2)`,
                  display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12,
                  boxShadow: "0 20px 60px rgba(201,130,107,0.15)",
                }}>
                  <span style={{ fontSize: 64 }}>💄</span>
                  <p className="serif" style={{ fontSize: 16, fontStyle: "italic", color: ROSE, textAlign: "center", padding: "0 24px" }}>
                    Tu foto aquí
                  </p>
                  <p style={{ fontSize: 11, color: "#c4a8a0", textAlign: "center", padding: "0 24px", letterSpacing: 0.5 }}>
                    Reemplaza este bloque con tu imagen favorita
                  </p>
                </div>
                <div style={{
                  position: "absolute", bottom: -16, right: -20,
                  background: "white", borderRadius: 12, padding: "14px 20px",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.1)", border: `1px solid rgba(201,130,107,0.1)`,
                }}>
                  <div style={{ fontSize: 11, color: "#bbb", letterSpacing: 1, marginBottom: 4 }}>DISPONIBLE</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: DEEP }}>📅 Agenda tu sesión</div>
                </div>
                <div style={{
                  position: "absolute", top: -14, left: -20,
                  background: ROSE, borderRadius: 12, padding: "10px 18px",
                  boxShadow: "0 8px 24px rgba(201,130,107,0.35)",
                }}>
                  <div style={{ fontSize: 12, color: "white", fontWeight: 500 }}>⭐ 5.0 / 5</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.5 }}>
          <span style={{ fontSize: 11, letterSpacing: 2, color: ROSE }}>DESCUBRIR</span>
          <div style={{ width: 1, height: 40, background: ROSE }} />
        </div>
      </section>

      {/* ── SERVICIOS ── */}
      <section id="servicios" style={{ padding: "100px 0", background: "white" }}>
        <div className="wrap">
          <div {...reveal("srv-h")} style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="tag" style={{ justifyContent: "center" }}>Lo que ofrezco</div>
            <h2 className="h2">Servicios especializados<br /><em>para cada ocasión</em></h2>
          </div>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { icon: "👰", title: "Maquillaje Nupcial", desc: "El día más especial merece un look perfecto y duradero. Incluye prueba previa, aplicación el día del evento y retoque kit.", tags: ["Novia", "Cortejo", "Invitadas"] },
              { icon: "✨", title: "Eventos Especiales", desc: "Cenas de gala, graduaciones, cumpleaños, comuniones. Looks adaptados a cada tipo de evento y personalidad.", tags: ["Gala", "Graduación", "Comunión"] },
              { icon: "📸", title: "Sesiones de Fotos", desc: "Maquillaje editorial y artístico para sesiones fotográficas, vídeos, publicaciones en redes sociales y portafolios.", tags: ["Editorial", "Redes", "Vídeo"] },
              { icon: "🎨", title: "Maquillaje Artístico", desc: "Caracterización teatral, Halloween, carnaval, bodypaint y efectos especiales. Creatividad sin límites.", tags: ["Teatro", "Halloween", "SFX"] },
              { icon: "💆‍♀️", title: "Maquillaje Natural", desc: "Look \"sin maquillaje\" o estilo coreano (glass skin). Realza tu belleza natural para el día a día.", tags: ["Día a día", "Natural", "Glass skin"] },
              { icon: "📚", title: "Clases Personalizadas", desc: "Aprende a maquillarte tú misma. Clases individuales o en grupo adaptadas a tu nivel y necesidades.", tags: ["Principiante", "Avanzado", "Grupos"] },
            ].map((s, i) => (
              <div key={i} className="service-card" {...reveal(`srv-${i}`, i * 0.07)} style={{
                padding: "36px 28px", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 16,
                background: CREAM, transition: "all 0.3s ease",
              }}>
                <div className="service-icon" style={{ fontSize: 40, marginBottom: 20, transition: "transform 0.3s" }}>{s.icon}</div>
                <h3 className="serif" style={{ fontSize: 22, fontWeight: 400, color: DEEP, marginBottom: 12, lineHeight: 1.2 }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: "#8a7a76", fontWeight: 300, marginBottom: 20 }}>{s.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {s.tags.map((t, j) => (
                    <span key={j} style={{ fontSize: 10, padding: "4px 10px", borderRadius: 20, background: `rgba(201,130,107,0.1)`, color: ROSE, fontWeight: 500, letterSpacing: 0.5 }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTAFOLIO ── */}
      <section id="portafolio" style={{ padding: "100px 0", background: BLUSH }}>
        <div className="wrap">
          <div {...reveal("port-h")} style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="tag" style={{ justifyContent: "center" }}>Mi trabajo</div>
            <h2 className="h2">Portafolio<br /><em>de looks</em></h2>
            <p style={{ fontSize: 15, color: "#9a7a72", fontWeight: 300, marginTop: 16, maxWidth: 440, margin: "16px auto 0" }}>
              Cada rostro es único. Aquí una muestra de mis trabajos más recientes.
            </p>
          </div>
          <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { label: "Novia Boho", aspect: "3/4", emoji: "👰" },
              { label: "Editorial", aspect: "3/4", emoji: "💫" },
              { label: "Glam Night", aspect: "3/4", emoji: "✨" },
              { label: "Natural Look", aspect: "3/4", emoji: "🌸" },
              { label: "Artístico", aspect: "3/4", emoji: "🎨" },
              { label: "Smoke Eyes", aspect: "3/4", emoji: "🖤" },
            ].map((p, i) => (
              <div key={i} {...reveal(`pg-${i}`, i * 0.05)} style={{
                aspectRatio: p.aspect, borderRadius: 12, overflow: "hidden", position: "relative",
                background: `linear-gradient(145deg, rgba(201,130,107,${0.08 + i*0.03}) 0%, rgba(253,248,245,0.8) 100%)`,
                border: "1px solid rgba(201,130,107,0.15)", display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(201,130,107,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
                <span style={{ fontSize: 40, opacity: 0.6 }}>{p.emoji}</span>
                <span className="serif" style={{ fontSize: 15, fontStyle: "italic", color: ROSE }}>{p.label}</span>
                <span style={{ fontSize: 10, color: "#c4a8a0", letterSpacing: 1 }}>Añade tu foto aquí</span>
              </div>
            ))}
          </div>
          <div {...reveal("port-cta", 0.3)} style={{ textAlign: "center", marginTop: 48 }}>
            <a href={CONFIG.instagram} target="_blank" rel="noopener" className="btn-primary">
              📷 Ver más en Instagram
            </a>
          </div>
        </div>
      </section>

      {/* ── SOBRE MÍ ── */}
      <section id="sobre" style={{ padding: "100px 0", background: "white" }}>
        <div className="wrap">
          <div className="about-cols" style={{ display: "flex", gap: 72, alignItems: "center" }}>
            {/* Imagen */}
            <div {...reveal("abt-img")} style={{ flex: "0 0 auto", width: "min(380px, 42vw)" }}>
              <div style={{
                width: "100%", aspectRatio: "4/5", borderRadius: "40% 60% 50% 50% / 50% 40% 60% 50%",
                background: `linear-gradient(145deg, ${BLUSH} 0%, rgba(196,168,130,0.15) 100%)`,
                border: `1px solid rgba(201,130,107,0.2)`,
                display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 14,
                boxShadow: "inset 0 2px 60px rgba(201,130,107,0.08)",
              }}>
                <span style={{ fontSize: 56 }}>🌹</span>
                <p className="serif" style={{ fontSize: 15, fontStyle: "italic", color: ROSE }}>Tu foto aquí</p>
              </div>
            </div>
            {/* Texto */}
            <div style={{ flex: 1 }}>
              <div {...reveal("abt-t")}>
                <div className="tag">Sobre mí</div>
                <h2 className="h2" style={{ marginBottom: 24 }}>
                  Pasión por la<br /><em style={{ color: ROSE }}>belleza auténtica</em>
                </h2>
                <p style={{ fontSize: 15, lineHeight: 1.95, color: "#8a7a76", fontWeight: 300, marginBottom: 20 }}>
                  Soy {CONFIG.nombre}, maquilladora profesional con formación en las mejores escuelas de belleza. Mi filosofía es sencilla: cada persona tiene una belleza única que merece ser celebrada, no escondida.
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.95, color: "#8a7a76", fontWeight: 300, marginBottom: 32 }}>
                  Trabajo con productos de alta calidad, aptos para todo tipo de pieles, y me mantengo constantemente actualizada con las últimas tendencias y técnicas del maquillaje internacional.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 36 }}>
                  {[
                    { icon: "🎓", text: "Certificada en escuelas especializadas" },
                    { icon: "💼", text: "Productos profesionales de alta gama" },
                    { icon: "🚗", text: "Servicio a domicilio disponible" },
                    { icon: "🌍", text: "Española, árabe y francesa" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <span style={{ fontSize: 20 }}>{item.icon}</span>
                      <span style={{ fontSize: 13, color: "#8a7a76", fontWeight: 300, lineHeight: 1.6 }}>{item.text}</span>
                    </div>
                  ))}
                </div>
                <a href={CONFIG.whatsapp} target="_blank" rel="noopener" className="btn-primary">
                  💬 Hablemos
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESO ── */}
      <section style={{ padding: "80px 0", background: DEEP }}>
        <div className="wrap">
          <div {...reveal("proc-h")} style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="tag" style={{ justifyContent: "center", color: GOLD }}>
              <span style={{ background: GOLD }}></span>Cómo funciona
            </div>
            <h2 className="h2-light">Tu experiencia,<br /><em>paso a paso</em></h2>
          </div>
          <div className="steps-row" style={{ display: "flex", gap: 0, position: "relative" }}>
            <div style={{ position: "absolute", top: 28, left: "12%", right: "12%", height: 1, background: "rgba(255,255,255,0.08)" }} />
            {[
              { n: "01", icon: "📲", t: "Consulta", d: "Contáctame por WhatsApp o Instagram. Cuéntame tu evento y lo que buscas." },
              { n: "02", icon: "🗓️", t: "Reserva tu fecha", d: "Acordamos día, hora y lugar. Puedo ir a domicilio o recibirte en mi espacio." },
              { n: "03", icon: "🪞", t: "Sesión de maquillaje", d: "Disfruta de la experiencia mientras te transformo con técnica y cuidado." },
              { n: "04", icon: "🌟", t: "¡Brillar!", d: "Sales radiante. Y si lo deseas, te dejo una guía para reproducir el look." },
            ].map((s, i) => (
              <div key={i} {...reveal(`step-${i}`, i * 0.1)} style={{ flex: 1, textAlign: "center", padding: "0 20px", position: "relative" }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%", background: `rgba(201,130,107,0.15)`,
                  border: `1px solid rgba(201,130,107,0.3)`, display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px", fontSize: 22, position: "relative", zIndex: 1,
                }}>
                  {s.icon}
                </div>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 2, color: ROSE, marginBottom: 8 }}>{s.n}</div>
                <h4 className="serif" style={{ fontSize: 20, fontWeight: 400, color: "white", marginBottom: 10 }}>{s.t}</h4>
                <p style={{ fontSize: 13, lineHeight: 1.75, color: "rgba(255,255,255,0.45)", fontWeight: 300 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIOS ── */}
      <section style={{ padding: "100px 0", background: CREAM }}>
        <div className="wrap">
          <div {...reveal("tst-h")} style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="tag" style={{ justifyContent: "center" }}>Opiniones</div>
            <h2 className="h2">Lo que dicen<br /><em>mis clientas</em></h2>
          </div>
          <div className="testi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { n: "María G.", rol: "Novia · Junio 2025", t: "Sofia es absolutamente increíble. Lloré de emoción cuando me vi en el espejo el día de mi boda. El maquillaje duró toda la noche. ¡100% recomendada!" },
              { n: "Laura M.", rol: "Sesión editorial · 2025", t: "Profesional, creativa y con una sensibilidad artística única. Entendió exactamente el look que buscaba para mi sesión de fotos. El resultado superó mis expectativas." },
              { n: "Fátima R.", rol: "Evento especial · 2024", t: "Tomé sus clases particulares y aprendí más en 2 horas que en años viendo tutoriales. Es paciente, cercana y muy didáctica. ¡Me cambió la vida!" },
            ].map((r, i) => (
              <div key={i} {...reveal(`tst-${i}`, i * 0.1)} style={{
                background: "white", borderRadius: 16, padding: "32px 28px",
                border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
              }}>
                <div style={{ fontSize: 28, color: ROSE, marginBottom: 16, fontFamily: "serif" }}>"</div>
                <p className="serif" style={{ fontSize: 17, fontStyle: "italic", fontWeight: 300, color: DEEP, lineHeight: 1.7, marginBottom: 24 }}>
                  {r.t}
                </p>
                <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
                  {[1,2,3,4,5].map(s => <span key={s} style={{ color: "#f0c060", fontSize: 14 }}>★</span>)}
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: DEEP }}>{r.n}</div>
                <div style={{ fontSize: 12, color: "#b0a09a", fontWeight: 300, marginTop: 2 }}>{r.rol}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TARIFAS ── */}
      <section id="tarifas" style={{ padding: "100px 0", background: "white" }}>
        <div className="wrap">
          <div {...reveal("prc-h")} style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="tag" style={{ justifyContent: "center" }}>Inversión</div>
            <h2 className="h2">Tarifas<br /><em>transparentes</em></h2>
            <p style={{ fontSize: 14, color: "#aaa", marginTop: 16, fontWeight: 300 }}>Los precios son orientativos. Escríbeme para un presupuesto personalizado.</p>
          </div>
          <div className="pricing-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, maxWidth: 900, margin: "0 auto" }}>
            {[
              { name: "Esencial", price: "45€", desc: "Maquillaje para un evento o salida especial", items: ["Consulta de look previa", "Maquillaje completo", "Fijación de larga duración", "Mini kit de retoque"], featured: false },
              { name: "Nupcial", price: "Desde 120€", desc: "El día más importante de tu vida", items: ["Prueba previa incluida", "Maquillaje de novia", "Look para madres/cortejo", "Disponibilidad el día B", "Visita a domicilio"], featured: true },
              { name: "Clase Privada", price: "60€/h", desc: "Aprende a maquillarte tú misma", items: ["1-2 personas", "Material incluido", "Técnicas personalizadas", "Guía de looks para llevar", "Seguimiento por WhatsApp"], featured: false },
            ].map((p, i) => (
              <div key={i} {...reveal(`prc-${i}`, i * 0.1)} style={{
                borderRadius: 20, padding: "40px 28px", position: "relative",
                background: p.featured ? DEEP : CREAM,
                border: p.featured ? "none" : "1px solid rgba(0,0,0,0.06)",
                transform: p.featured ? "scale(1.04)" : "none",
                boxShadow: p.featured ? "0 20px 60px rgba(59,31,26,0.2)" : "none",
              }}>
                {p.featured && (
                  <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: ROSE, color: "white", fontSize: 10, fontWeight: 600, letterSpacing: 1.5, padding: "5px 16px", borderRadius: 20 }}>
                    MÁS POPULAR
                  </div>
                )}
                <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, color: p.featured ? ROSE : "#bbb", marginBottom: 16, textTransform: "uppercase" }}>{p.name}</div>
                <div className="serif" style={{ fontSize: 36, fontWeight: 400, color: p.featured ? "white" : DEEP, marginBottom: 8 }}>{p.price}</div>
                <p style={{ fontSize: 13, color: p.featured ? "rgba(255,255,255,0.5)" : "#bbb", marginBottom: 28, fontWeight: 300, lineHeight: 1.5 }}>{p.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                  {p.items.map((f, j) => (
                    <div key={j} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 13, color: p.featured ? "rgba(255,255,255,0.75)" : "#7a6a66", fontWeight: 300 }}>
                      <span style={{ color: ROSE, fontSize: 12, flexShrink: 0 }}>✦</span> {f}
                    </div>
                  ))}
                </div>
                <a href={CONFIG.whatsapp} target="_blank" rel="noopener"
                  style={{
                    display: "block", textAlign: "center", padding: "13px 0", borderRadius: 8,
                    fontSize: 13, fontWeight: 500, letterSpacing: 1, textTransform: "uppercase",
                    background: p.featured ? ROSE : "transparent",
                    color: p.featured ? "white" : DEEP,
                    border: p.featured ? "none" : `1px solid rgba(0,0,0,0.15)`,
                    transition: "all 0.3s",
                  }}>
                  Reservar →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BANNER INSTAGRAM ── */}
      <section style={{
        padding: "80px 24px",
        background: `linear-gradient(135deg, ${ROSE} 0%, #b06050 50%, ${DEEP} 100%)`,
        textAlign: "center",
      }}>
        <div {...reveal("ig-ban")} className="wrap" style={{ maxWidth: 600 }}>
          <div style={{ fontSize: 40, marginBottom: 20 }}>📷</div>
          <h2 className="serif" style={{ fontSize: "clamp(28px,5vw,46px)", fontWeight: 300, color: "white", marginBottom: 16 }}>
            Sígueme en Instagram
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", fontWeight: 300, marginBottom: 32, lineHeight: 1.7 }}>
            Looks diarios, tutoriales, antes/después y las últimas tendencias. ¡Únete a la comunidad!
          </p>
          <a href={CONFIG.instagram} target="_blank" rel="noopener" className="btn-outline-white">
            Ir a Instagram →
          </a>
        </div>
      </section>

      {/* ── CONTACTO ── */}
      <section id="contacto" style={{ padding: "100px 0", background: CREAM }}>
        <div className="wrap">
          <div {...reveal("cta-h")} style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="tag" style={{ justifyContent: "center" }}>Contacto</div>
            <h2 className="h2">¿Lista para<br /><em style={{ color: ROSE }}>brillar?</em></h2>
            <p style={{ fontSize: 15, color: "#a09090", fontWeight: 300, marginTop: 14, maxWidth: 420, margin: "14px auto 0", lineHeight: 1.8 }}>
              Escríbeme por WhatsApp o Instagram. Respondo en menos de 24 horas.
            </p>
          </div>
          <div className="contact-cols" style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { icon: "💬", label: "WhatsApp", desc: "Respuesta rápida", href: CONFIG.whatsapp, color: "#25D366", btn: "Escribir ahora" },
              { icon: "📷", label: "Instagram", desc: "DM directo", href: CONFIG.instagram, color: "#E1306C", btn: "Ver perfil" },
              { icon: "📧", label: "Email", desc: CONFIG.email, href: `mailto:${CONFIG.email}`, color: ROSE, btn: "Enviar email" },
            ].map((c, i) => (
              <div key={i} {...reveal(`cta-${i}`, i * 0.1)} style={{
                background: "white", borderRadius: 20, padding: "36px 28px", textAlign: "center",
                border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
                flex: "0 0 auto", width: "min(260px, 100%)",
              }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{c.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: DEEP, marginBottom: 6 }}>{c.label}</div>
                <div style={{ fontSize: 12, color: "#bbb", fontWeight: 300, marginBottom: 24 }}>{c.desc}</div>
                <a href={c.href} target="_blank" rel="noopener" style={{
                  display: "inline-block", background: c.color, color: "white",
                  padding: "11px 24px", borderRadius: 8, fontSize: 13, fontWeight: 500,
                }}>
                  {c.btn}
                </a>
              </div>
            ))}
          </div>
          <div {...reveal("ubi", 0.3)} style={{ textAlign: "center", marginTop: 48 }}>
            <p style={{ fontSize: 13, color: "#bbb", fontWeight: 300, letterSpacing: 0.5 }}>
              📍 {CONFIG.ubicacion}
            </p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(0,0,0,0.06)", padding: "32px 24px", background: "white" }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <span className="serif" style={{ fontSize: 18, fontWeight: 300, color: DEEP, letterSpacing: 2 }}>
            {CONFIG.nombre.split(" ")[0].toUpperCase()}<span style={{ color: ROSE }}>.</span>
          </span>
          <p style={{ fontSize: 12, color: "#ccc", fontWeight: 300 }}>
            © {new Date().getFullYear()} {CONFIG.nombre} · Maquilladora Profesional
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            <a href={CONFIG.instagram} target="_blank" rel="noopener" style={{ fontSize: 12, color: "#bbb", fontWeight: 300, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = ROSE}
              onMouseLeave={e => e.target.style.color = "#bbb"}>Instagram</a>
            <a href={CONFIG.whatsapp} target="_blank" rel="noopener" style={{ fontSize: 12, color: "#bbb", fontWeight: 300, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = ROSE}
              onMouseLeave={e => e.target.style.color = "#bbb"}>WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
