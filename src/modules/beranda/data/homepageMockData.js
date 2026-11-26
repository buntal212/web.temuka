import { catalogDummyProducts } from './catalogDummyData.js'

export const categories = [
  {
    label: 'Kuliner',
    value: 'Kuliner',
    icon: 'restaurant',
    tone: 'food',
    id: 'kategori-kuliner',
  },
  { label: 'Properti', value: 'Properti', icon: 'home', tone: 'property', id: 'kategori-properti' },
  {
    label: 'Kendaraan',
    value: 'Kendaraan',
    icon: 'directions_car',
    tone: 'vehicle',
    id: 'kategori-kendaraan',
  },
  {
    label: 'Laundry',
    value: 'Laundry',
    icon: 'checkroom',
    tone: 'laundry',
    id: 'kategori-laundry',
  },
  { label: 'Jasa', value: 'Jasa', icon: 'handyman', tone: 'service', id: 'kategori-jasa' },
  { label: 'Toko', value: 'Toko', icon: 'shopping_bag', tone: 'store', id: 'kategori-toko' },
  {
    label: 'Kesehatan',
    value: 'Kesehatan',
    icon: 'favorite',
    tone: 'health',
    id: 'kategori-kesehatan',
  },
  {
    label: 'Pendidikan',
    value: 'Pendidikan',
    icon: 'school',
    tone: 'education',
    id: 'kategori-pendidikan',
  },
  {
    label: 'Hobi & Hiburan',
    value: 'Hobi & Hiburan',
    icon: 'sports_esports',
    tone: 'hobby',
    id: 'kategori-hobi',
  },
  { label: 'Lainnya', value: 'Lainnya', icon: 'apps', tone: 'other', id: 'kategori-lainnya' },
]

export const recommendations = [
  ...catalogDummyProducts,
  {
    id: 'demo-1',
    category: 'Kuliner',
    name: 'Semangkuk Hangat',
    provider: 'Dapur Pagi (contoh)',
    location: 'Bandung',
    price: 'Mulai Rp18.000',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Semangkuk makanan dengan sayuran dan bahan segar',
  },
  {
    id: 'demo-2',
    category: 'Properti',
    name: 'Rumah Taman Asri',
    provider: 'Ruang Teduh (contoh)',
    location: 'Jakarta',
    price: 'Rp850 juta',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Rumah modern dengan halaman dan pepohonan',
  },
  {
    id: 'demo-3',
    category: 'Laundry',
    name: 'Laundry Rapi dan Wangi',
    provider: 'Klin Laundry (contoh)',
    location: 'Bandung',
    price: 'Mulai Rp7.000/kg',
    image:
      'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Tumpukan pakaian bersih yang tertata rapi',
  },
  {
    id: 'demo-4',
    category: 'Kendaraan',
    name: 'Skuter Urban',
    provider: 'Jalan Santai (contoh)',
    location: 'Surabaya',
    price: 'Rp22 juta',
    image:
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=82',
    imageAlt: 'Sepeda motor untuk mobilitas sehari-hari',
  },
]

export const benefits = [
  {
    number: '01',
    title: 'Cari lebih mudah',
    description: 'Mulai pencarian dari kebutuhan dan kategori yang paling dekat denganmu.',
  },
  {
    number: '02',
    title: 'Pilihan dalam satu tempat',
    description: 'Jelajahi beragam produk dan layanan dari satu portal.',
  },
  {
    number: '03',
    title: 'Pilihan beragam',
    description: 'Jelajahi berbagai kategori sesuai kebutuhanmu.',
  },
  {
    number: '04',
    title: 'Hemat waktu',
    description: 'Temukan berbagai kebutuhan tanpa berpindah-pindah aplikasi.',
  },
]

export const exploreCategories = [
  {
    title: 'Rasa yang bikin rindu',
    category: 'Kuliner',
    description: 'Temukan makanan untuk menemani harimu.',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=82',
    imageAlt: 'Sajian makanan di atas meja',
  },
  {
    title: 'Ruang untuk pulang',
    category: 'Properti',
    description: 'Lihat beragam inspirasi tempat tinggal.',
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=82',
    imageAlt: 'Bagian depan rumah dengan halaman hijau',
  },
  {
    title: 'Perjalanan lebih leluasa',
    category: 'Kendaraan',
    description: 'Jelajahi pilihan untuk perjalananmu.',
    image:
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=82',
    imageAlt: 'Kendaraan roda dua untuk bepergian',
  },
  {
    title: 'Pakaian kembali segar',
    category: 'Laundry',
    description: 'Cari layanan yang membantu rutinitas harian.',
    image:
      'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=900&q=82',
    imageAlt: 'Pakaian bersih dan tertata',
  },
]
