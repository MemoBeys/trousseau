import { GetServerSideProps } from 'next'
import Container from '../components/Container'
import categoriesData from '../ceyiz_categories_v1.json'

interface Category {
  id: string
  name: string
  slug: string
  _count: {
    products: number
  }
}

interface HomePageProps {
  categories: Category[]
}

export default function HomePage({ categories }: HomePageProps) {
  return (
    <Container className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Çeyiz Ürünleri
        </h1>
        <p className="text-lg text-gray-600">
          En uygun fiyatlı çeyiz ürünlerini keşfedin
        </p>
        <div className="mt-4">
          <a
            href="/admin"
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            🛠️ Kategorileri Yönet
          </a>
        </div>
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
                <p className="text-sm text-gray-500">
                  {category._count.products} ürün
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </Container>
  )
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    // JSON dosyasından kategorileri oku
    const categories = categoriesData.categories.map(cat => ({
      id: cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      name: cat.name,
      slug: cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      _count: {
        products: cat.items.length
      }
    }))
    
    return {
      props: {
        categories
      }
    }
  } catch (error) {
    console.error('Error loading categories:', error)
    return {
      props: {
        categories: []
      }
    }
  }
}
