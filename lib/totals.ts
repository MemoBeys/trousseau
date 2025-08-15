import { Decimal } from 'decimal.js'

export interface ListItemWithProduct {
  id: string
  quantity: number
  product: {
    offers: Array<{
      id: string
      price: Decimal
      shipping: Decimal | null
    }>
  }
}

export interface Totals {
  subtotal: Decimal
  taxRate: number
  tax: Decimal
  grandTotal: Decimal
}

export function computeTotals(items: ListItemWithProduct[]): Totals {
  const subtotal = items.reduce((sum, item) => {
    const minPrice = item.product.offers.reduce((min, offer) => {
      const totalPrice = offer.shipping ? offer.price.plus(offer.shipping) : offer.price
      return min.lessThan(totalPrice) ? min : totalPrice
    }, new Decimal(Infinity))
    
    return sum.plus(minPrice.mul(item.quantity))
  }, new Decimal(0))

  const taxRate = 0.20 // %20 KDV
  const tax = subtotal.mul(taxRate)
  const grandTotal = subtotal.plus(tax)

  return {
    subtotal,
    taxRate,
    tax,
    grandTotal
  }
}
