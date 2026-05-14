import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid grid">
          <div className="footer-brand">
            <Link to="/" className="logo-text" style={{ color: 'white' }}>Nginap<span>Yuk.</span></Link>
            <p>Solusi terbaik untuk mencari penginapan idaman Anda dengan mudah, cepat, dan terpercaya.</p>
          </div>
          <div>
            <h4 className="footer-heading">Perusahaan</h4>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Tentang Kami</Link></li>
              <li><Link to="/" className="footer-link">Karir</Link></li>
              <li><Link to="/" className="footer-link">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-heading">Bantuan</h4>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Pusat Bantuan</Link></li>
              <li><Link to="/" className="footer-link">Syarat & Ketentuan</Link></li>
              <li><Link to="/" className="footer-link">Kebijakan Privasi</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-heading">Sosial Media</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Instagram</a></li>
              <li><a href="#" className="footer-link">Facebook</a></li>
              <li><a href="#" className="footer-link">Twitter / X</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 NginapYuk Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
