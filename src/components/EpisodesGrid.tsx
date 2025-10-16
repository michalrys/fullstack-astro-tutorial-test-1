import React from "react";

type Episode = {
  id: string;
  title: string;
  link: string;
};

type EpisodesGridProps = {
  count?: number;
};

export default function EpisodesGrid({ count }: EpisodesGridProps) {
  const [episodes, setEpisodes] = React.useState<Episode[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch(`/api/episodes?count=${count}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch episodes");
        return res.json();
      })
      .then((data) => {
        setEpisodes(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Unknown error");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="text-gray-500">Loading episodes...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="text-red-500">Error: {error}</span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-8">
      {episodes.map((episode) => (
        <a
          key={episode.id}
          href={`/episode/${episode.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white rounded-lg shadow hover:shadow-lg hover:bg-blue-50 transition p-6"
        >
          <h2 className="text-lg font-semibold mb-2">{episode.title}</h2>
          <span className="text-blue-400 hover:underline">Listen</span>
        </a>
      ))}
    </div>
  );
}
