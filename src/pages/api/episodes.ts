import { getCollection } from "astro:content";
import { APIRoute } from "astro";

export const GET: APIRoute = async () => {
  try {
    const episodes = await getCollection("episodes");

    // Transform the structure to a clean API response (array of { id, title, link })
    const result = episodes.map(ep => ({
      id: ep.data.id,
      title: ep.data.title,
      link: ep.data.link,
    }));

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error: any) {
    const message =
      error && typeof error.message === "string"
        ? error.message
        : "Unknown error while fetching episodes";
    return new Response(
      JSON.stringify({ error: message }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
};

