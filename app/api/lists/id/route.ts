import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/db'
import { computeTotals } from '../../../../lib/totals'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const list = await prisma.list.findUnique({
      where: { id: params.id },
      include: {
        items: {
          include: {
            product: {
              include: {
                offers: {
                  orderBy: {
                    price: 'asc'
                  }
                }
              }
            }
          }
        }
      }
    })

    if (!list) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      )
    }

    // Toplamları hesapla
    const totals = computeTotals(list.items)

    return NextResponse.json({
      id: list.id,
      name: list.name,
      createdAt: list.createdAt,
      items: list.items.map(item => ({
        id: item.id,
        quantity: item.quantity,
        product: {
          id: item.product.id,
          name: item.product.name,
          slug: item.product.slug,
          offers: item.product.offers
        }
      })),
      totals
    })
  } catch (error) {
    console.error('Error fetching list:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
