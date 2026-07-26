import { NextResponse } from 'next/server';

export async function GET() {
  const data = {
    mrr: { current: 142850, growth: 18.4, unit: '$' },
    arr: { current: 1714200, growth: 22.1, unit: '$' },
    cac: { current: 284, growth: -8.2, unit: '$' }, // lower CAC is good
    ltv: { current: 4850, growth: 14.5, unit: '$' },
    nps: { current: 78, growth: 5.0, unit: 'pts' },
    churnRate: { current: 1.18, growth: -0.4, unit: '%' }
  };

  return NextResponse.json({ success: true, data });
}
