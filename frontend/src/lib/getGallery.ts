export const getGallery = async () => {
  const res = await fetch(
    "http://localhost:3001/api/gallery?where[isActive][equals]=true"
  );

  if (!res.ok) throw new Error("Failed to fetch gallery");

  const data = await res.json();
  return data.docs;
};