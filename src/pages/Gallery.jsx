import { useEffect, useMemo, useState } from 'react'
import { galleryImages } from '../data/galleryImages.js'

export default function Gallery() {
  // ✅ useState: filtru + lightbox
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const tags = useMemo(() => {
    const set = new Set(galleryImages.map((i) => i.tag))
    return ['all', ...Array.from(set)]
  }, [])

  const visible = useMemo(() => {
    if (filter === 'all') return galleryImages
    return galleryImages.filter((i) => i.tag === filter)
  }, [filter])

  // ✅ useEffect: ESC închide lightbox + blocare scroll
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setSelected(null)
    }

    if (selected) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section className='galerie'>
      <h2>Galerie Foto</h2>

      <div className='gallery-filters'>
        {tags.map((t) => (
          <button key={t} type='button' className={filter === t ? 'activ' : ''} onClick={() => setFilter(t)}>
            {t === 'all' ? 'Toate' : t}
          </button>
        ))}
      </div>

      <div className='galerie-grid'>
        {visible.map((img) => (
          <div key={img.id} className='imagine-container' onClick={() => setSelected(img)} role='button' tabIndex={0}>
            <img src={img.src} alt={img.alt} loading='lazy' />
          </div>
        ))}
      </div>

      {selected && (
        <div className='lightbox' role='dialog' aria-modal='true' onClick={() => setSelected(null)}>
          <div className='lightbox-content' onClick={(e) => e.stopPropagation()}>
            <button type='button' className='lightbox-close' onClick={() => setSelected(null)} aria-label='Închide'>
              ×
            </button>
            <img src={selected.src} alt={selected.alt} />
            <p className='lightbox-caption'>{selected.alt}</p>
          </div>
        </div>
      )}
    </section>
  )
}
