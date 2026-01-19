import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

export default function Navbar() {
  // ✅ useState: meniu mobil + dropdown + nav scrolled
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const dropdownRef = useRef(null)
  const dropdownBtnRef = useRef(null)
  const location = useLocation()

  // ✅ useEffect: închide meniurile când schimbi pagina
  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [location.pathname])

  // ✅ useEffect: click în afară → închide dropdown-ul
  useEffect(() => {
    function onDocClick(e) {
      const d = dropdownRef.current
      const b = dropdownBtnRef.current
      if (!d || !b) return
      if (!d.contains(e.target) && !b.contains(e.target)) setDropdownOpen(false)
    }

    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  // ✅ useEffect: modifică stilul nav la scroll
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 100)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={scrolled ? 'nav-scrolled' : ''}>
      <div className='nav-inner'>
        <button
          className='hamburger'
          type='button'
          aria-label='Deschide meniul'
          onClick={() => setMobileOpen((v) => !v)}
        >
          ☰
        </button>

        <ul className={`meniu ${mobileOpen ? 'meniu-mobil-deschis' : ''}`}>
          <li>
            <NavLink to='/' end className={({ isActive }) => (isActive ? 'activ' : '')}>
              Acasă
            </NavLink>
          </li>

          <li className='dropdown'>
            <button
              ref={dropdownBtnRef}
              type='button'
              className={`dropdown-trigger ${location.pathname === '/meniu' ? 'activ' : ''}`}
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
            >
              Meniu ▾
            </button>

            <ul ref={dropdownRef} className={`submeniu ${dropdownOpen ? 'submeniu-open' : ''}`}>
              <li>
                <NavLink to='/meniu#cafea'>Cafea</NavLink>
              </li>
              <li>
                <NavLink to='/meniu#prajituri'>Prăjituri</NavLink>
              </li>
            </ul>
          </li>

          <li>
            <NavLink to='/despre' className={({ isActive }) => (isActive ? 'activ' : '')}>
              Despre Noi
            </NavLink>
          </li>
          <li>
            <NavLink to='/galerie' className={({ isActive }) => (isActive ? 'activ' : '')}>
              Galerie
            </NavLink>
          </li>
          <li>
            <NavLink to='/contact' className={({ isActive }) => (isActive ? 'activ' : '')}>
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}
