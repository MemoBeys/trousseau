import Container from '../../components/Container'
// import Link from 'next/link'

interface List {
  id: string
  name: string
  createdAt: string
  _count: {
    items: number
  }
}

async function getLists(): Promise<List[]> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/lists`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch lists')
    }
    
    return response.json()
  } catch (error) {
    console.error('Error fetching lists:', error)
    return []
  }
}

export default async function ListsPage() {
  const lists = await getLists()

  return (
    <Container className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Çeyiz Listelerim
        </h1>
        <p className="text-gray-600">
          Oluşturduğunuz listeleri görüntüleyin ve yönetin
        </p>
      </div>

      {lists.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lists.map((list) => (
            <a
              key={list.id}
              href={`/lists/${list.id}`}
              className="group block"
            >
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {list.name}
                  </h3>
                  <div className="text-sm text-gray-500">
                    {list._count.items} ürün
                  </div>
                </div>
                
                <div className="text-sm text-gray-600 mb-4">
                  Oluşturulma: {new Date(list.createdAt).toLocaleDateString('tr-TR')}
                </div>
                
                <div className="text-primary-600 text-sm font-medium group-hover:text-primary-700">
                  Listeyi Görüntüle →
                </div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📝</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Henüz liste oluşturmadınız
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
