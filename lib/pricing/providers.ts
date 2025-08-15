import { Decimal } from 'decimal.js'

export interface PricingOffer {
  price: Decimal
  currency: string
  url: string
  inStock: boolean
  shipping?: Decimal
  rating?: number
}

export interface PricingProvider {
  name: string
  findProductUrl(product: { name: string; brand?: string }): string
  fetchOffer(productUrl: string): Promise<PricingOffer>
}

export class MockProvider implements PricingProvider {
  name = 'Mock Provider'

  findProductUrl(product: { name: string; brand?: string }): string {
    return `https://mock-store.com/products/${encodeURIComponent(product.name)}`
  }

  async fetchOffer(productUrl: string): Promise<PricingOffer> {
    // Mock fiyat üretimi - ürün adına göre
    const basePrice = this.generateBasePrice(productUrl)
    const jitter = 0.05 + Math.random() * 0.10 // 5-15% jitter
    
    const finalPrice = basePrice.mul(1 + jitter)
    
    return {
      price: finalPrice,
      currency: 'TRY',
      url: productUrl,
      inStock: Math.random() > 0.1, // %90 stokta
      shipping: Math.random() > 0.5 ? new Decimal(Math.floor(Math.random() * 50) + 10) : undefined,
      rating: 3.5 + Math.random() * 1.5 // 3.5-5.0 arası
    }
  }

  private generateBasePrice(productUrl: string): Decimal {
    const productName = productUrl.toLowerCase()
    
    if (productName.includes('fırın') || productName.includes('ocak')) {
      return new Decimal(2000 + Math.random() * 3000)
    } else if (productName.includes('buzdolabı')) {
      return new Decimal(8000 + Math.random() * 12000)
    } else if (productName.includes('bulaşık')) {
      return new Decimal(3000 + Math.random() * 5000)
    } else if (productName.includes('koltuk') || productName.includes('tv')) {
      return new Decimal(5000 + Math.random() * 15000)
    } else if (productName.includes('yatak') || productName.includes('baza')) {
      return new Decimal(2000 + Math.random() * 8000)
    } else if (productName.includes('havlu') || productName.includes('banyo')) {
      return new Decimal(100 + Math.random() * 300)
    } else if (productName.includes('süpürge') || productName.includes('temizlik')) {
      return new Decimal(500 + Math.random() * 1500)
    } else if (productName.includes('çamaşır') || productName.includes('elektronik')) {
      return new Decimal(3000 + Math.random() * 7000)
    } else {
      return new Decimal(200 + Math.random() * 800)
    }
  }
}

// Provider dizisi - gerçek entegrasyon için buraya eklenebilir
export const pricingProviders: PricingProvider[] = [
  new MockProvider()
]
