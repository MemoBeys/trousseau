'use client'

import { useState, useEffect } from 'react'

interface List {
  id: string
  name: string
  createdAt: string
}

interface AddToListProps {
  productId: string
  productName: string
}

export default function AddToList({ productId, productName }: AddToListProps) {
  const [lists, setLists] = useState<List[]>([])
  const [selectedListId, setSelectedListId] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [showNewListForm, setShowNewListForm] = useState(false)
  const [newListName, setNewListName] = useState('')

  useEffect(() => {
    fetchLists()
  }, [])

  const fetchLists = async () => {
    try {
      const response = await fetch('/api/lists')
      const data = await response.json()
      setLists(data)
      if (data.length > 0) {
        setSelectedListId(data[0].id)
      }
    } catch (error) {
      console.error('Error fetching lists:', error)
    }
  }

  const createNewList = async () => {
    if (!newListName.trim()) return

    try {
      const response = await fetch('/api/lists', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newListName }),
      })

      if (response.ok) {
        const newList = await response.json()
        setLists([newList, ...lists])
        setSelectedListId(newList.id)
        setShowNewListForm(false)
        setNewListName('')
        setMessage('Yeni liste oluşturuldu!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error creating list:', error)
      setMessage('Liste oluşturulamadı')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const addToList = async () => {
    if (!selectedListId) return

    setIsLoading(true)
    try {
      const response = await fetch(`/api/lists/${selectedListId}/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId, quantity }),
      })

      if (response.ok) {
        setMessage(`${productName} listeye eklendi!`)
        setTimeout(() => setMessage(''), 3000)
      } else {
        setMessage('Ürün eklenemedi')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error adding to list:', error)
      setMessage('Bir hata oluştu')
      setTimeout(() => setMessage(''), 3000)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Listeye Ekle</h3>
      
      {message && (
        <div className={`mb-4 p-3 rounded ${
          message.includes('eklendi') || message.includes('oluşturuldu') 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {message}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Liste Seç
          </label>
          <select
            value={selectedListId}
            onChange={(e) => setSelectedListId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {lists.map((list) => (
              <option key={list.id} value={list.id}>
                {list.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Adet
          </label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <button
          onClick={addToList}
          disabled={isLoading || !selectedListId}
          className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Ekleniyor...' : 'Listeye Ekle'}
        </button>

        <div className="text-center">
          <button
            onClick={() => setShowNewListForm(!showNewListForm)}
            className="text-primary-600 hover:text-primary-700 text-sm"
          >
            {showNewListForm ? 'İptal' : '+ Yeni Liste Oluştur'}
          </button>
        </div>

        {showNewListForm && (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Liste adı"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              onClick={createNewList}
              className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700 transition-colors"
            >
              Liste Oluştur
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
