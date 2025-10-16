import { getCollection } from "astro:content";
import { APIRoute } from "astro";

export const prerender = false;  //<-- this is must have if you want to use parameters in in query and use url.searchParams

export const GET: APIRoute = async ({ request }) => {
  try {
    const url = new URL(request.url);
    const countParam = url.searchParams.get("count");

    // Parse count from query parameter, if provided
    let count: number | undefined = undefined;
    if (countParam !== null) {
      const parsedCount = Number(countParam);
      if (!isNaN(parsedCount) && parsedCount > 0) {
        count = Math.floor(parsedCount);
      }
    }

    // Fetch all episodes from the "episodes" collection
    const episodes = await getCollection("episodes");

    // Prepare clean response: array of { id, title, link }
    let result = episodes.map(ep => ({
      id: ep.data.id,
      title: ep.data.title,
      link: ep.data.link,
    }));

    // Return only the requested number of episodes if count provided
    if (typeof count === "number") {
      result = result.slice(0, count);
    }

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
