import { prisma } from '../db'
import { pricingProviders } from './providers'
import { Decimal } from 'decimal.js'

export async function refreshAllPrices(): Promise<number> {
  const products = await prisma.product.findMany({
    include: {
      offers: true
    }
  })

  let updatedCount = 0

  for (const product of products) {
    for (const provider of pricingProviders) {
      try {
        const productUrl = provider.findProductUrl(product)
        const offer = await provider.fetchOffer(productUrl)
        
        // Mevcut offer'ı bul veya yeni oluştur
        let existingOffer = await prisma.productOffer.findFirst({
          where: {
            productId: product.id,
            vendorId: await getOrCreateVendor(provider.name)
          }
        })

        if (existingOffer) {
          // Fiyat değişmişse history'ye ekle
          if (!existingOffer.price.equals(offer.price)) {
            await prisma.priceHistory.create({
              data: {
                offerId: existingOffer.id,
                price: existingOffer.price
              }
            })
          }

          // Offer'ı güncelle
          await prisma.productOffer.update({
            where: { id: existingOffer.id },
            data: {
              price: offer.price,
              shipping: offer.shipping,
              inStock: offer.inStock,
              rating: offer.rating,
              fetchedAt: new Date()
            }
          })
        } else {
          // Yeni offer oluştur
          await prisma.productOffer.create({
            data: {
              productId: product.id,
              vendorId: await getOrCreateVendor(provider.name),
              url: offer.url,
              price: offer.price,
              currency: offer.currency,
              shipping: offer.shipping,
              inStock: offer.inStock,
              rating: offer.rating
            }
          })
        }

        updatedCount++
      } catch (error) {
        console.error(`Error updating price for product ${product.name} with provider ${provider.name}:`, error)
      }
    }
  }

  return updatedCount
}

async function getOrCreateVendor(name: string): Promise<string> {
  let vendor = await prisma.vendor.findUnique({
    where: { name }
  })

  if (!vendor) {
    vendor = await prisma.vendor.create({
      data: {
        name,
        siteUrl: `https://${name.toLowerCase().replace(/\s+/g, '')}.com`,
        logoUrl: null
      }
    })
  }

  return vendor.id
}
