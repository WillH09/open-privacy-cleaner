export async function GET() {
    try {
        const brokers = await import('../../data/brokers.json');
        return Response.json(brokers.default);
    } catch (error) {
        return Response.json({ error: 'Failed to load brokers' }, { status: 500 });
    }
}
