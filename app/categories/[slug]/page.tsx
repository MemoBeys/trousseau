import Container from '../../../components/Container'
import { notFound } from 'next/navigation'

interface Product {
  id: string
  name: string
  slug: string
  brand: string | null
  offers: {
    id: string
    price: number
    currency: string
    vendor: {
      name: string
    }
  }[]
}

interface Category {
  id: string
  name: string
  slug: string
  products: Product[]
}

async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/categories/${slug}/products`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      return null
    }
    
    return response.json()
  } catch (error) {
    console.error('Error fetching category:', error)
    return null
  }
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const category = await getCategoryBySlug(params.slug)

  if (!category) {
    notFound()
  }

  return (
    <Container className="py-8">
      <div className="mb-8">
        <a href="/" className="text-primary-600 hover:text-primary-700 mb-4 inline-block">
          ← Ana Sayfaya Dön
        </a>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h1>
        <p className="text-gray-600">{category.products.length} ürün bulundu</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.products.map((product) => {
          const minPrice = Math.min(...product.offers.map(o => o.price))
          const offerCount = product.offers.length
          
          return (
            <a
              key={product.id}
              href={`/products/${product.slug}`}
              className="group block"
            >
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors">
                    <span className="text-2xl text-primary-600 font-semibold">
                      {product.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  {product.brand && (
                    <p className="text-sm text-gray-600 mb-2">
                      {product.brand}
                    </p>
                  )}
                  <div className="space-y-2">
                    <p className="text-lg font-bold text-primary-600">
                      {minPrice.toLocaleString('tr-TR')} ₺
                    </p>
                    <p className="text-sm text-gray-500">
                      {offerCount} satıcıdan
                    </p>
                  </div>
                </div>
              </div>
            </a>
          )
        })}
      </div>

      {category.products.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📦</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Bu kategoride ürün bulunamadı
          </h3>
          <p className="text-gray-600">
            Daha sonra tekrar kontrol edin
          </p>
        </div>
      )}
    </Container>
  )
}
