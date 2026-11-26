/**
 * Dummy catalog dataset for prototype testing of Generic Product Detail & Dynamic Attributes.
 *
 * NOTE: This is purely simulation/test data for UI verification.
 * It is kept separate from live SSE search streams and backend responses.
 */

export const catalogDummyProducts = [
  {
    id: 'sim-kuliner-1',
    code: 'LRS-MNU-001',
    name: 'Nasi Ayam Geprek Sambal Korek',
    category: 'Kuliner',
    summary:
      'Ayam goreng tepung krispi dengan racikan bumbu khas, digeprek dengan cabai rawit pedas segar, disajikan lengkap bersama nasi putih hangat dan lalapan kemangi.',
    price: {
      amount: 22000,
      currency: 'IDR',
    },
    image: {
      url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1000&q=82',
    },
    availability: 'available',
    provider: {
      id: 'p-101',
      code: 'WRG-001',
      name: 'Warung Bu Barokah (Simulasi)',
      contact: {
        phone: '081234567890',
        whatsapp: '081234567890',
      },
      location: {
        address: 'Jl. Kaliurang KM 5.2, Sleman, DI Yogyakarta',
        latitude: -7.7582,
        longitude: 110.3785,
      },
    },
    source: {
      code: 'larissama',
      name: 'Larissama F&B',
    },
    is_simulation: true,
    simulation_badge: 'Simulasi Katalog Kuliner',
    attributes: {
      spesifikasi_sajian: {
        porsi: '1 Porsi Standar (Dewasa)',
        tingkat_kepedasan: 'Level 3 (Pedas Mantap)',
        suhu_sajian: 'Hangat / Segar Digeprek',
        waktu_penyajian_menit: 15,
        status_halal: true,
      },
      komposisi_utama: [
        'Beras Putih Pulen',
        'Daging Ayam Marinasi Crispy',
        'Cabai Rawit Merah Segar',
        'Bawang Putih',
        'Minyak Nabati',
        'Lalapan Mentimun & Kemangi',
      ],
      informasi_nutrisi: {
        kalori_kkal: 620,
        protein_gram: 35,
        karbohidrat_gram: 78,
        lemak_gram: 20,
      },
      kemasan: {
        wadah: 'Kotak Kertas Kraft Ramah Lingkungan',
        sendok_garpu: 'Kayu Sekali Pakai',
        bebas_plastik: true,
      },
    },
  },

  {
    id: 'sim-kuliner-2',
    code: 'LRS-MNU-002',
    name: 'Es Kopi Susu Gula Aren Asli',
    category: 'Kuliner',
    summary:
      'Perpaduan mantap double espresso biji kopi arabika lokal dengan susu segar pasteurisasi dan manis legit sirup gula aren murni.',
    price: {
      amount: 18000,
      currency: 'IDR',
    },
    image: {
      url: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1000&q=82',
    },
    availability: 'available',
    provider: {
      id: 'p-102',
      code: 'KOP-002',
      name: 'Kedai Kopi Sudut Temu (Simulasi)',
      contact: {
        phone: '081398765432',
        whatsapp: '081398765432',
      },
      location: {
        address: 'Jl. Gejayan No. 28, Depok, Sleman',
        latitude: -7.765,
        longitude: 110.389,
      },
    },
    source: {
      code: 'larissama',
      name: 'Larissama F&B',
    },
    is_simulation: true,
    simulation_badge: 'Simulasi Katalog Minuman',
    attributes: {
      karakteristik_minuman: {
        ukuran: 'Regular (350 ml)',
        volume_ml: 350,
        kadar_kafein_mg: 85,
        sajian_dingin: true,
        roast_level: 'Medium Dark',
      },
      bahan_dasar: [
        'Biji Kopi Arabika Temanggung',
        'Susu Sapi Segar Murni',
        'Sirup Gula Aren Organik',
        'Es Batu Kristal Higienis',
      ],
      pilihan_topping: [
        {
          nama: 'Jelly Cincau Hitam',
          harga_tambahan: 3000,
          kalori: 35,
        },
        {
          nama: 'Espresso Shot Tambahan',
          harga_tambahan: 5000,
          kalori: 5,
        },
        {
          nama: 'Puding Karamel Lembut',
          harga_tambahan: 4000,
          kalori: 60,
        },
      ],
      opsi_kustomisasi: {
        level_gula: ['Normal (100%)', 'Sedang (70%)', 'Sedikit (50%)', 'Tanpa Gula (0%)'],
        banyak_es: ['Normal Ice', 'Less Ice', 'No Ice'],
      },
    },
  },

  {
    id: 'sim-kuliner-3',
    code: 'LRS-MNU-003',
    name: 'Keripik Tempe Sagu Oven Gurih',
    category: 'Kuliner',
    summary:
      'Keripik tempe sagu olahan kedelai lokal non-GMO, diiris tipis renyah dan dipanggang oven dengan racikan rempah bawang putih tanpa tambahan MSG buatan.',
    price: {
      amount: 25000,
      currency: 'IDR',
    },
    image: {
      url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1000&q=82',
    },
    availability: 'available',
    provider: {
      id: 'p-103',
      code: 'OLE-003',
      name: 'Oleh-Oleh Tradisi Nusantara (Simulasi)',
      contact: {
        phone: '081543219876',
        whatsapp: '081543219876',
      },
      location: {
        address: 'Jl. Malioboro No. 45, Gedongtengen, Kota Yogyakarta',
        latitude: -7.7925,
        longitude: 110.3658,
      },
    },
    source: {
      code: 'larissama',
      name: 'Larissama F&B',
    },
    is_simulation: true,
    simulation_badge: 'Simulasi Makanan Kemasan',
    attributes: {
      informasi_kemasan: {
        berat_bersih_gram: 250,
        masa_simpan_bulan: 6,
        bebas_pengawet: true,
        bebas_msg_sintetik: true,
      },
      komposisi: [
        'Kedelai Lokal Pilihan',
        'Tepung Sagu Berkualitas',
        'Bawang Putih',
        'Garam Laut Alami',
        'Minyak Kelapa Sehat',
      ],
      petunjuk_penyimpanan: {
        anjuran: 'Simpan di tempat kering dan sejuk, hindarkan dari terik matahari langsung.',
        suhu_maksimal_celsius: 28,
        kebutuhan_toples_kedap: true,
      },
      sertifikasi_dan_izin: {
        nomor_pirt: 'P-IRT 215340401089-28',
        sertifikat_halal: 'ID3411000023456',
        standar_mutu: 'SNI Biskuit & Keripik',
      },
    },
  },
]
