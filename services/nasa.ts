export const fetchPhotoOfTheDay = async () => {
  const result = await fetch(
    "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
  )
    .then((res) => res.json())
    .catch((err) => {
      throw new Error(`Failed to fetch NASA APOD: ${err.message}`);
    });

  const { url, hdurl, explanation } = result;

  return {
    url,
    hdurl,
    explanation,
  };
};
