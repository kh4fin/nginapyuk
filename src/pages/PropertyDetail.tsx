import { useParams, Link } from 'react-router-dom'
import { properties } from '../data/properties'
import type { Property } from '../data/properties'
import { Star, Bed, Bath, ArrowLeft, CheckCircle, Share2, Heart } from 'lucide-react'

export default function PropertyDetail() {
  const { id } = useParams()
  const property = properties.find(p => p.id === Number(id))

  if (!property) {
    return (
      <div className="container section-padding" style={{ textAlign: 'center', paddingTop: '150px' }}>
        <h2>Properti tidak ditemukan</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>Kembali ke Beranda</Link>
      </div>
    )
  }

  return (
    <div className="property-detail-page" style={{ paddingTop: '120px' }}>
      <div className="container">
        {/* Breadcrumbs & Actions */}
        <div className="flex align-center justify-between" style={{ marginBottom: '2rem' }}>
          <Link to="/" className="flex align-center" style={{ gap: '0.5rem', fontWeight: '600', color: 'var(--slate-400)' }}>
            <ArrowLeft size={20} /> Kembali
          </Link>
          <div className="flex align-center" style={{ gap: '1rem' }}>
            <button className="btn btn-outline" style={{ padding: '0.6rem' }}><Share2 size={18} /></button>
            <button className="btn btn-outline" style={{ padding: '0.6rem' }}><Heart size={18} /></button>
          </div>
        </div>

        {/* Gallery Preview */}
        <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
          <img src={property.image} alt={property.name} style={{ width: '100%', height: '500px', objectFit: 'cover', borderRadius: '24px' }} />
          <div className="grid" style={{ gridTemplateRows: '1fr 1fr', gap: '1.5rem' }}>
            <img src={property.image} alt="alt" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '24px', opacity: 0.7 }} />
            <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden' }}>
              <img src={property.image} alt="alt" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', color: 'white', fontWeight: '700', fontSize: '1.2rem' }}>
                +12 Foto
              </div>
            </div>
          </div>
        </div>

        {/* Info Content */}
        <div className="grid" style={{ gridTemplateColumns: '1.8fr 1fr', gap: '4rem' }}>
          <div>
            <div className="flex align-center" style={{ gap: '0.5rem', marginBottom: '1rem' }}>
              <span className="property-type" style={{ margin: 0 }}>{property.type}</span>
              <span>•</span>
              <div className="flex align-center" style={{ gap: '0.3rem', color: 'var(--accent)' }}>
                <Star size={16} fill="var(--accent)" />
                <span style={{ fontWeight: '700' }}>{property.rating}</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--slate-400)' }}>({property.reviews} ulasan)</span>
              </div>
            </div>
            
            <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{property.name}</h1>
            
            <div className="flex align-center" style={{ gap: '2rem', marginBottom: '2.5rem', paddingBottom: '2.5rem', borderBottom: '1px solid var(--slate-200)' }}>
              <div className="flex align-center" style={{ gap: '0.5rem' }}>
                <Bed size={24} color="var(--primary)" />
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--slate-400)', fontWeight: '600' }}>BEDROOMS</p>
                  <p style={{ fontWeight: '700' }}>{property.beds} Kamar</p>
                </div>
              </div>
              <div className="flex align-center" style={{ gap: '0.5rem' }}>
                <Bath size={24} color="var(--primary)" />
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--slate-400)', fontWeight: '600' }}>BATHROOMS</p>
                  <p style={{ fontWeight: '700' }}>{property.baths} Kamar Mandi</p>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Deskripsi</h3>
              <p style={{ color: 'var(--slate-400)', fontSize: '1.1rem', lineHeight: '1.8' }}>{property.description}</p>
            </div>

            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Fasilitas Utama</h3>
              <div className="grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                {property.amenities.map(item => (
                  <div key={item} className="flex align-center" style={{ gap: '0.8rem', padding: '1rem', background: 'var(--white)', borderRadius: '12px' }}>
                    <CheckCircle size={20} color="var(--success)" />
                    <span style={{ fontWeight: '600' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div style={{ position: 'sticky', top: '120px', height: 'fit-content' }}>
            <div className="glass-card" style={{ padding: '2rem', background: 'var(--white)' }}>
              <div className="flex align-center justify-between" style={{ marginBottom: '2rem' }}>
                <div>
                  <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>{property.price}</span>
                  <span style={{ color: 'var(--slate-400)' }}> / malam</span>
                </div>
              </div>

              <div style={{ border: '1px solid var(--slate-200)', borderRadius: '12px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid var(--slate-200)' }}>
                  <div style={{ padding: '0.8rem', borderRight: '1px solid var(--slate-200)' }}>
                    <p style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--slate-400)' }}>CHECK-IN</p>
                    <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>12/05/2026</p>
                  </div>
                  <div style={{ padding: '0.8rem' }}>
                    <p style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--slate-400)' }}>CHECK-OUT</p>
                    <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>14/05/2026</p>
                  </div>
                </div>
                <div style={{ padding: '0.8rem' }}>
                  <p style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--slate-400)' }}>TAMU</p>
                  <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>2 Tamu</p>
                </div>
              </div>

              <Link to={`/booking/${property.id}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1.2rem', fontSize: '1.1rem' }}>
                Pesan Sekarang
              </Link>

              <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--slate-400)' }}>
                Kamu belum akan dikenakan biaya
              </p>

              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--slate-100)' }}>
                <div className="flex justify-between" style={{ marginBottom: '0.8rem' }}>
                  <span>{property.price} x 2 malam</span>
                  <span>Rp {(property.priceNum * 2).toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between" style={{ marginBottom: '0.8rem' }}>
                  <span>Biaya Layanan</span>
                  <span>Rp 150.000</span>
                </div>
                <div className="flex justify-between" style={{ fontWeight: '700', fontSize: '1.1rem', marginTop: '1rem', color: 'var(--primary)' }}>
                  <span>Total</span>
                  <span>Rp {(property.priceNum * 2 + 150000).toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
