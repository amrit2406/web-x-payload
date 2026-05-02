export async function getFAQs() {
  const res = await fetch(
    'http://localhost:3001/api/faqs?where[isActive][equals]=true&sort=order',
    { cache: 'no-store' }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch FAQs');
  }

  const data = await res.json();
  return data.docs;
}