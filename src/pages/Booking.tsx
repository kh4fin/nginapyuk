import { useParams, Link } from 'react-router-dom'
import { properties } from '../data/properties'
import type { Property } from '../data/properties'
import { ArrowLeft, CreditCard, ShieldCheck, Info, Star } from 'lucide-react'

export default function Booking() {
  const { id } = useParams()
  const property = properties.find(p => p.id === Number(id))

  if (!property) return null

  return (
    <div className="booking-page" style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div className="container">
        <Link to={`/property/${id}`} className="flex align-center" style={{ gap: '0.5rem', fontWeight: '600', color: 'var(--slate-400)', marginBottom: '2rem' }}>
          <ArrowLeft size={20} /> Konfirmasi & Bayar
        </Link>

        <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr', gap: '4rem' }}>
          {/* Left Column: Form */}
          <div>
            <section style={{ marginBottom: '3rem' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>Perjalanan Anda</h2>
              <div className="flex justify-between" style={{ marginBottom: '1.5rem' }}>
                <div>
                  <p style={{ fontWeight: '700' }}>Tanggal</p>
                  <p style={{ color: 'var(--slate-400)' }}>12 - 14 Mei 2026</p>
                </div>
                <button style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'underline' }}>Edit</button>
              </div>
              <div className="flex justify-between">
                <div>
                  <p style={{ fontWeight: '700' }}>Tamu</p>
                  <p style={{ color: 'var(--slate-400)' }}>2 Tamu</p>
                </div>
                <button style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'underline' }}>Edit</button>
              </div>
            </section>

            <section style={{ marginBottom: '3rem', padding: '2rem', border: '1px solid var(--slate-200)', borderRadius: '20px' }}>
              <div className="flex align-center justify-between" style={{ marginBottom: '2rem' }}>
                <h3 className="flex align-center" style={{ gap: '0.8rem' }}>
                  <CreditCard size={24} /> Metode Pembayaran
                </h3>
                <div className="flex" style={{ gap: '0.5rem' }}>
                  <div style={{ width: '40px', height: '25px', background: '#eee', borderRadius: '4px' }}></div>
                  <div style={{ width: '40px', height: '25px', background: '#eee', borderRadius: '4px' }}></div>
                </div>
              </div>

              <div className="grid" style={{ gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>NOMOR KARTU</label>
                  <input type="text" placeholder="0000 0000 0000 0000" style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--slate-200)', outline: 'none' }} />
                </div>
                <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>MASA BERLAKU</label>
                    <input type="text" placeholder="MM / YY" style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--slate-200)', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>CVV</label>
                    <input type="text" placeholder="123" style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--slate-200)', outline: 'none' }} />
                  </div>
                </div>
              </div>
            </section>

            <section style={{ marginBottom: '3rem' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Kebijakan Pembatalan</h3>
              <p style={{ color: 'var(--slate-400)', lineHeight: '1.6' }}>
                Pembatalan gratis sebelum 11 Mei. Dapatkan pengembalian dana penuh jika Anda membatalkan sebelum check-in pada 12 Mei.
              </p>
            </section>

            <div className="flex align-center" style={{ gap: '1rem', padding: '1.5rem', background: 'var(--slate-100)', borderRadius: '16px', marginBottom: '2rem' }}>
              <ShieldCheck size={24} color="var(--success)" />
              <p style={{ fontSize: '0.9rem' }}>Pembayaran Anda aman. Kami menggunakan enkripsi tingkat lanjut untuk melindungi data Anda.</p>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', padding: '1.2rem', fontSize: '1.2rem', justifyContent: 'center' }}>
              Konfirmasi & Bayar
            </button>
          </div>

          {/* Right Column: Summary Card */}
          <div style={{ position: 'sticky', top: '120px', height: 'fit-content' }}>
            <div className="glass-card" style={{ padding: '2rem', background: 'var(--white)' }}>
              <div className="flex" style={{ gap: '1.2rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--slate-100)' }}>
                <img src={property.image} alt={property.name} style={{ width: '120px', height: '100px', objectFit: 'cover', borderRadius: '12px' }} />
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--slate-400)', fontWeight: '700' }}>{property.type}</p>
                  <p style={{ fontWeight: '700' }}>{property.name}</p>
                  <div className="flex align-center" style={{ gap: '0.3rem', marginTop: '0.5rem', fontSize: '0.85rem' }}>
                    <Star size={14} fill="var(--accent)" stroke="var(--accent)" />
                    <span>{property.rating}</span>
                    <span style={{ color: 'var(--slate-400)' }}>({property.reviews} ulasan)</span>
                  </div>
                </div>
              </div>

              <h3 style={{ marginBottom: '1.5rem' }}>Rincian Harga</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div className="flex justify-between">
                  <span>{property.price} x 2 malam</span>
                  <span>Rp {(property.priceNum * 2).toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Biaya Layanan</span>
                  <span>Rp 150.000</span>
                </div>
                <div className="flex justify-between" style={{ fontWeight: '800', fontSize: '1.2rem', marginTop: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--slate-100)', color: 'var(--primary)' }}>
                  <span>Total (IDR)</span>
                  <span>Rp {(property.priceNum * 2 + 150000).toLocaleString('id-ID')}</span>
                </div>
              </div>

              <div className="flex align-center" style={{ gap: '0.5rem', marginTop: '2rem', color: 'var(--slate-400)', fontSize: '0.8rem' }}>
                <Info size={14} />
                <span>Total sudah termasuk pajak dan biaya lainnya.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
