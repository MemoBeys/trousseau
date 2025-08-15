import { PrismaClient } from '@prisma/client'
import { slugify } from '../lib/slug'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Kategorileri oluştur
  const categories = [
    { name: 'Mutfak', products: [
      'Kahve Makinesi (Filtre)', 'Türk Kahve Makinesi', 'Çay Makinesi', 'Kettle', 'Blender Seti', 
      'El Blender', 'Mikser', 'Mutfak Şefi', 'Tost Makinesi', 'Meyve Sıkacağı', 'Airfryer', 
      'Bıçak Seti', 'Doğrama Tahtası', 'Rende', 'Mutfak Makası', 'Merdane', 'Süzgeç (Büyük)', 
      'Süzgeç (Küçük)', 'Kevgir', 'Spatula (Silikon)', 'Çırpıcı (Tel)', 'Hamur Fırçası', 
      'Ölçü Kapları Seti', 'Ölçü Kaşıkları Seti', 'Limon Sıkacağı', 'Sarımsak Ezici', 
      'Açacak (Konserve/Şişe)', 'Soyacak', 'Mutfak Termometresi', 'Kıyma Tahtası (Et)', 
      'Kıyma Tahtası (Sebze)', 'Tencere Seti (Çelik)', 'Tava (28 cm)', 'Döküm Tava', 
      'Granit Tencere', 'Düdüklü Tencere', 'Sahan', 'Wok Tava', 'Fırın Tepsisi', 'Kek Kalıbı', 
      'Borcam Seti', 'Isıya Dayanıklı Cam Kap', 'Fırın Izgarası', 'Tart Kalıbı', 'Muffin Kalıbı', 
      'Pizza Tepsisi', 'Yemek Takımı (24 Parça)', 'Kahvaltı Takımı', 'Çatal-Bıçak-Kaşık Takımı', 
      'Su Bardağı Seti', 'Meşrubat Bardağı Seti', 'Şarap Kadehi Seti', 'Çay Bardağı & Tabağı Seti', 
      'Fincan Takımı (6 Kişilik)', 'Kase Seti', 'Servis Tabağı', 'Sunum Tahtası', 'Sosluk', 
      'Şekerlik', 'Tuzluk-Biberlik', 'Peçetelik', 'Saklama Kabı (Cam) Set', 'Saklama Kabı (Plastik) Set', 
      'Vakumlu Poşet Seti', 'Baharatlık Seti', 'Yağlık-Sirkelik', 'Ekmek Kutusu', 'Termos (1L)', 
      'Matara', 'Buzluk Kalıbı', 'Kavanoz (Cam) Set'
    ]},
    { name: 'Büyük Beyaz Eşya', products: [
      'Buzdolabı', 'Bulaşık Makinesi', 'Çamaşır Makinesi', 'Kurutma Makinesi', 'Fırın (Ankastre)', 
      'Ocak (Ankastre)', 'Ankastre Set (Fırın+Ocak+Davlumbaz)', 'Derin Dondurucu'
    ]},
    { name: 'Elektronik & Ev Aletleri', products: [
      'Ütü', 'Ütü Masası', 'Süpürge (Dikey)', 'Süpürge (Robot)', 'Süpürge (Toz Torbalı)', 
      'Hava Temizleyici', 'Nem Giderici', 'Vantilatör', 'Televizyon', 'Klima (Split)', 
      'Bilgisayar Kasa', 'Monitör', 'Klavye', 'Mouse', 'Kulaklık'
    ]},
    { name: 'Banyo', products: [
      'Havlu Seti (El+Yüz)', 'Banyo Havlusu', 'Paspas Seti', 'Banyo Aksesuar Seti', 'Sabunluk', 
      'Diş Fırçalık', 'Çöp Kovası (Banyo)', 'Klozet Fırçası', 'Askı'
    ]},
    { name: 'Yatak Odası', products: [
      'Nevresim Takımı (Çift Kişilik)', 'Yorgan (Çift Kişilik)', 'Yastık (Çift)', 'Battaniye', 
      'Çarşaf (Lastikli)', 'Yedek Nevresim Takımı', 'Yatak Örtüsü', 'Yastık Kılıfı (Yedek)', 
      'Yorgan (Yedek)', 'Pike Takımı'
    ]},
    { name: 'Çamaşır & Ütü', products: [
      'Çamaşır Sepeti', 'Kurutmalık (Çamaşır)', 'Mandal Seti', 'Ütü Masası', 'Tel Çamaşır Asmalık', 
      'Ütü Masası Kılıfı', 'Buhar Kazanlı Ütü'
    ]},
    { name: 'Temizlik & Sarf', products: [
      'Temizlik Kovası & Mop', 'Paspas', 'Süpürge & Faraş', 'Toz Bezi Seti', 'Mikrofiber Bez Seti', 
      'Bulaşık Deterjanı', 'Sıvı Sabun', 'Kağıt Havlu', 'Tuvalet Kağıdı', 'Çöp Poşeti Seti', 
      'Cam Temizleyici', 'Çamaşır Suyu'
    ]},
    { name: 'Salon', products: [
      'Koltuk Takımı', 'Sehpa (Orta)', 'Yan Sehpa', 'TV Ünitesi', 'Raf (Duvar)', 'Halı', 
      'Perde (Salon)', 'Stor Perde', 'Kırlent Seti', 'Battaniye (TV)'
    ]},
    { name: 'Aydınlatma', products: [
      'Avize (Salon)', 'Avize (Yatak Odası)', 'Abajur', 'Lambader', 'LED Şerit', 'Gece Lambası'
    ]},
    { name: 'Depolama & Düzenleme', products: [
      'Gardırop Düzenleyici', 'Ayakkabılık', 'Vakumlu Hurç', 'Çekmece Düzenleyici', 'Askı Seti', 
      'Kırışık Önleyici Askı', 'Kumaş Kutu Seti', 'Takı Düzenleyici'
    ]},
    { name: 'Güvenlik & Elektrik', products: [
      'Priz Çoklayıcı', 'Uzatma Kablosu', 'Aşırı Akım Korumalı Grup Priz', 'Duman Dedektörü', 
      'Karbonmonoksit Alarmı', 'Kapı Durdurucu', 'Dijital Kapı Gözü'
    ]},
    { name: 'Misafirlik & İkram', products: [
      'Misafir Yemek Takımı (12 Kişilik)', 'Misafir Çatal-Bıçak Takımı', 'Kahve Fincanı (6+6)', 
      'Su Bardağı (12\'li)', 'Şekerlik (Misafirlik)', 'Sunumluk (3\'lü)', 'Tepsi (Süs)'
    ]},
    { name: 'Balkon & Dış Mekan', products: [
      'Balkon Masa-Sandalye Seti', 'Saksı Seti', 'Sulama Kabı', 'Mangal (Küçük)', 
      'Askılıklı Kurutmalık (Balkon)', 'Sineklik'
    ]}
  ]

  // Vendor'ları oluştur
  const vendors = [
    { name: 'Trendyol', siteUrl: 'https://trendyol.com', logoUrl: null },
    { name: 'Hepsiburada', siteUrl: 'https://hepsiburada.com', logoUrl: null },
    { name: 'Amazon TR', siteUrl: 'https://amazon.com.tr', logoUrl: null }
  ]

  for (const vendorData of vendors) {
    await prisma.vendor.upsert({
      where: { name: vendorData.name },
      update: {},
      create: vendorData
    })
  }

  console.log('✅ Vendors created')

  // Kategorileri ve ürünleri oluştur
  for (const categoryData of categories) {
    const category = await prisma.category.upsert({
      where: { name: categoryData.name },
      update: {},
      create: {
        name: categoryData.name,
        slug: slugify(categoryData.name)
      }
    })

    console.log(`📁 Category: ${category.name}`)

    for (const productName of categoryData.products) {
      const product = await prisma.product.upsert({
        where: { slug: slugify(productName) },
        update: {},
        create: {
          name: productName,
          slug: slugify(productName),
          categoryId: category.id,
          brand: 'Generic',
                     specsJson: "{}"
        }
      })

      console.log(`  📦 Product: ${product.name}`)

      // Her ürün için 1-2 offer oluştur
      const vendorCount = Math.floor(Math.random() * 2) + 1
      const selectedVendors = vendors.slice(0, vendorCount)

      for (const vendor of selectedVendors) {
        const basePrice = generateBasePrice(productName)
        const jitter = 0.1 + Math.random() * 0.2 // 10-30% jitter
        
        const vendorId = (await prisma.vendor.findUnique({ where: { name: vendor.name } }))!.id
        const offerId = `${product.id}-${vendorId}`
        
        await prisma.productOffer.upsert({
          where: { id: offerId },
          update: {},
          create: {
            id: offerId,
            productId: product.id,
            vendorId: vendorId,
            url: `https://${vendor.name.toLowerCase().replace(/\s+/g, '')}.com/products/${product.slug}`,
            price: basePrice * (1 + jitter),
            currency: 'TRY',
            shipping: Math.random() > 0.5 ? basePrice * 0.05 : null,
            inStock: Math.random() > 0.1,
            rating: 3.5 + Math.random() * 1.5
          }
        })
      }
    }
  }

  // Demo user oluştur
  const demoUser = await prisma.user.upsert({
    where: { id: 'demo-user' },
    update: {},
    create: {
      id: 'demo-user',
      email: 'demo@example.com',
      name: 'Demo User'
    }
  })

  // Demo liste oluştur
  const demoList = await prisma.list.upsert({
    where: { id: 'demo-list-1' },
    update: {},
    create: {
      id: 'demo-list-1',
      name: 'Örnek Çeyiz Listesi',
      userId: demoUser.id
    }
  })

  console.log('✅ Demo list created')

  // Demo listeye birkaç ürün ekle
  const sampleProducts = await prisma.product.findMany({ take: 3 })
  for (const product of sampleProducts) {
    await prisma.listItem.upsert({
      where: {
        id: `demo-item-${product.id}`
      },
      update: {},
      create: {
        id: `demo-item-${product.id}`,
        listId: demoList.id,
        productId: product.id,
        quantity: Math.floor(Math.random() * 3) + 1
      }
    })
  }

  console.log('✅ Demo list items created')

  console.log('🎉 Seed completed successfully!')
}

