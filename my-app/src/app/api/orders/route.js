
import orders from './data';

export async function GET(request) {
  console.log('GET /api/orders called');
  return Response.json(orders);
}

export async function POST(request) {
  console.log('POST /api/orders called');
  const body = await request.json();
  const newOrder = {
    id: String(Date.now()),
    item: body.item || 'Unknown',
    quantity: body.quantity || 1,
  };
  orders.push(newOrder);
  console.log('Order added:', newOrder);
  return Response.json(newOrder, { status: 201 });
}
