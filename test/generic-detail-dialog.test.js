import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  humanizeKey,
  isEmptyAttributeValue,
  classifyAttributeValue,
  cleanAttributeEntries,
} from '../src/shared/utils/attribute-helpers.js'
import { catalogDummyProducts } from '../src/modules/beranda/data/catalogDummyData.js'
import { recommendations } from '../src/modules/beranda/data/homepageMockData.js'
import { resolveSourceName } from '../src/shared/utils/source-helpers.js'
import { useCatalogSearch } from '../src/modules/beranda/composables/useCatalogSearch.js'

describe('Generic Attribute Helpers', () => {
  it('humanizeKey transforms various key naming formats into Title Case', () => {
    assert.equal(humanizeKey('tingkat_pedas'), 'Tingkat Pedas')
    assert.equal(humanizeKey('waktu_penyajian_menit'), 'Waktu Penyajian Menit')
    assert.equal(humanizeKey('bebas_plastik'), 'Bebas Plastik')
    assert.equal(humanizeKey('suhuMaksimalCelsius'), 'Suhu Maksimal Celsius')
    assert.equal(humanizeKey('luas_tanah_m2'), 'Luas Tanah M2')
    assert.equal(humanizeKey('jarak_tempuh_km'), 'Jarak Tempuh Km')
    assert.equal(humanizeKey('kebab-case-key'), 'Kebab Case Key')
    assert.equal(humanizeKey('0'), '#1')
    assert.equal(humanizeKey('1'), '#2')
    assert.equal(humanizeKey(null), '')
    assert.equal(humanizeKey(''), '')
  })

  it('isEmptyAttributeValue correctly detects empty nodes', () => {
    assert.equal(isEmptyAttributeValue(null), true)
    assert.equal(isEmptyAttributeValue(undefined), true)
    assert.equal(isEmptyAttributeValue(''), true)
    assert.equal(isEmptyAttributeValue('   '), true)
    assert.equal(isEmptyAttributeValue([]), true)
    assert.equal(isEmptyAttributeValue(['', null]), true)
    assert.equal(isEmptyAttributeValue({}), true)
    assert.equal(isEmptyAttributeValue({ a: '', b: null }), true)

    // Non-empty values
    assert.equal(isEmptyAttributeValue(0), false)
    assert.equal(isEmptyAttributeValue(false), false)
    assert.equal(isEmptyAttributeValue(true), false)
    assert.equal(isEmptyAttributeValue('Valid Text'), false)
    assert.equal(isEmptyAttributeValue(['Ayam']), false)
    assert.equal(isEmptyAttributeValue({ porsi: '1 Porsi' }), false)
  })

  it('classifyAttributeValue identifies node types accurately', () => {
    assert.equal(classifyAttributeValue(null), 'empty')
    assert.equal(classifyAttributeValue(''), 'empty')
    assert.equal(classifyAttributeValue('Pedas'), 'primitive')
    assert.equal(classifyAttributeValue(42), 'primitive')
    assert.equal(classifyAttributeValue(true), 'primitive')
    assert.equal(classifyAttributeValue(false), 'primitive')

    // Array of primitives
    assert.equal(classifyAttributeValue(['Beras', 'Ayam', 'Telur']), 'array-primitive')
    assert.equal(classifyAttributeValue([1, 2, 3]), 'array-primitive')
    assert.equal(classifyAttributeValue([true, false]), 'array-primitive')

    // Array of objects
    assert.equal(
      classifyAttributeValue([
        { nama: 'Cincau', harga: 3000 },
        { nama: 'Puding', harga: 4000 },
      ]),
      'array-object',
    )

    // Nested object
    assert.equal(classifyAttributeValue({ porsi: '1 Porsi', kalori: 500 }), 'object')
  })

  it('cleanAttributeEntries strips empty keys while preserving valid entries', () => {
    const raw = {
      porsi: '1 Porsi',
      catatan_kosong: '',
      level_pedas: 3,
      halal: true,
      non_halal: false,
      keterangan_null: null,
      komposisi: ['Ayam', 'Nasi'],
      list_kosong: [],
      sub_obj: { detail: 'Info' },
      sub_obj_kosong: { sub1: null },
    }

    const cleaned = cleanAttributeEntries(raw)
    const cleanedKeys = cleaned.map(([k]) => k)

    assert.ok(cleanedKeys.includes('porsi'))
    assert.ok(cleanedKeys.includes('level_pedas'))
    assert.ok(cleanedKeys.includes('halal'))
    assert.ok(cleanedKeys.includes('non_halal'))
    assert.ok(cleanedKeys.includes('komposisi'))
    assert.ok(cleanedKeys.includes('sub_obj'))

    assert.ok(!cleanedKeys.includes('catatan_kosong'))
    assert.ok(!cleanedKeys.includes('keterangan_null'))
    assert.ok(!cleanedKeys.includes('list_kosong'))
    assert.ok(!cleanedKeys.includes('sub_obj_kosong'))
  })
})

