import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${scrolled || location.pathname !== '/' ? 'scrolled' : ''}`}>
      <div className="container flex align-center justify-between">
        <Link to="/" className="logo-text">Nginap<span>Yuk.</span></Link>
        
        <nav className="nav-links flex">
          <Link to="/" className="nav-link">Beranda</Link>
          <a href="/#explore" className="nav-link">Eksplorasi</a>
          <a href="/#about" className="nav-link">Tentang Kami</a>
          <a href="/#contact" className="nav-link">Kontak</a>
        </nav>

        <div className="flex align-center" style={{ gap: '1rem' }}>
          <button className="btn btn-outline">Masuk</button>
          <button className="btn btn-primary">Daftar</button>
        </div>
      </div>
    </header>
  )
}
