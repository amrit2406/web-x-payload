export async function getBlogs() {
  const res = await fetch(
    "http://localhost:3001/api/blogs?where[isPublished][equals]=true",
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  const data = await res.json();
  return data.docs;
}