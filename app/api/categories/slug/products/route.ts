import { NextResponse } from 'next/server'
import { prisma } from '../../../../../lib/db'

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = (page - 1) * limit

    const category = await prisma.category.findUnique({
      where: { slug: params.slug },
      include: {
        products: {
          include: {
            offers: {
              orderBy: {
                price: 'asc'
              }
            }
          },
          skip: offset,
          take: limit
        }
      }
    })

    if (!category) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      )
    }

    const totalProducts = await prisma.product.count({
      where: { categoryId: category.id }
    })

    const products = category.products.map(product => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      brand: product.brand,
      minPrice: product.offers.length > 0 ? product.offers[0].price : null,
      offerCount: product.offers.length
    }))

    return NextResponse.json({
      category: {
        id: category.id,
        name: category.name,
        slug: category.slug
      },
      products,
      pagination: {
        page,
        limit,
        total: totalProducts,
        totalPages: Math.ceil(totalProducts / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching category products:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
