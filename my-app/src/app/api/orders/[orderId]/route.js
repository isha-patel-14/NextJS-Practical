
import orders from '../data';

export async function GET(request, { params }) {
  const { orderId } = params;
  console.log('GET /api/orders/' + orderId + ' called');
  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return Response.json({ error: 'Order not found' }, { status: 404 });
  }
  return Response.json(order);
}

export async function PATCH(request, { params }) {
  const { orderId } = params;
  console.log('PATCH /api/orders/' + orderId + ' called');
  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return Response.json({ error: 'Order not found' }, { status: 404 });
  }
  const body = await request.json();
  if (body.item) order.item = body.item;
  if (body.quantity) order.quantity = body.quantity;
  console.log('Order updated:', order);
  return Response.json(order);
}
