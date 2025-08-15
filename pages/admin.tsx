import { GetServerSideProps } from 'next'
import { useState } from 'react'
import Container from '../components/Container'
import categoriesData from '../ceyiz_categories_v1.json'

interface Category {
  name: string
  items: string[]
}

interface AdminPageProps {
  categories: Category[]
}

export default function AdminPage({ categories }: AdminPageProps) {
  const [localCategories, setLocalCategories] = useState<Category[]>(categories)
  const [editingCategory, setEditingCategory] = useState<string | null>(null)
  const [editingItem, setEditingItem] = useState<{ categoryIndex: number; itemIndex: number } | null>(null)
  const [newCategoryName, setNewCategoryName] = useState('')
  const [newItemName, setNewItemName] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<number>(0)

  // Kategori ekle
  const addCategory = () => {
    if (newCategoryName.trim()) {
      setLocalCategories([...localCategories, { name: newCategoryName.trim(), items: [] }])
      setNewCategoryName('')
    }
  }

  // Kategori sil
  const deleteCategory = (index: number) => {
    if (confirm('Bu kategoriyi silmek istediğinizden emin misiniz?')) {
      const updated = localCategories.filter((_, i) => i !== index)
      setLocalCategories(updated)
      if (selectedCategory >= updated.length) {
        setSelectedCategory(Math.max(0, updated.length - 1))
      }
    }
  }

  // Kategori adını güncelle
  const updateCategoryName = (index: number, newName: string) => {
    if (newName.trim()) {
      const updated = [...localCategories]
      updated[index].name = newName.trim()
      setLocalCategories(updated)
      setEditingCategory(null)
    }
  }

  // Ürün ekle
  const addItem = (categoryIndex: number) => {
    if (newItemName.trim()) {
      const updated = [...localCategories]
      updated[categoryIndex].items.push(newItemName.trim())
      setLocalCategories(updated)
      setNewItemName('')
    }
  }

  // Ürün sil
  const deleteItem = (categoryIndex: number, itemIndex: number) => {
    if (confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
      const updated = [...localCategories]
      updated[categoryIndex].items.splice(itemIndex, 1)
      setLocalCategories(updated)
      setEditingItem(null)
    }
  }

  // Ürün adını güncelle
  const updateItemName = (categoryIndex: number, itemIndex: number, newName: string) => {
    if (newName.trim()) {
      const updated = [...localCategories]
      updated[categoryIndex].items[itemIndex] = newName.trim()
      setLocalCategories(updated)
      setEditingItem(null)
    }
  }

  // JSON olarak indir
  const downloadJSON = () => {
    const dataStr = JSON.stringify({ categories: localCategories }, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'ceyiz_categories_updated.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Container className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Admin Paneli</h1>
        <p className="text-lg text-gray-600">Kategorileri ve ürünleri yönetin</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sol taraf - Kategori listesi */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Kategoriler</h2>
            
            {/* Yeni kategori ekleme */}
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Yeni Kategori Ekle</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Kategori adı"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  onKeyPress={(e) => e.key === 'Enter' && addCategory()}
                />
                <button
                  onClick={addCategory}
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
                >
                  Ekle
                </button>
              </div>
            </div>

            {/* Kategori listesi */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {localCategories.map((category, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedCategory === index
                      ? 'border-primary-300 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedCategory(index)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      {editingCategory === index ? (
                        <input
                          type="text"
                          defaultValue={category.name}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          onBlur={(e) => updateCategoryName(index, e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && updateCategoryName(index, e.currentTarget.value)}
                          autoFocus
                        />
                      ) : (
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-gray-900">{category.name}</span>
                          <span className="text-xs text-gray-500">{category.items.length} ürün</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-1 ml-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setEditingCategory(editingCategory === index ? null : index)
                        }}
                        className="p-1 text-gray-400 hover:text-gray-600"
                        title="Düzenle"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteCategory(index)
                        }}
                        className="p-1 text-red-400 hover:text-red-600"
                        title="Sil"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sağ taraf - Ürün listesi */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {selectedCategory !== null && localCategories[selectedCategory] ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {localCategories[selectedCategory].name} - Ürünler
                  </h2>
                  <span className="text-sm text-gray-500">
                    {localCategories[selectedCategory].items.length} ürün
                  </span>
                </div>

                {/* Yeni ürün ekleme */}
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Yeni Ürün Ekle</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      placeholder="Ürün adı"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      onKeyPress={(e) => e.key === 'Enter' && addItem(selectedCategory)}
                    />
                    <button
                      onClick={() => addItem(selectedCategory)}
                      className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
                    >
                      Ekle
                    </button>
                  </div>
                </div>

                {/* Ürün listesi */}
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {localCategories[selectedCategory].items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        {editingItem?.categoryIndex === selectedCategory && editingItem?.itemIndex === itemIndex ? (
                          <input
                            type="text"
                            defaultValue={item}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                            onBlur={(e) => updateItemName(selectedCategory, itemIndex, e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && updateItemName(selectedCategory, itemIndex, e.currentTarget.value)}
                            autoFocus
                          />
                        ) : (
                          <span className="text-gray-900">{item}</span>
                        )}
                      </div>
                      <div className="flex gap-1 ml-2">
                        <button
                          onClick={() => setEditingItem({ categoryIndex: selectedCategory, itemIndex })}
                          className="p-1 text-gray-400 hover:text-gray-600"
                          title="Düzenle"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => deleteItem(selectedCategory, itemIndex)}
                          className="p-1 text-red-400 hover:text-red-600"
                          title="Sil"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-gray-500">
                Sol taraftan bir kategori seçin
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Alt kısım - İndirme ve kaydetme */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">💾 Değişiklikleri Kaydet</h3>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={downloadJSON}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            📥 JSON Olarak İndir
          </button>
          <div className="text-sm text-blue-800">
            <p>• Değişikliklerinizi kaydetmek için JSON dosyasını indirin</p>
            <p>• İndirilen dosyayı <code className="bg-blue-100 px-1 rounded">ceyiz_categories_v1.json</code> olarak kaydedin</p>
            <p>• Uygulamayı yeniden başlatın</p>
          </div>
        </div>
      </div>

      {/* Ana sayfaya dön */}
      <div className="mt-6 text-center">
        <a
          href="/"
          className="inline-flex items-center px-4 py-2 text-primary-600 hover:text-primary-700 transition-colors"
        >
          ← Ana Sayfaya Dön
        </a>
      </div>
    </Container>
  )
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    return {
      props: {
        categories: categoriesData.categories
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
