import * as z from "zod";

const Response = z.object({
  fireWeatherAreaRatings: z.array(
    z.object({
      // "Central Ranges",
      areaName: z.string(),
      // "10",
      areaId: z.string(),
      // "Bathurst; Blayney; Cabonne; Cowra; Lithgow; Mid-Western; Oberon; Orange",
      areaCouncils: z.string(),
      // "MODERATE", "HIGH", etc.
      ratingToday: z.string(),
      ratingTomorrow: z.string(),
      ratingDay3: z.string(),
      ratingDay4: z.string(),
      // "No", "Yes"
      tobanToday: z.string(),
      tobanTomorrow: z.string(),
      tobanDay3: z.string(),
      tobanDay4: z.string(),
    }),
  ),
});

export const fetchFireDanger = async () => {
  const data = await fetch(
    "https://www.rfs.nsw.gov.au/_designs/xml/fire-danger-ratings/fire-danger-ratings-v2",
  )
    .then((res) => res.json())
    .then((res) => Response.parse(res))
    .catch((err) => {
      throw new Error(`Failed to fetch RFS fire data: ${err.message}`);
    });

  const localArea = data.fireWeatherAreaRatings.find((area: any) =>
    area.areaCouncils.includes("Orange"),
  );

  return {
    localArea,
    ...data,
  };
};
