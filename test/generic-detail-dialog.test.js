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

describe('Generic Attribute Helpers', () => {
  it('humanizeKey transforms various key naming formats into Title Case', () => {
    assert.equal(humanizeKey('tingkat_pedas'), 'Tingkat Pedas')
    assert.equal(humanizeKey('waktu_penyajian_menit'), 'Waktu Penyajian Menit')
    assert.equal(humanizeKey('bebas_plastik'), 'Bebas Plastik')
    assert.equal(humanizeKey('suhuMaksimalCelsius'), 'Suhu Maksimal Celsius')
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

describe('Dummy Catalog Products for Prototype Verification', () => {
  it('contains at least 3 distinct culinary dummy products with rich attributes', () => {
    assert.ok(Array.isArray(catalogDummyProducts))
    assert.ok(catalogDummyProducts.length >= 3)
  })

  it('all dummy products have universal canonical fields and simulation indicator', () => {
    for (const prod of catalogDummyProducts) {
      assert.ok(prod.id, 'Must have ID')
      assert.ok(prod.name, 'Must have Name')
      assert.ok(prod.category, 'Must have Category')
      assert.ok(prod.summary, 'Must have Summary')
      assert.ok(typeof prod.price.amount === 'number', 'Price amount must be number')
      assert.equal(prod.price.currency, 'IDR', 'Currency must be IDR')
      assert.ok(prod.image.url, 'Must have Image URL')
      assert.equal(prod.availability, 'available')
      assert.ok(prod.provider.name, 'Must have provider name')
      assert.ok(prod.provider.location.address, 'Must have provider location address')
      assert.ok(prod.provider.contact.phone, 'Must have provider contact')
      assert.ok(prod.source.code, 'Must have source code')
      assert.equal(prod.is_simulation, true, 'Must be marked as simulation')
      assert.ok(prod.attributes, 'Must have dynamic attributes')
    }
  })

  it('Product 1 (Makanan) covers portion, spiciness, boolean halal, array of strings, and nested numbers', () => {
    const p1 = catalogDummyProducts[0]
    assert.equal(p1.id, 'sim-kuliner-1')
    assert.ok(p1.attributes.spesifikasi_sajian)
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
    const p2 = catalogDummyProducts[1]
    assert.equal(p2.id, 'sim-kuliner-2')
    assert.equal(typeof p2.attributes.karakteristik_minuman.volume_ml, 'number')
    assert.equal(p2.attributes.karakteristik_minuman.sajian_dingin, true)

    // Array of objects (toppings)
    assert.ok(Array.isArray(p2.attributes.pilihan_topping))
    assert.ok(p2.attributes.pilihan_topping.length >= 2)
    assert.equal(typeof p2.attributes.pilihan_topping[0].nama, 'string')
    assert.equal(typeof p2.attributes.pilihan_topping[0].harga_tambahan, 'number')

    // Nested object containing array of strings
    assert.ok(Array.isArray(p2.attributes.opsi_kustomisasi.level_gula))
  })

  it('Product 3 (Kemasan) covers net weight, booleans, nested storage, and certifications', () => {
    const p3 = catalogDummyProducts[2]
    assert.equal(p3.id, 'sim-kuliner-3')
    assert.equal(typeof p3.attributes.informasi_kemasan.berat_bersih_gram, 'number')
    assert.equal(p3.attributes.informasi_kemasan.bebas_pengawet, true)
    assert.ok(p3.attributes.petunjuk_penyimpanan)
    assert.equal(typeof p3.attributes.petunjuk_penyimpanan.anjuran, 'string')
    assert.equal(typeof p3.attributes.petunjuk_penyimpanan.suhu_maksimal_celsius, 'number')
    assert.ok(p3.attributes.sertifikasi_dan_izin.nomor_pirt)
  })

  it('recommendations array in homepageMockData includes catalogDummyProducts without breaking existing demos', () => {
    assert.ok(recommendations.length >= 7)
    const dummyIds = catalogDummyProducts.map((p) => p.id)
    for (const id of dummyIds) {
      assert.ok(
        recommendations.some((r) => r.id === id),
        `recommendations should contain dummy product ${id}`,
      )
    }
  })
})
