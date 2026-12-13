type Quote = { date: string; base: string; quote: string; rate: number };

export async function GET() {
  try {
    const result = await fetch('https://api.frankfurter.dev/v2/rates?base=USD', {
      next: { revalidate: 21600 }, signal: AbortSignal.timeout(5000),
    });
    if (!result.ok) throw new Error();
    const quotes: Quote[] = await result.json();
    const rates = Object.fromEntries(quotes
      .filter(q => q.base === 'USD' && /^[A-Z]{3}$/.test(q.quote) && Number.isFinite(q.rate) && q.rate > 0
        && /^\d{4}-\d{2}-\d{2}$/.test(q.date) && Date.parse(q.date) > Date.now() - 7 * 86400000)
      .map(q => [q.quote, { rate: q.rate, date: q.date }]));
    return Response.json(rates, { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=21600' } });
  } catch {
    return Response.json({}, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
