import { useEffect } from 'react';

function Lightbox({ titulo, imagenes, indice, onCerrar, onCambiar }) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') onCerrar();
      if (e.key === 'ArrowRight') onCambiar((indice + 1) % imagenes.length);
      if (e.key === 'ArrowLeft') onCambiar((indice - 1 + imagenes.length) % imagenes.length);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [indice, imagenes.length, onCerrar, onCambiar]);

  return (
    <div className="lightbox-backdrop" onClick={onCerrar}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onCerrar} aria-label="Cerrar">✕</button>

        <img src={imagenes[indice]} alt={`${titulo} - foto ${indice + 1}`} />

        {imagenes.length > 1 && (
          <>
            <button
              className="lightbox-nav lightbox-prev"
              onClick={() => onCambiar((indice - 1 + imagenes.length) % imagenes.length)}
              aria-label="Foto anterior"
            >
              ‹
            </button>
            <button
              className="lightbox-nav lightbox-next"
              onClick={() => onCambiar((indice + 1) % imagenes.length)}
              aria-label="Foto siguiente"
            >
              ›
            </button>
          </>
        )}

        <div className="lightbox-caption">
          <span>{titulo}</span>
          {imagenes.length > 1 && <span className="lightbox-count">{indice + 1} / {imagenes.length}</span>}
        </div>

        {imagenes.length > 1 && (
          <div className="lightbox-thumbs">
            {imagenes.map((img, i) => (
              <img
                key={img}
                src={img}
                className={i === indice ? 'active' : ''}
                onClick={() => onCambiar(i)}
                alt=""
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Lightbox;
