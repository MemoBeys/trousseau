import { GetServerSideProps } from 'next'
import Container from '../../components/Container'
import categoriesData from '../../ceyiz_categories_v1.json'

interface Category {
  name: string
  items: string[]
}

interface CategoryPageProps {
  category: Category | null
  slug: string
}

export default function CategoryPage({ category, slug }: CategoryPageProps) {
  if (!category) {
    return (
      <Container className="py-8">
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">❌</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Kategori bulunamadı
          </h3>
          <p className="text-gray-600">
            Aradığınız kategori mevcut değil
          </p>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-8">
      <div className="mb-8">
        <a href="/" className="text-primary-600 hover:text-primary-700 mb-4 inline-block">
          ← Ana Sayfaya Dön
        </a>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h1>
        <p className="text-gray-600">{category.items.length} ürün bulundu</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.items.map((item, index) => {
          const itemSlug = item.toLowerCase().replace(/[^a-z0-9]/g, '-')
          return (
            <a
              key={index}
              href={`/products/${itemSlug}`}
              className="block bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow hover:border-primary-300"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors">
                  <span className="text-2xl text-primary-600 font-semibold">
                    {item.charAt(0)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {item}
                </h3>
                <div className="text-sm text-gray-500">
                  Fiyat karşılaştır →
                </div>
              </div>
            </a>
          )
        })}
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

  // Slug'ı kategori adına çevir
  const slugToName: { [key: string]: string } = {
    'mutfak': 'Mutfak',
    'buyuk-beyaz-esya': 'Büyük Beyaz Eşya',
    'elektronik-ev-aletleri': 'Elektronik & Ev Aletleri',
    'camasir-utu': 'Çamaşır & Ütü',
    'banyo': 'Banyo',
    'yatak-odasi': 'Yatak Odası',
    'oturma-odasi': 'Oturma Odası',
    'diger': 'Diğer'
  }

  const categoryName = slugToName[slug]
  
  if (!categoryName) {
    return {
      notFound: true
    }
  }

  const category = categoriesData.categories.find(cat => cat.name === categoryName)

  return {
    props: {
      category: category || null,
      slug
    }
  }
}
