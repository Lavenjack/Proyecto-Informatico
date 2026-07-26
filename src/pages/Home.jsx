import { useEffect, useState } from "react";

function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return null;

  const { perfil, servicios } = data;
  const waLink = perfil.whatsapp ? `https://wa.me/${perfil.whatsapp}` : "#";

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">
            Soporte técnico &amp; servicios informáticos
          </p>
          <h1>{perfil.nombre}</h1>
          <p className="resumen">{perfil.resumen}</p>

          <div className="terminal">
            <div className="terminal-bar">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="terminal-body">
              <div className="line">
                <span className="prompt">$</span> Sobre Mi
              </div>
              <div className="line">{perfil.titulo}</div>
              <div className="line">
                <span className="prompt">$</span> ubicacion
              </div>
              <div className="line">{perfil.ubicacion}</div>
              <div className="line">
                <span className="prompt">$</span> Disponibilidad
              </div>
              <div className="line ok">✓ disponible para nuevas tareas</div>
            </div>
          </div>

          <div className="cta-row">
            <a
              className="btn btn-primary"
              href={waLink}
              target="_blank"
              rel="noreferrer"
            >
              Contactar por WhatsApp
            </a>
            <a className="btn btn-secondary" href={`mailto:${perfil.email}`}>
              {perfil.email}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Servicios</h2>
          <p className="section-sub">
            Cobertura completa en mantenimiento, armado, soporte y redes.
          </p>
          <div className="services-grid">
            {servicios.map((s, i) => (
              <div className="service-card" key={s.id}>
                <div className="idx">{String(i + 1).padStart(2, "0")}</div>
                <h3>{s.titulo}</h3>
                <p>{s.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
