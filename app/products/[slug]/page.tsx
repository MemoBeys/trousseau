import Container from '../../components/Container'
import { notFound } from 'next/navigation'

interface ProductOffer {
  id: string
  price: number
  currency: string
  shipping: number | null
  inStock: boolean
  rating: number | null
  vendor: {
    name: string
    siteUrl: string
  }
}

interface Product {
  id: string
  name: string
  slug: string
  brand: string | null
  category: {
    name: string
    slug: string
  }
  offers: ProductOffer[]
}

async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/products/${slug}`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      return null
    }
    
    return response.json()
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  const minPrice = Math.min(...product.offers.map(o => o.price))
  const maxPrice = Math.max(...product.offers.map(o => o.price))

  return (
    <Container className="py-8">
      <div className="mb-8">
        <a href={`/categories/${product.category.slug}`} className="text-primary-600 hover:text-primary-700 mb-4 inline-block">
          ← {product.category.name} Kategorisine Dön
        </a>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
        {product.brand && (
          <p className="text-lg text-gray-600 mb-4">Marka: {product.brand}</p>
        )}
        <div className="flex items-center gap-4 mb-6">
          <div className="text-2xl font-bold text-primary-600">
            {minPrice.toLocaleString('tr-TR')} ₺
          </div>
          {minPrice !== maxPrice && (
            <div className="text-lg text-gray-500">
              - {maxPrice.toLocaleString('tr-TR')} ₺
            </div>
          )}
          <div className="text-sm text-gray-500">
            {product.offers.length} satıcıdan
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sol taraf - Ürün bilgileri */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Satıcı Teklifleri</h2>
            <div className="space-y-4">
              {product.offers
                .sort((a, b) => a.price - b.price)
                .map((offer) => (
                  <div key={offer.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{offer.vendor.name}</div>
                      <div className="text-sm text-gray-500">
                        {offer.rating && `⭐ ${offer.rating.toFixed(1)}`}
                        {offer.inStock ? ' ✅ Stokta' : ' ❌ Stokta yok'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary-600">
                        {offer.price.toLocaleString('tr-TR')} ₺
                      </div>
                      {offer.shipping && (
                        <div className="text-sm text-gray-500">
                          +{offer.shipping.toLocaleString('tr-TR')} ₺ kargo
                        </div>
                      )}
                    </div>
                    <a
                      href={offer.vendor.siteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      Git
                    </a>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Sağ taraf - Liste ekleme */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Listeye Ekle</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adet
                </label>
                <input
                  type="number"
                  min="1"
                  defaultValue={1}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <button className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition-colors">
                Listeye Ekle
              </button>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
