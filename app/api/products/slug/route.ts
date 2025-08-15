import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: params.slug },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        },
        offers: {
          include: {
            vendor: {
              select: {
                id: true,
                name: true,
                siteUrl: true,
                logoUrl: true
              }
            }
          },
          orderBy: {
            price: 'asc'
          }
        }
      }
    })

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      id: product.id,
      name: product.name,
      slug: product.slug,
      brand: product.brand,
      specs: product.specsJson,
      category: product.category,
      offers: product.offers.map(offer => ({
        id: offer.id,
        price: offer.price,
        currency: offer.currency,
        shipping: offer.shipping,
        inStock: offer.inStock,
        rating: offer.rating,
        url: offer.url,
        fetchedAt: offer.fetchedAt,
        vendor: offer.vendor
      }))
    })
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