function generateBasePrice(productName: string): number {
  const name = productName.toLowerCase()
  
  // Büyük beyaz eşya
  if (name.includes('buzdolabı')) {
    return 8000 + Math.random() * 12000
  } else if (name.includes('bulaşık makinesi')) {
    return 3000 + Math.random() * 5000
  } else if (name.includes('çamaşır makinesi')) {
    return 4000 + Math.random() * 8000
  } else if (name.includes('fırın') || name.includes('ocak')) {
    return 2000 + Math.random() * 4000
  } else if (name.includes('ankastre')) {
    return 5000 + Math.random() * 10000
  } else if (name.includes('derin dondurucu')) {
    return 3000 + Math.random() * 6000
  }
  
  // Elektronik & ev aletleri
  else if (name.includes('televizyon') || name.includes('tv')) {
    return 5000 + Math.random() * 15000
  } else if (name.includes('klima')) {
    return 8000 + Math.random() * 20000
  } else if (name.includes('bilgisayar') || name.includes('monitör')) {
    return 3000 + Math.random() * 8000
  } else if (name.includes('süpürge') && name.includes('robot')) {
    return 2000 + Math.random() * 4000
  } else if (name.includes('süpürge')) {
    return 500 + Math.random() * 1500
  } else if (name.includes('ütü')) {
    return 300 + Math.random() * 800
  }
  
  // Mutfak eşyaları
  else if (name.includes('kahve makinesi') || name.includes('çay makinesi')) {
    return 200 + Math.random() * 500
  } else if (name.includes('blender') || name.includes('mikser')) {
    return 150 + Math.random() * 400
  } else if (name.includes('airfryer')) {
    return 800 + Math.random() * 1500
  } else if (name.includes('tencere seti') || name.includes('tava')) {
    return 300 + Math.random() * 800
  } else if (name.includes('yemek takımı') || name.includes('kahvaltı takımı')) {
    return 200 + Math.random() * 600
  } else if (name.includes('çatal') || name.includes('bıçak') || name.includes('kaşık')) {
    return 100 + Math.random() * 300
  } else if (name.includes('bardak') || name.includes('fincan')) {
    return 50 + Math.random() * 200
  }
  
  // Banyo & yatak odası
  else if (name.includes('havlu') || name.includes('banyo')) {
    return 100 + Math.random() * 300
  } else if (name.includes('nevresim') || name.includes('yorgan') || name.includes('yastık')) {
    return 200 + Math.random() * 600
  } else if (name.includes('çarşaf') || name.includes('battaniye')) {
    return 100 + Math.random() * 300
  }
  
  // Salon & aydınlatma
  else if (name.includes('koltuk') || name.includes('sehpa')) {
    return 2000 + Math.random() * 8000
  } else if (name.includes('avize') || name.includes('abajur')) {
    return 300 + Math.random() * 1000
  } else if (name.includes('halı') || name.includes('perde')) {
    return 500 + Math.random() * 2000
  }
  
  // Temizlik & sarf
  else if (name.includes('temizlik') || name.includes('mop') || name.includes('paspas')) {
    return 100 + Math.random() * 300
  } else if (name.includes('deterjan') || name.includes('sabun') || name.includes('kağıt')) {
    return 20 + Math.random() * 100
  }
  
  // Varsayılan
  else {
    return 100 + Math.random() * 500
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
