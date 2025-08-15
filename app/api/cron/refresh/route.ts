import { NextResponse } from 'next/server'
import { refreshAllPrices } from '../../../../lib/pricing/refresh'

export async function GET() {
  try {
    console.log('🔄 Starting price refresh...')
    
    const updatedCount = await refreshAllPrices()
    
    console.log(`✅ Price refresh completed. Updated ${updatedCount} offers.`)
    
    return NextResponse.json({
      success: true,
      message: `Price refresh completed successfully`,
      updatedCount,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('❌ Error during price refresh:', error)
    
    return NextResponse.json(
      {
        success: false,
        error: 'Price refresh failed',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
