import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { quotes } from '../data/quotes.js'

export default function Home() {
  // ✅ useState: citat curent
  const [quoteIndex, setQuoteIndex] = useState(0)
  const quoteRef = useRef(null)

  const currentQuote = useMemo(() => quotes[quoteIndex], [quoteIndex])

  // ✅ useEffect: rotație citate la 5s
  useEffect(() => {
    const id = window.setInterval(() => {
      setQuoteIndex((i) => (i + 1) % quotes.length)
    }, 5000)
    return () => window.clearInterval(id)
  }, [])

  // ✅ useEffect: poziționare citat + animații la scroll
  useEffect(() => {
    function onScroll() {
      const el = quoteRef.current
      if (el) {
        const scrollTop = window.scrollY
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const newTop = Math.min(300, Math.max(100, 100 + (scrollTop / maxScroll) * 200))
        el.style.top = `${newTop}px`
      }

      // animație la scroll (echivalentul jQuery)
      document.querySelectorAll('.animatie-scroll').forEach((node) => {
        const rect = node.getBoundingClientRect()
        if (rect.top < window.innerHeight - 100) node.classList.add('vizibil')
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fade vizual când se schimbă citatul (opacitate ca în varianta veche)
  useEffect(() => {
    const el = quoteRef.current
    if (!el) return
    el.style.opacity = '0'
    const t = window.setTimeout(() => {
      el.style.opacity = '0.9'
    }, 200)
    return () => window.clearTimeout(t)
  }, [currentQuote])

  return (
    <>
      <header className='banner'>
        <h1>Cafeneaua Noastră</h1>
        <p>Un colț de rai pentru iubitorii de cafea</p>
      </header>

      <div ref={quoteRef} id='citat-cafea' className='citat-plutitor'>
        {currentQuote}
      </div>

      <section className='bun-venit'>
        <h2>Bine ați venit!</h2>
        <p>Descoperă atmosfera unică a cafenelei noastre, unde fiecare ceașcă de cafea spune o poveste.</p>
        <div className='animatie-scroll'>
          <Link to='/meniu' className='imagine-link'>
            <img src='/images/coffee-main.jpg' alt='Cafea' className='imagine-cafea' loading='lazy' />
          </Link>
        </div>
      </section>

      <section className='program'>
        <h2>Program</h2>
        <table>
          <thead>
            <tr>
              <th>Zi</th>
              <th>Orar</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Luni - Vineri</td>
              <td>08:00 - 22:00</td>
            </tr>
            <tr>
              <td>Sâmbătă</td>
              <td>09:00 - 23:00</td>
            </tr>
            <tr>
              <td>Duminică</td>
              <td>10:00 - 20:00</td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  )
}
