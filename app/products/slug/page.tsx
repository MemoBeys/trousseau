import Container from '../../../components/Container'
import AddToList from '../../../components/AddToList'
// import Link from 'next/link'
import { notFound } from 'next/navigation'

interface Offer {
  id: string
  price: number
  currency: string
  shipping: number | null
  inStock: boolean
  rating: number | null
  url: string
  fetchedAt: string
  vendor: {
    id: string
    name: string
    siteUrl: string
    logoUrl: string | null
  }
}

interface Product {
  id: string
  name: string
  slug: string
  brand: string | null
  specs: any
  category: {
    id: string
    name: string
    slug: string
  }
  offers: Offer[]
}

interface ProductPageProps {
  params: { slug: string }
}

async function getProduct(slug: string): Promise<Product | null> {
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

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug)
  
  if (!product) {
    return notFound()
  }

  return (
    <Container className="py-8">
      <div className="mb-8">
        <a 
          href={`/categories/${product.category.slug}`} 
          className="text-primary-600 hover:text-primary-700 mb-4 inline-block"
        >
          ← {product.category.name}
        </a>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {product.name}
          </h1>
          {product.brand && (
            <p className="text-lg text-gray-600 mb-4">
              Marka: {product.brand}
            </p>
          )}
          <p className="text-gray-600">
            Kategori: {product.category.name}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sol taraf - Teklifler */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                Satıcı Teklifleri ({product.offers.length})
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Satıcı
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fiyat
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kargo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stok
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      İşlem
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {product.offers.map((offer, index) => (
                    <tr key={offer.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8">
                            <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                              <span className="text-sm font-medium text-primary-600">
                                {offer.vendor.name.charAt(0)}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {offer.vendor.name}
                            </div>
                            {offer.rating && (
                              <div className="text-sm text-gray-500">
                                ⭐ {offer.rating.toFixed(1)}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-gray-900">
                          ₺{offer.price.toLocaleString('tr-TR')}
                        </div>
                        <div className="text-xs text-gray-500">
                          {offer.currency}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {offer.shipping ? (
                          <div className="text-sm text-gray-900">
                            ₺{offer.shipping.toLocaleString('tr-TR')}
                          </div>
                        ) : (
                          <div className="text-sm text-green-600 font-medium">
                            Ücretsiz
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          offer.inStock 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {offer.inStock ? 'Stokta' : 'Stokta Yok'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <a
                          href={offer.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                        >
                          Satın Al →
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sağ taraf - Listeye Ekle */}
        <div className="lg:col-span-1">
          <AddToList 
            productId={product.id} 
            productName={product.name} 
          />
        </div>
      </div>
    </Container>
  )
}
