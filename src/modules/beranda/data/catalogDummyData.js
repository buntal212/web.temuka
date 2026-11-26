/**
 * Multi-domain dummy catalog dataset for prototype testing of Generic Product Detail & Dynamic Attributes.
 *
 * NOTE: This is purely simulation/test data for UI verification.
 * It is kept strictly separate from live SSE search streams and backend responses.
 *
 * Domains covered:
 * 1. Kuliner (Makanan, Minuman, Makanan Kemasan)
 * 2. Properti / Aset (Rumah Dijual, Tanah Dijual)
 * 3. Laundry (Cuci Pakaian Kiloan, Cuci Sepatu)
 * 4. Retail (Produk Skincare / Kosmetik)
 * 5. Otomotif (Mobil Bekas)
 */

export const catalogDummyProducts = [
  // ==========================================
  // DOMAIN 1: KULINER (FOOD & BEVERAGES)
  // ==========================================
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

  // ==========================================
  // DOMAIN 2: PROPERTI / ASET (PROPERTY & REAL ESTATE)
  // ==========================================
  {
    id: 'sim-properti-1',
    code: 'AST-RMH-001',
    name: 'Rumah Modern Minimalis 2 Lantai Cluster Asri',
    category: 'Properti',
    summary:
      'Rumah siap huni dalam cluster asri dengan keamanan 24 jam, jalan lingkungan lebar 7 meter, taman keluarga, instalasi listrik bawah tanah, dan lokasi bebas banjir.',
    price: {
      amount: 875000000,
      currency: 'IDR',
    },
    image: {
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=82',
    },
    availability: 'available',
    provider: {
      id: 'p-201',
      code: 'PRP-001',
      name: 'Griya Sentosa Properti (Simulasi)',
      contact: {
        phone: '081223344556',
        whatsapp: '081223344556',
      },
      location: {
        address: 'Jl. Palagan Tentara Pelajar KM 9, Sariharjo, Ngaglik, Sleman',
        latitude: -7.7125,
        longitude: 110.3814,
      },
    },
    source: {
      code: 'aset',
      name: 'Aset & Properti',
    },
    is_simulation: true,
    simulation_badge: 'Simulasi Rumah Dijual',
    attributes: {
      spesifikasi_bangunan: {
        luas_tanah_m2: 120,
        luas_bangunan_m2: 95,
        jumlah_lantai: 2,
        kamar_tidur: 3,
        kamar_mandi: 2,
        daya_listrik_va: 2200,
        sumber_air: 'Sumur Bor + Pompa Otomatis',
        arah_hadap: 'Utara',
      },
      legalitas_dan_dokumen: {
        jenis_sertifikat: 'SHM (Sertifikat Hak Milik)',
        persetujuan_bangunan_gedung: true,
        pbb_tahunan_lunas: true,
        status_sengketa: false,
      },
      fasilitas_rumah: [
        'Carport Kanopi 2 Mobil',
        'Taman Terbuka Depan & Belakang',
        'Balkon Luar Lantai Atas',
        'Dapur Semi-Outdoor Lengkap Wastafel',
        'Ruang Cuci & Jemur Terpisah',
      ],
      fasilitas_lingkungan: {
        keamanan_one_gate: true,
        cctv_pos_satpam: true,
        lebar_jalan_paving_meter: 7,
        dekat_kampus_dan_rs: true,
      },
    },
  },

  {
    id: 'sim-properti-2',
    code: 'AST-TNH-002',
    name: 'Tanah Pekarangan Datar Siap Bangun Dekat Ringroad',
    category: 'Properti',
    summary:
      'Tanah pekarangan kavling persegi siap bangun di kawasan berkembang, akses mobil berpapasan lancar, cocok untuk hunian pribadi, kos eksklusif, maupun investasi.',
    price: {
      amount: 450000000,
      currency: 'IDR',
    },
    image: {
      url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=82',
    },
    availability: 'available',
    provider: {
      id: 'p-202',
      code: 'PRP-002',
      name: 'Kavling Makmur Sejahtera (Simulasi)',
      contact: {
        phone: '081334455667',
        whatsapp: '081334455667',
      },
      location: {
        address: 'Jl. Monjali, Sinduadi, Mlati, Sleman',
        latitude: -7.7452,
        longitude: 110.3681,
      },
    },
    source: {
      code: 'aset',
      name: 'Aset & Properti',
    },
    is_simulation: true,
    simulation_badge: 'Simulasi Tanah Dijual',
    attributes: {
      dimensi_dan_luas: {
        luas_tanah_m2: 150,
        lebar_depan_meter: 10,
        panjang_kavling_meter: 15,
        kontur_tanah: 'Datar Padat Siap Bangun',
        jenis_tanah: 'Pekarangan Kering',
      },
      legalitas_dan_zonasi: {
        jenis_sertifikat: 'SHM Pekarangan',
        zonasi_wilayah: 'Kuning (Pemukiman Perumahan)',
        status_siap_balik_nama: true,
        bebas_sengketa_waris: true,
      },
      sarana_dan_aksesibilitas: [
        'Akses Jalan Aspal Mobil Papasan',
        'Jaringan Listrik PLN & Air Bersih Siap Pasang',
        'Radius 5 Menit ke Jalan Utama Ringroad',
        'Lingkungan Asri Bebas Banjir',
      ],
    },
  },

  // ==========================================
  // DOMAIN 3: LAUNDRY (FABRIC & SHOE CARE)
  // ==========================================
  {
    id: 'sim-laundry-1',
    code: 'LND-KIL-001',
    name: 'Cuci Komplit Reguler Pakaian Kiloan',
    category: 'Laundry',
    summary:
      'Layanan cuci bersih higienis, pengeringan mesin tertutup, setrika uap rapi, dan pewangian tahan lama dengan garansi pakaian tidak dicampur.',
    price: {
      amount: 8000,
      currency: 'IDR',
    },
    image: {
      url: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1000&q=82',
    },
    availability: 'available',
    provider: {
      id: 'p-301',
      code: 'LND-001',
      name: 'Klin Laundry Kilat (Simulasi)',
      contact: {
        phone: '081987654321',
        whatsapp: '081987654321',
      },
      location: {
        address: 'Jl. Seturan Raya No. 15, Caturtunggal, Depok, Sleman',
        latitude: -7.7712,
        longitude: 110.4128,
      },
    },
    source: {
      code: 'laundry',
      name: 'Laundry',
    },
    is_simulation: true,
    simulation_badge: 'Simulasi Cuci Kiloan',
    attributes: {
      ketentuan_layanan: {
        minimal_berat_kg: 3,
        estimasi_selesai_jam: 48,
        satuan_harga: 'Per Kilogram Pakaian',
        layanan_antar_jemput: true,
      },
      tahapan_pengerjaan: [
        'Pemisahan Warna dan Jenis Serat Pakaian',
        'Pencucian Deterjen Khusus Anti-Bakteri',
        'Pengeringan Mesin Gas Suhu Terjaga',
        'Setrika Uap Boiler Tidak Mengilap',
        'Pengemasan Plastik Rapi Segel Rapat',
      ],
      pilihan_aroma_parfum: [
        {
          nama: 'Sakura Floral Blossom',
          ketahanan_hari: 7,
          karakter_aroma: 'Lembut & Elegan',
        },
        {
          nama: 'Ocean Fresh Breeze',
          ketahanan_hari: 10,
          karakter_aroma: 'Segar Berenergi',
        },
        {
          nama: 'Sweet Vanilla Lavender',
          ketahanan_hari: 7,
          karakter_aroma: 'Manis Menenangkan',
        },
      ],
      garansi_dan_keamanan: {
        garansi_cuci_ulang_jika_kusut: true,
        asuransi_kehilangan_pakaian: true,
        sistem_satu_pelanggan_satu_mesin: true,
      },
    },
  },

  {
    id: 'sim-laundry-2',
    code: 'LND-SPT-002',
    name: 'Deep Cleaning & Treatment Sepatu Sneakers',
    category: 'Laundry',
    summary:
      'Perawatan premium pembersihan noda menyeluruh pada upper, midsole, outsole, insole, dan tali sepatu dengan formula ramah material dan pengeringan natural.',
    price: {
      amount: 35000,
      currency: 'IDR',
    },
    image: {
      url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=82',
    },
    availability: 'available',
    provider: {
      id: 'p-302',
      code: 'LND-002',
      name: 'ShoeCare Studio Express (Simulasi)',
      contact: {
        phone: '081778899001',
        whatsapp: '081778899001',
      },
      location: {
        address: 'Jl. Sagan Kidul No. 12, Terban, Gondokusuman, Kota Yogyakarta',
        latitude: -7.7815,
        longitude: 110.3772,
      },
    },
    source: {
      code: 'laundry',
      name: 'Laundry',
    },
    is_simulation: true,
    simulation_badge: 'Simulasi Cuci Sepatu',
    attributes: {
      spesifikasi_treatment: {
        estimasi_pengerjaan_hari: 3,
        metode_pengeringan: 'Natural Drying (Tanpa Terik Matahari Langsung)',
        formula_pembersih_organik: true,
        semprotan_anti_bakteri_dan_jamur: true,
      },
      material_yang_didukung: [
        'Kanvas & Katun (Canvas)',
        'Kulit Sintetis & Asli (Leather)',
        'Mesh & Rajut (Knit)',
        'Suede & Nubuck Pilihan',
      ],
      layanan_tambahan_opsional: [
        {
          nama: 'Unyellowing Sol Menguning',
          biaya_tambahan: 20000,
          estimasi_tambah_hari: 1,
        },
        {
          nama: 'Reglue Lem Sol Terlepas Sebagian',
          biaya_tambahan: 25000,
          estimasi_tambah_hari: 2,
        },
        {
          nama: 'Waterproof Nano Coating Shield',
          biaya_tambahan: 15000,
          estimasi_tambah_hari: 0,
        },
      ],
      jaminan_keamanan: {
        bebas_luntur_warna: true,
        jaminan_bentuk_dan_sol_tidak_rusak: true,
      },
    },
  },

  // ==========================================
  // DOMAIN 4: RETAIL (SKINCARE & BEAUTY)
  // ==========================================
  {
    id: 'sim-retail-1',
    code: 'RTL-SKN-001',
    name: 'Serum Niacinamide 10% + Zinc Glowing Face',
    category: 'Toko',
    summary:
      'Serum wajah harian bertekstur gel ringan mudah meresap, dirancang untuk menyamarkan noda hitam, mencerahkan warna kulit kusam, dan mengontrol produksi minyak berlebih.',
    price: {
      amount: 115000,
      currency: 'IDR',
    },
    image: {
      url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=82',
    },
    availability: 'available',
    provider: {
      id: 'p-401',
      code: 'BEA-001',
      name: 'Nusantara Glow Beauty (Simulasi)',
      contact: {
        phone: '081299887766',
        whatsapp: '081299887766',
      },
      location: {
        address: 'Mall Malioboro Lantai 1 Unit 22, Danurejan, Kota Yogyakarta',
        latitude: -7.7918,
        longitude: 110.3662,
      },
    },
    source: {
      code: 'retail',
      name: 'Retail Store',
    },
    is_simulation: true,
    simulation_badge: 'Simulasi Produk Kosmetik',
    attributes: {
      informasi_produk: {
        volume_bersih_ml: 30,
        tekstur_sediaan: 'Cair / Watery Gel Serum',
        waktu_penggunaan: 'Pagi & Malam Hari',
        masa_simpan_setelah_buka_bulan: 12,
        target_jenis_kulit: [
          'Semua Jenis Kulit',
          'Kulit Berminyak & Kombinasi',
          'Kulit Kusam dan Hiperpigmentasi',
        ],
      },
      kandungan_aktif_utama: [
        {
          bahan: 'Niacinamide (Vitamin B3)',
          konsentrasi: '10%',
          fungsi_utama: 'Mencerahkan flek hitam dan meratakan warna kulit',
        },
        {
          bahan: 'Zinc PCA',
          konsentrasi: '1%',
          fungsi_utama: 'Mengontrol sebum dan meredakan kemerahan jerawat',
        },
        {
          bahan: 'Multi-Molecule Hyaluronic Acid',
          konsentrasi: '1%',
          fungsi_utama: 'Mengunci kelembapan alami skin barrier',
        },
      ],
      klaim_keamanan_kulit: {
        uji_dermatologi: true,
        non_comedogenic: true,
        bebas_alkohol: true,
        bebas_pewangi_sintetis: true,
        ramah_kulit_sensitif: true,
      },
      legalitas_dan_sertifikasi: {
        nomor_bpom_simulasi: 'NA18221901234 (Simulasi)',
        sertifikat_halal: 'ID0011000045678',
        standar_cara_pembuatan: 'CPKB (Cara Pembuatan Kosmetika yang Baik)',
      },
    },
  },

  // ==========================================
  // DOMAIN 5: OTOMOTIF (VEHICLES & AUTOMOTIVE)
  // ==========================================
  {
    id: 'sim-otomotif-1',
    code: 'OTO-MBL-001',
    name: 'Hatchback Urban Sport 1.5 AT 2021 Putih Mutiara',
    category: 'Kendaraan',
    summary:
      'Mobil hatchback sporty kondisi sangat prima tangan pertama dari baru, servis berkala tercatat di bengkel resmi, interior bersih wangi, kaki-kaki senyap siap pakai.',
    price: {
      amount: 215000000,
      currency: 'IDR',
    },
    image: {
      url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=82',
    },
    availability: 'available',
    provider: {
      id: 'p-501',
      code: 'GAR-001',
      name: 'Garasi Mobil Berkah (Simulasi)',
      contact: {
        phone: '081388776655',
        whatsapp: '081388776655',
      },
      location: {
        address: 'Jl. Magelang KM 6.5, Sinduadi, Mlati, Sleman',
        latitude: -7.7384,
        longitude: 110.3621,
      },
    },
    source: {
      code: 'otomotif',
      name: 'Otomotif & Kendaraan',
    },
    is_simulation: true,
    simulation_badge: 'Simulasi Bursa Mobil',
    attributes: {
      spesifikasi_kendaraan: {
        tahun_perakitan: 2021,
        transmisi: 'Otomatis CVT 7-Percepatan',
        jarak_tempuh_km: 38500,
        kapasitas_mesin_cc: 1498,
        warna: 'Putih Mutiara (Pearl White)',
        bahan_bakar: 'Bensin (Minimal RON 92)',
        jumlah_kursi: 5,
      },
      kelengkapan_surat_dan_dokumen: {
        bpkb_dan_faktur_asli: true,
        stnk_asli_atas_nama_pribadi: true,
        pajak_tahunan_hidup: true,
        masa_berlaku_stnk_hingga: 'November 2026',
        kota_plat_nomor: 'Plat AB (Sleman / Yogyakarta)',
        kepemilikan_tangan_pertama: true,
      },
      hasil_inspeksi_160_titik: {
        mesin_kering_bebas_rembesan_oli: true,
        struktur_rangka_bebas_benturan: true,
        bebas_indikasi_terendam_banjir: true,
        ketebalan_ban_depan_belakang_persen: 85,
        kinerja_ac_dingin_optimal: true,
      },
      fitur_dan_aksesoris: [
        'Smart Keyless Entry & Tombol Start/Stop',
        'Head Unit Layar Sentuh dengan Apple CarPlay & Android Auto',
        'Kamera Parkir Mundur + Sensor Parkir 4 Titik',
        'Dual SRS Airbag & Rem ABS + EBD + Brake Assist',
        'Kaca Film Penuh Tolak Panas Berkualitas',
        'Buku Manual & Kunci Serep Lengkap',
      ],
    },
  },
]
