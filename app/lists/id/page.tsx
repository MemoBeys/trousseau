import Container from '../../../components/Container'
// import Link from 'next/link'
import { notFound } from 'next/navigation'

interface Offer {
  id: string
  price: number
  currency: string
  shipping: number | null
  vendor: {
    name: string
    siteUrl: string
  }
}

interface ListItem {
  id: string
  quantity: number
  product: {
    id: string
    name: string
    slug: string
    offers: Offer[]
  }
}

interface Totals {
  subtotal: number
  taxRate: number
  tax: number
  grandTotal: number
}

interface List {
  id: string
  name: string
  createdAt: string
  items: ListItem[]
  totals: Totals
}

interface ListDetailPageProps {
  params: { id: string }
}

async function getList(id: string): Promise<List | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/lists/${id}`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      return null
    }
    
    return response.json()
  } catch (error) {
    console.error('Error fetching list:', error)
    return null
  }
}

export default async function ListDetailPage({ params }: ListDetailPageProps) {
  const list = await getList(params.id)
  
  if (!list) {
    return notFound()
  }

  return (
    <Container className="py-8">
      <div className="mb-8">
        <a 
          href="/lists" 
          className="text-primary-600 hover:text-primary-700 mb-4 inline-block"
        >
          ← Listelerim
        </a>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {list.name}
          </h1>
          <p className="text-gray-600">
            Oluşturulma: {new Date(list.createdAt).toLocaleDateString('tr-TR')}
          </p>
        </div>
      </div>

      {list.items.length > 0 ? (
        <>
          {/* Ürün Listesi */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                Liste Kalemleri ({list.items.length})
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ürün
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Adet
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Birim Fiyat
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Toplam
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Satıcı
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {list.items.map((item, index) => {
                    const minOffer = item.product.offers[0]
                    const itemTotal = minOffer ? minOffer.price * item.quantity : 0
                    
                    return (
                      <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <a 
                            href={`/products/${item.product.slug}`}
                            className="text-primary-600 hover:text-primary-700 font-medium"
                          >
                            {item.product.name}
                          </a>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.quantity}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {minOffer ? (
                            <div className="text-sm text-gray-900">
                              ₺{minOffer.price.toLocaleString('tr-TR')}
                              {minOffer.shipping && (
                                <div className="text-xs text-gray-500">
                                  +₺{minOffer.shipping.toLocaleString('tr-TR')} kargo
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-sm text-gray-500">Fiyat yok</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ₺{itemTotal.toLocaleString('tr-TR')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {minOffer ? (
                            <a
                              href={minOffer.vendor.siteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary-600 hover:text-primary-700 text-sm"
                            >
                              {minOffer.vendor.name} →
                            </a>
                          ) : (
                            <span className="text-sm text-gray-500">-</span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Toplamlar */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Toplam Hesaplama
            </h2>
            
            <div className="space-y-3">
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Ara Toplam:</span>
                <span className="font-semibold">
                  ₺{list.totals.subtotal.toLocaleString('tr-TR')}
                </span>
              </div>
              
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">
                  KDV (%{Math.round(list.totals.taxRate * 100)}):
                </span>
                <span className="font-semibold">
                  ₺{list.totals.tax.toLocaleString('tr-TR')}
                </span>
              </div>
              
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between text-xl font-bold text-primary-600">
                  <span>Genel Toplam:</span>
                  <span>₺{list.totals.grandTotal.toLocaleString('tr-TR')}</span>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📦</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Bu liste henüz boş
          </h3>
          <p className="text-gray-600 mb-6">
            Ürünleri listeye ekleyerek çeyiz listenizi oluşturmaya başlayın
          </p>
          <a
            href="/"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
          >
            Ürünleri Keşfet
          </a>
        </div>
      )}
    </Container>
  )
}
