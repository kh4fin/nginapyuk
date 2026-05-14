import { Link } from 'react-router-dom'
import type { Property } from '../data/properties'
import { Star, Bed, Bath } from 'lucide-react'

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link to={`/property/${property.id}`} className="property-card">
      <img src={property.image} alt={property.name} className="property-image" />
      <div className="property-info">
        <p className="property-type">{property.type}</p>
        <h3 className="property-name">{property.name}</h3>
        <div className="property-meta">
          <span className="flex align-center" style={{ gap: '0.4rem' }}>
            <Bed size={16} /> {property.beds} Bed
          </span>
          <span>•</span>
          <span className="flex align-center" style={{ gap: '0.4rem' }}>
            <Bath size={16} /> {property.baths} Bath
          </span>
        </div>
        <div className="property-price">
          <div className="price-value">{property.price} <span>/ malam</span></div>
          <div className="flex align-center" style={{ gap: '0.3rem', color: 'var(--accent)' }}>
            <Star size={16} fill="var(--accent)" />
            <span style={{ fontWeight: '700' }}>{property.rating}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--slate-400)' }}>({property.reviews})</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
