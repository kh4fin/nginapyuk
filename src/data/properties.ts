import propApartment from '../assets/prop_apartment.png'
import propResort from '../assets/prop_resort.png'
import propCabin from '../assets/prop_cabin.png'
import propMountainVilla from '../assets/prop_mountain_villa.png'
import propPenthouse from '../assets/prop_penthouse.png'
import heroVilla from '../assets/hero_villa.png'

export interface Property {
  id: number;
  name: string;
  type: string;
  price: string;
  priceNum: number;
  rating: number;
  reviews: number;
  image: string;
  beds: number;
  baths: number;
  description: string;
  amenities: string[];
}

export const properties: Property[] = [
  {
    id: 1,
    name: 'Azure Skyline Apartment',
    type: 'Apartment',
    price: 'Rp 1.200.000',
    priceNum: 1200000,
    rating: 4.9,
    reviews: 124,
    image: propApartment,
    beds: 2,
    baths: 1,
    description: 'Nikmati pemandangan kota yang spektakuler dari lantai 25. Apartemen modern ini dilengkapi dengan perabotan mewah dan akses mudah ke pusat perbelanjaan.',
    amenities: ['WiFi Cepat', 'Kolam Renang', 'Gym', 'Parkir Gratis']
  },
  {
    id: 2,
    name: 'Crystal Waters Resort',
    type: 'Resort',
    price: 'Rp 3.500.000',
    priceNum: 3500000,
    rating: 5.0,
    reviews: 89,
    image: propResort,
    beds: 3,
    baths: 3,
    description: 'Resort mewah di tepi pantai dengan akses pribadi. Sempurna untuk liburan keluarga atau bulan madu yang romantis.',
    amenities: ['Akses Pantai', 'Sarapan Gratis', 'Spa', 'AC']
  },
  {
    id: 3,
    name: 'Pine Whisper Cabin',
    type: 'Cabin',
    price: 'Rp 1.850.000',
    priceNum: 1850000,
    rating: 4.8,
    reviews: 56,
    image: propCabin,
    beds: 2,
    baths: 2,
    description: 'Kabin kayu yang nyaman di tengah hutan pinus yang tenang. Rasakan udara segar dan suasana alam yang menenangkan.',
    amenities: ['Perapian', 'Dapur Lengkap', 'Area BBQ', 'Pet Friendly']
  },
  {
    id: 4,
    name: 'Mist Haven Mountain Villa',
    type: 'Villa',
    price: 'Rp 4.200.000',
    priceNum: 4200000,
    rating: 4.9,
    reviews: 42,
    image: propMountainVilla,
    beds: 4,
    baths: 3,
    description: 'Villa kaca modern di atas tebing gunung. Nikmati pemandangan kabut pagi dan matahari terbit langsung dari tempat tidur Anda.',
    amenities: ['Pemandangan Gunung', 'Kolam Air Hangat', 'Home Theater', 'Pelayan Pribadi']
  },
  {
    id: 5,
    name: 'Diamond Sands Penthouse',
    type: 'Apartment',
    price: 'Rp 5.500.000',
    priceNum: 5500000,
    rating: 5.0,
    reviews: 31,
    image: propPenthouse,
    beds: 3,
    baths: 4,
    description: 'Penthouse tepi pantai paling eksklusif. Dilengkapi dengan kolam renang pribadi di balkon dan interior kontemporer kelas dunia.',
    amenities: ['Kolam Pribadi', 'Smart Home', 'Akses VIP', 'Wine Cellar']
  },
  {
    id: 6,
    name: 'Emerald Garden Villa',
    type: 'Villa',
    price: 'Rp 2.750.000',
    priceNum: 2750000,
    rating: 4.7,
    reviews: 78,
    image: heroVilla,
    beds: 3,
    baths: 2,
    description: 'Villa asri dengan taman tropis yang luas. Suasana tenang yang jauh dari kebisingan kota, cocok untuk meditasi dan relaksasi.',
    amenities: ['Taman Luas', 'Dapur Outdoor', 'Gazebo', 'Yoga Deck']
  }
]
