import Container from '../components/Container'

interface Category {
  id: string
  name: string
  slug: string
  _count: {
    products: number
  }
}

async function getCategories(): Promise<Category[]> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/categories`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch categories')
    }
    
    return response.json()
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

export default async function HomePage() {
  const categories = await getCategories()

  return (
    <Container className="py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Çeyiz İçin Ev Eşyaları
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Kategorilere göz atın, ürünleri karşılaştırın ve çeyiz listenizi oluşturun
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <a
            key={category.id}
            href={`/categories/${category.slug}`}
            className="group block"
          >
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors">
                  <span className="text-2xl text-primary-600 font-semibold">
                    {category.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {category._count.products} ürün
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>

      {categories.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📦</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Kategoriler yüklenemedi
          </h3>
          <p className="text-gray-600">
            Lütfen daha sonra tekrar deneyin
          </p>
        </div>
      )}
    </Container>
  )
}
