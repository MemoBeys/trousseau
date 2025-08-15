import { GetServerSideProps } from 'next'
import Container from '../../components/Container'
import categoriesData from '../../ceyiz_categories_v1.json'

interface ProductPageProps {
  product: string
  category: string
  slug: string
}

export default function ProductPage({ product, category, slug }: ProductPageProps) {
  // Google'da ürünü ara
  const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(product + ' çeyiz fiyat')}`
  
  // Trendyol'da ara
  const trendyolUrl = `https://www.trendyol.com/sr?q=${encodeURIComponent(product)}`
  
  // Hepsiburada'da ara
  const hepsiburadaUrl = `https://www.hepsiburada.com/ara?q=${encodeURIComponent(product)}`
  
  // N11'de ara
  const n11Url = `https://www.n11.com/arama?q=${encodeURIComponent(product)}`

  return (
    <Container className="py-8">
      <div className="mb-8">
        <a href={`/categories/${category}`} className="text-primary-600 hover:text-primary-700 mb-4 inline-block">
          ← {category} Kategorisine Dön
        </a>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{product}</h1>
        <p className="text-lg text-gray-600">En uygun fiyatları bulun</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sol taraf - Ürün bilgileri */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Ürün Bilgileri</h2>
            <div className="space-y-3">
              <div>
                <span className="font-medium text-gray-700">Ürün:</span>
                <span className="ml-2 text-gray-900">{product}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Kategori:</span>
                <span className="ml-2 text-gray-900">{category}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Tip:</span>
                <span className="ml-2 text-gray-900">Çeyiz Ürünü</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sağ taraf - Satıcı linkleri */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Fiyat Karşılaştır</h2>
            <div className="space-y-4">
              {/* Google Arama */}
              <a
                href={googleSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-lg">G</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Google'da Ara</div>
                    <div className="text-sm text-gray-500">Tüm satıcılarda fiyat karşılaştır</div>
                  </div>
                </div>
                <div className="text-primary-600 font-medium">→</div>
              </a>

              {/* Trendyol */}
              <a
                href={trendyolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">T</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Trendyol</div>
                    <div className="text-sm text-gray-500">Moda ve ev ürünleri</div>
                  </div>
                </div>
                <div className="text-orange-600 font-medium">→</div>
              </a>

              {/* Hepsiburada */}
              <a
                href={hepsiburadaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-yellow-300 hover:bg-yellow-50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">H</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Hepsiburada</div>
                    <div className="text-sm text-gray-500">Elektronik ve ev aletleri</div>
                  </div>
                </div>
                <div className="text-yellow-600 font-medium">→</div>
              </a>

              {/* N11 */}
              <a
                href={n11Url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">N</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">N11</div>
                    <div className="text-sm text-gray-500">Alışveriş merkezi</div>
                  </div>
                </div>
                <div className="text-green-600 font-medium">→</div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Alt bilgi */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">💡 Fiyat Karşılaştırma İpucu</h3>
        <p className="text-blue-800">
          Yukarıdaki linklere tıklayarak {product} ürününü farklı satıcılarda karşılaştırabilir, 
          en uygun fiyatı bulabilirsiniz. Kargo ücretlerini de unutmayın!
        </p>
      </div>
    </Container>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const slug = params?.slug as string
  
  if (!slug) {
    return {
      notFound: true
    }
  }

  // Slug'dan ürün adını ve kategoriyi bul
  let foundProduct = ''
  let foundCategory = ''

  for (const category of categoriesData.categories) {
    for (const item of category.items) {
      const itemSlug = item.toLowerCase().replace(/[^a-z0-9]/g, '-')
      if (itemSlug === slug) {
        foundProduct = item
        foundCategory = category.name
        break
      }
    }
    if (foundProduct) break
  }

  if (!foundProduct) {
    return {
      notFound: true
    }
  }

  return {
    props: {
      product: foundProduct,
      category: foundCategory,
      slug
    }
  }
}
