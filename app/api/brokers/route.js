import brokersData from '@/data/brokers.json';

export async function GET() {
    return Response.json(brokersData);
}