describe('Multi-Domain Dummy Catalog Dataset for Generic Detail Testing', () => {
  it('contains at least 9 multi-domain dummy products covering all 5 requested domains', () => {
    assert.ok(Array.isArray(catalogDummyProducts))
    assert.ok(catalogDummyProducts.length >= 9)

    const categories = new Set(catalogDummyProducts.map((p) => p.category))
    assert.ok(categories.has('Kuliner'), 'Must include Kuliner domain')
    assert.ok(categories.has('Properti'), 'Must include Properti domain')
    assert.ok(categories.has('Laundry'), 'Must include Laundry domain')
    assert.ok(categories.has('Toko'), 'Must include Retail/Toko domain')
    assert.ok(categories.has('Kendaraan'), 'Must include Otomotif/Kendaraan domain')
  })

  it('all products have consistent universal canonical fields and simulation indicators', () => {
    for (const prod of catalogDummyProducts) {
      assert.ok(prod.id, `Product ${prod.id} must have ID`)
      assert.ok(prod.code, `Product ${prod.id} must have code`)
      assert.ok(prod.name, `Product ${prod.id} must have Name`)
      assert.ok(prod.category, `Product ${prod.id} must have Category`)
      assert.ok(prod.summary, `Product ${prod.id} must have Summary`)
      assert.ok(
        typeof prod.price.amount === 'number' && prod.price.amount > 0,
        `Product ${prod.id} price amount must be positive number`,
      )
      assert.equal(prod.price.currency, 'IDR', `Product ${prod.id} currency must be IDR`)
      assert.ok(prod.image.url, `Product ${prod.id} must have Image URL`)
      assert.equal(prod.availability, 'available')
      assert.ok(prod.provider.name, `Product ${prod.id} must have provider name`)
      assert.ok(
        prod.provider.location.address,
        `Product ${prod.id} must have provider location address`,
      )
      assert.ok(prod.provider.contact.phone, `Product ${prod.id} must have provider contact phone`)
      assert.ok(prod.source.code, `Product ${prod.id} must have source code`)
      assert.equal(prod.is_simulation, true, `Product ${prod.id} must be marked as simulation`)
      assert.ok(prod.attributes, `Product ${prod.id} must have dynamic attributes`)
    }
  })

  // DOMAIN 1: KULINER (FOOD & BEVERAGES)
  describe('Domain 1: Kuliner', () => {
    it('Product 1 (Makanan) covers portion, spiciness, boolean halal, array of strings, and nested numbers', () => {
      const p1 = catalogDummyProducts.find((p) => p.id === 'sim-kuliner-1')
      assert.ok(p1)
      assert.equal(typeof p1.attributes.spesifikasi_sajian.porsi, 'string')
      assert.equal(typeof p1.attributes.spesifikasi_sajian.tingkat_kepedasan, 'string')
      assert.equal(typeof p1.attributes.spesifikasi_sajian.waktu_penyajian_menit, 'number')
      assert.equal(p1.attributes.spesifikasi_sajian.status_halal, true)
      assert.ok(Array.isArray(p1.attributes.komposisi_utama))
      assert.ok(p1.attributes.komposisi_utama.length >= 4)
      assert.equal(typeof p1.attributes.informasi_nutrisi.kalori_kkal, 'number')
      assert.equal(p1.attributes.kemasan.bebas_plastik, true)
    })

    it('Product 2 (Minuman) covers beverage size, array of objects (toppings), and nested arrays', () => {
      const p2 = catalogDummyProducts.find((p) => p.id === 'sim-kuliner-2')
      assert.ok(p2)
      assert.equal(typeof p2.attributes.karakteristik_minuman.volume_ml, 'number')
      assert.equal(p2.attributes.karakteristik_minuman.sajian_dingin, true)
      assert.ok(Array.isArray(p2.attributes.pilihan_topping))
      assert.ok(p2.attributes.pilihan_topping.length >= 2)
      assert.equal(typeof p2.attributes.pilihan_topping[0].nama, 'string')
      assert.equal(typeof p2.attributes.pilihan_topping[0].harga_tambahan, 'number')
      assert.ok(Array.isArray(p2.attributes.opsi_kustomisasi.level_gula))
    })

    it('Product 3 (Kemasan) covers net weight, booleans, nested storage, and certifications', () => {
      const p3 = catalogDummyProducts.find((p) => p.id === 'sim-kuliner-3')
      assert.ok(p3)
      assert.equal(typeof p3.attributes.informasi_kemasan.berat_bersih_gram, 'number')
      assert.equal(p3.attributes.informasi_kemasan.bebas_pengawet, true)
      assert.ok(p3.attributes.petunjuk_penyimpanan)
      assert.equal(typeof p3.attributes.petunjuk_penyimpanan.anjuran, 'string')
      assert.equal(typeof p3.attributes.petunjuk_penyimpanan.suhu_maksimal_celsius, 'number')
      assert.ok(p3.attributes.sertifikasi_dan_izin.nomor_pirt)
    })
  })

  // DOMAIN 2: PROPERTI / ASET
  describe('Domain 2: Properti / Aset', () => {
    it('Rumah Dijual covers land/building area, bedroom/bathroom count, SHM, and facilities', () => {
      const rumah = catalogDummyProducts.find((p) => p.id === 'sim-properti-1')
      assert.ok(rumah)
      assert.equal(rumah.category, 'Properti')
      assert.equal(typeof rumah.attributes.spesifikasi_bangunan.luas_tanah_m2, 'number')
      assert.equal(typeof rumah.attributes.spesifikasi_bangunan.luas_bangunan_m2, 'number')
      assert.equal(typeof rumah.attributes.spesifikasi_bangunan.kamar_tidur, 'number')
      assert.equal(rumah.attributes.legalitas_dan_dokumen.persetujuan_bangunan_gedung, true)
      assert.equal(rumah.attributes.legalitas_dan_dokumen.status_sengketa, false)
      assert.ok(Array.isArray(rumah.attributes.fasilitas_rumah))
      assert.equal(rumah.attributes.fasilitas_lingkungan.keamanan_one_gate, true)
    })

    it('Tanah Dijual covers dimension, zoning, and accessibility strings', () => {
      const tanah = catalogDummyProducts.find((p) => p.id === 'sim-properti-2')
      assert.ok(tanah)
      assert.equal(tanah.category, 'Properti')
      assert.equal(typeof tanah.attributes.dimensi_dan_luas.luas_tanah_m2, 'number')
      assert.equal(typeof tanah.attributes.dimensi_dan_luas.lebar_depan_meter, 'number')
      assert.equal(tanah.attributes.legalitas_dan_zonasi.status_siap_balik_nama, true)
      assert.ok(Array.isArray(tanah.attributes.sarana_dan_aksesibilitas))
    })
  })

  // DOMAIN 3: LAUNDRY
  describe('Domain 3: Laundry', () => {
    it('Cuci Kiloan covers minimum weight, turnaround hours, and perfume aroma options (array of objects)', () => {
      const laundry1 = catalogDummyProducts.find((p) => p.id === 'sim-laundry-1')
      assert.ok(laundry1)
      assert.equal(laundry1.category, 'Laundry')
      assert.equal(typeof laundry1.attributes.ketentuan_layanan.minimal_berat_kg, 'number')
      assert.equal(typeof laundry1.attributes.ketentuan_layanan.estimasi_selesai_jam, 'number')
      assert.equal(laundry1.attributes.ketentuan_layanan.layanan_antar_jemput, true)
      assert.ok(Array.isArray(laundry1.attributes.tahapan_pengerjaan))

      // Array of objects (aroma perfumes)
      assert.ok(Array.isArray(laundry1.attributes.pilihan_aroma_parfum))
      assert.ok(laundry1.attributes.pilihan_aroma_parfum.length >= 3)
      assert.equal(typeof laundry1.attributes.pilihan_aroma_parfum[0].nama, 'string')
      assert.equal(typeof laundry1.attributes.pilihan_aroma_parfum[0].ketahanan_hari, 'number')
      assert.equal(laundry1.attributes.garansi_dan_keamanan.asuransi_kehilangan_pakaian, true)
    })

    it('Cuci Sepatu covers treatment specs, supported materials, and add-on services (array of objects)', () => {
      const laundry2 = catalogDummyProducts.find((p) => p.id === 'sim-laundry-2')
      assert.ok(laundry2)
      assert.equal(laundry2.category, 'Laundry')
      assert.equal(
        typeof laundry2.attributes.spesifikasi_treatment.estimasi_pengerjaan_hari,
        'number',
      )
      assert.equal(laundry2.attributes.spesifikasi_treatment.formula_pembersih_organik, true)
      assert.ok(Array.isArray(laundry2.attributes.material_yang_didukung))

      // Array of objects (add-ons)
      assert.ok(Array.isArray(laundry2.attributes.layanan_tambahan_opsional))
      assert.ok(laundry2.attributes.layanan_tambahan_opsional.length >= 2)
      assert.equal(typeof laundry2.attributes.layanan_tambahan_opsional[0].nama, 'string')
      assert.equal(typeof laundry2.attributes.layanan_tambahan_opsional[0].biaya_tambahan, 'number')
      assert.equal(laundry2.attributes.jaminan_keamanan.bebas_luntur_warna, true)
    })
  })

  // DOMAIN 4: RETAIL (SKINCARE / KOSMETIK)
  describe('Domain 4: Retail (Skincare / Kosmetik)', () => {
    it('Skincare Serum covers volume ml, target skin types, active ingredients (array of objects), and claims', () => {
      const skincare = catalogDummyProducts.find((p) => p.id === 'sim-retail-1')
      assert.ok(skincare)
      assert.equal(skincare.category, 'Toko')
      assert.equal(typeof skincare.attributes.informasi_produk.volume_bersih_ml, 'number')
      assert.ok(Array.isArray(skincare.attributes.informasi_produk.target_jenis_kulit))

      // Array of objects (active ingredients)
      assert.ok(Array.isArray(skincare.attributes.kandungan_aktif_utama))
      assert.ok(skincare.attributes.kandungan_aktif_utama.length >= 3)
      assert.equal(typeof skincare.attributes.kandungan_aktif_utama[0].bahan, 'string')
      assert.equal(typeof skincare.attributes.kandungan_aktif_utama[0].konsentrasi, 'string')
      assert.equal(typeof skincare.attributes.kandungan_aktif_utama[0].fungsi_utama, 'string')

      assert.equal(skincare.attributes.klaim_keamanan_kulit.uji_dermatologi, true)
      assert.equal(skincare.attributes.klaim_keamanan_kulit.non_comedogenic, true)
      assert.equal(skincare.attributes.klaim_keamanan_kulit.bebas_alkohol, true)
      assert.ok(skincare.attributes.legalitas_dan_sertifikasi.nomor_bpom_simulasi)
    })
  })

  // DOMAIN 5: OTOMOTIF (MOBIL BEKAS)
  describe('Domain 5: Otomotif (Mobil Bekas)', () => {
    it('Mobil Bekas covers year, transmission, mileage, engine capacity, inspection results, and documents', () => {
      const mobil = catalogDummyProducts.find((p) => p.id === 'sim-otomotif-1')
      assert.ok(mobil)
      assert.equal(mobil.category, 'Kendaraan')
      assert.equal(typeof mobil.attributes.spesifikasi_kendaraan.tahun_perakitan, 'number')
      assert.equal(typeof mobil.attributes.spesifikasi_kendaraan.jarak_tempuh_km, 'number')
      assert.equal(typeof mobil.attributes.spesifikasi_kendaraan.kapasitas_mesin_cc, 'number')
      assert.equal(mobil.attributes.kelengkapan_surat_dan_dokumen.bpkb_dan_faktur_asli, true)
      assert.equal(mobil.attributes.kelengkapan_surat_dan_dokumen.kepemilikan_tangan_pertama, true)

      // 160-point inspection
      assert.equal(mobil.attributes.hasil_inspeksi_160_titik.mesin_kering_bebas_rembesan_oli, true)
      assert.equal(mobil.attributes.hasil_inspeksi_160_titik.struktur_rangka_bebas_benturan, true)
      assert.equal(mobil.attributes.hasil_inspeksi_160_titik.bebas_indikasi_terendam_banjir, true)
      assert.equal(
        typeof mobil.attributes.hasil_inspeksi_160_titik.ketebalan_ban_depan_belakang_persen,
        'number',
      )

      assert.ok(Array.isArray(mobil.attributes.fitur_dan_aksesoris))
    })
  })

  describe('Integration and Isolation Verification', () => {
    it('resolveSourceName correctly resolves retail and otomotif sources', () => {
      assert.equal(resolveSourceName('retail'), 'Retail Store')
      assert.equal(resolveSourceName('otomotif'), 'Otomotif & Kendaraan')
      assert.equal(resolveSourceName('larissama'), 'Larissama F&B')
      assert.equal(resolveSourceName('aset'), 'Aset & Properti')
      assert.equal(resolveSourceName('laundry'), 'Laundry')
    })

    it('recommendations array in homepageMockData includes all multi-domain products', () => {
      assert.ok(recommendations.length >= 9)
      const dummyIds = catalogDummyProducts.map((p) => p.id)
      for (const id of dummyIds) {
        assert.ok(
          recommendations.some((r) => r.id === id),
          `recommendations should contain dummy product ${id}`,
        )
      }
    })

    it('useCatalogSearch remains completely isolated from dummy data (searchResults is strictly empty initially)', () => {
      const search = useCatalogSearch()
      assert.equal(search.searchResults.value.length, 0)
      assert.equal(search.hasSearched.value, false)
    })
  })
})
