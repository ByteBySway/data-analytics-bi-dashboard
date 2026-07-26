import { NextResponse } from 'next/server';

export async function GET() {
  const data = {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    saasRevenue: [68, 74, 82, 91, 105, 118, 126, 134, 142, 158, 170, 185],
    ecommerceRevenue: [45, 48, 52, 58, 64, 70, 72, 79, 85, 92, 104, 115],
    enterpriseServices: [25, 28, 30, 35, 40, 42, 45, 48, 50, 55, 60, 68]
  };

  return NextResponse.json({ success: true, data });
}
