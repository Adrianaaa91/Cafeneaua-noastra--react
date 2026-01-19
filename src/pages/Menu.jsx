import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'

const items = {
  cafea: [
    { name: 'Espresso', price: '8 lei' },
    { name: 'Cappuccino', price: '12 lei' },
    { name: 'Latte', price: '14 lei' },
  ],
  prajituri: [
    { name: 'Tiramisu', price: '15 lei' },
    { name: 'Cheesecake', price: '16 lei' },
    { name: 'Tort de ciocolată', price: '14 lei' },
  ],
}

export default function Menu() {
  // ✅ useState: filtru categorie (complexitate)
  const [category, setCategory] = useState('all')
  const location = useLocation()

  // ✅ useEffect: dacă userul vine cu #hash, scroll către secțiune
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [location.hash])

  const visible = useMemo(() => {
    if (category === 'all') return ['cafea', 'prajituri']
    return [category]
  }, [category])

  return (
    <>
      <div className='menu-filters'>
        <button type='button' className={category === 'all' ? 'activ' : ''} onClick={() => setCategory('all')}>
          Toate
        </button>
        <button type='button' className={category === 'cafea' ? 'activ' : ''} onClick={() => setCategory('cafea')}>
          Cafea
        </button>
        <button
          type='button'
          className={category === 'prajituri' ? 'activ' : ''}
          onClick={() => setCategory('prajituri')}
        >
          Prăjituri
        </button>
      </div>

      {visible.includes('cafea') && (
        <section id='cafea'>
          <h2>Meniu Cafea</h2>
          <table className='meniu-tabel'>
            <thead>
              <tr>
                <th>Produs</th>
                <th>Preț</th>
              </tr>
            </thead>
            <tbody>
              {items.cafea.map((p) => (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td>{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {visible.includes('prajituri') && (
        <section id='prajituri'>
          <h2>Prăjituri</h2>
          <table className='meniu-tabel'>
            <thead>
              <tr>
                <th>Produs</th>
                <th>Preț</th>
              </tr>
            </thead>
            <tbody>
              {items.prajituri.map((p) => (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td>{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </>
  )
}
