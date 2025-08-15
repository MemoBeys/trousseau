// import Link from 'next/link'
import Container from './Container'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <Container>
        <div className="flex justify-between items-center h-16">
                    <a href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">   
              <span className="text-white font-bold text-lg">Ç</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">Çeyiz</span>
          </a>
          
          <div className="flex items-center space-x-6">
            <a 
              href="/lists" 
              className="text-gray-600 hover:text-primary-600 transition-colors"
            >
              Listelerim
            </a>
            <a 
              href="/admin" 
              className="text-gray-600 hover:text-primary-600 transition-colors"
            >
              Admin
            </a>
          </div>
        </div>
      </Container>
    </nav>
  )
}
