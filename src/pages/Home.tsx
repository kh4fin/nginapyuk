import { useState } from 'react'
import { properties } from '../data/properties'
import type { Property } from '../data/properties'
import PropertyCard from '../components/PropertyCard'
import heroVilla from '../assets/hero_villa.png'
import { Search, MapPin, Calendar, Users, Filter } from 'lucide-react'

export default function Home() {
  const [filterType, setFilterType] = useState('All')
  
  const filteredProperties = filterType === 'All' 
    ? properties 
    : properties.filter(p => p.type === filterType)

  const propertyTypes = ['All', ...new Set(properties.map(p => p.type))]

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="container">
          <div className="hero-content fade-in-up">
            <h1 className="hero-title">Temukan <span>Kenyamanan</span> di Setiap Sudut Dunia.</h1>
            <p className="hero-subtitle">
              Pesan penginapan eksklusif dengan harga terbaik. Mulai dari villa mewah hingga kabin yang nyaman, semua ada di NginapYuk.
            </p>
            <div className="flex" style={{ gap: '1.5rem' }}>
              <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Mulai Eksplorasi
              </button>
              <button className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Lihat Promo
              </button>
            </div>
          </div>
        </div>

        <div className="hero-image-container">
          <img src={heroVilla} alt="Luxury Villa" className="hero-image" />
        </div>
      </section>

      {/* Search Bar */}
      <div className="container">
        <div className="search-bar glass-card">
          <div className="search-item">
            <label className="flex align-center" style={{ gap: '0.4rem' }}>
              <MapPin size={14} /> Lokasi
            </label>
            <p>Mau kemana?</p>
          </div>
          <div className="search-item">
            <label className="flex align-center" style={{ gap: '0.4rem' }}>
              <Calendar size={14} /> Check In
            </label>
            <p>Tambah Tanggal</p>
          </div>
          <div className="search-item">
            <label className="flex align-center" style={{ gap: '0.4rem' }}>
              <Calendar size={14} /> Check Out
            </label>
            <p>Tambah Tanggal</p>
          </div>
          <div className="search-item">
            <label className="flex align-center" style={{ gap: '0.4rem' }}>
              <Users size={14} /> Tamu
            </label>
            <p>Berapa Orang?</p>
          </div>
          <button className="btn btn-primary">
            <Search size={18} /> Cari Sekarang
          </button>
        </div>
      </div>

      {/* Featured Properties */}
      <section id="explore" className="section-padding">
        <div className="container">
          <div className="section-title">
            <h2>Penginapan Terpopuler</h2>
            <p style={{ color: 'var(--slate-400)' }}>Pilihan terbaik untuk liburan tak terlupakan Anda</p>
          </div>

          {/* Filter System */}
          <div className="flex align-center justify-between" style={{ marginBottom: '2.5rem' }}>
            <div className="flex align-center" style={{ gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
              {propertyTypes.map(type => (
                <button 
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`btn ${filterType === type ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '0.6rem 1.2rem', borderRadius: '30px', fontSize: '0.9rem' }}
                >
                  {type}
                </button>
              ))}
            </div>
            <button className="btn btn-outline" style={{ gap: '0.5rem' }}>
              <Filter size={18} /> Filter Lanjutan
            </button>
          </div>

          <div className="property-grid grid">
            {filteredProperties.map(prop => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button className="btn btn-outline">Lihat Semua Properti</button>
          </div>
        </div>
      </section>
    </div>
  )
}
