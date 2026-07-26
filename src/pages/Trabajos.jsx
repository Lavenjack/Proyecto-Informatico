import { useEffect, useState } from 'react';
import Lightbox from '../components/Lightbox';

function Trabajos() {
  const [data, setData] = useState(null);
  const [filtro, setFiltro] = useState('todos');
  const [abierto, setAbierto] = useState(null); // trabajo actualmente abierto en el lightbox
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    fetch('/data.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return null;

  const { servicios, trabajos } = data;
  const visibles =
    filtro === 'todos' ? trabajos : trabajos.filter((t) => t.categoria === filtro);

  const nombreCategoria = (id) => servicios.find((s) => s.id === id)?.titulo ?? id;

  function abrirGaleria(trabajo) {
    setAbierto(trabajo);
    setIndice(0);
  }

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Trabajos realizados</h2>
        <p className="section-sub">
          Registro fotográfico de trabajos de mantenimiento, armado, redes y soporte. Hacé click en cualquier trabajo para ver todas sus fotos.
        </p>

        <div className="filters">
          <button
            className={`filter-btn ${filtro === 'todos' ? 'active' : ''}`}
            onClick={() => setFiltro('todos')}
          >
            Todos
          </button>
          {servicios.map((s) => (
            <button
              key={s.id}
              className={`filter-btn ${filtro === s.id ? 'active' : ''}`}
              onClick={() => setFiltro(s.id)}
            >
              {s.titulo}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {visibles.map((t) => (
            <button className="work-card" key={t.id} onClick={() => abrirGaleria(t)}>
              <div className="work-card-thumb">
                <img src={t.imagenes[0]} alt={t.titulo} />
                {t.imagenes.length > 1 && (
                  <span className="photo-count">📷 {t.imagenes.length}</span>
                )}
              </div>
              <div className="work-card-body">
                <span className="tag">{nombreCategoria(t.categoria)}</span>
                <h3>{t.titulo}</h3>
                <p>{t.descripcion}</p>
              </div>
            </button>
          ))}
        </div>

        {visibles.length === 0 && (
          <p className="section-sub">No hay trabajos cargados en esta categoría todavía.</p>
        )}
      </div>

      {abierto && (
        <Lightbox
          titulo={abierto.titulo}
          imagenes={abierto.imagenes}
          indice={indice}
          onCerrar={() => setAbierto(null)}
          onCambiar={setIndice}
        />
      )}
    </section>
  );
}

export default Trabajos;
