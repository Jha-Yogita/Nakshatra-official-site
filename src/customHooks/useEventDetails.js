import { useSheetData } from '../hooks/useSheetData';
import { SHEET_URLS } from '../config/sheets';

const FALLBACK_IMAGES = [
  "https://res.cloudinary.com/dblbthshx/image/upload/v1/samples/landscapes/nature-mountains",
  "https://res.cloudinary.com/dblbthshx/image/upload/v1/samples/landscapes/beach-boat",
  "https://res.cloudinary.com/dblbthshx/image/upload/v1/samples/landscapes/girl-urban-view",
  "https://res.cloudinary.com/dblbthshx/image/upload/v1/samples/food/spices",
  "https://res.cloudinary.com/dblbthshx/image/upload/v1/samples/animals/cat",
  "https://res.cloudinary.com/dblbthshx/image/upload/v1/samples/people/smiling-man",
  "https://res.cloudinary.com/dblbthshx/image/upload/v1/samples/imagecon-group",
];

function useEventDetails() {
  const { data: rawEvents, loading, error } = useSheetData(SHEET_URLS.events);

  if (loading || error || rawEvents.length === 0) {
    return { recentEvents: [], allEvents: {}, loading, error };
  }

  const events = rawEvents.map((event, i) => ({
    name: event.name,
    year: parseInt(event.year),
    description: event.description,
    poster: event.poster || FALLBACK_IMAGES[i % FALLBACK_IMAGES.length],
    winners: event.winners || null,
  }));

  const allEvents = events.reduce((acc, event) => {
    const yr = event.year;
    if (!acc[yr]) acc[yr] = [];
    acc[yr].push(event);
    return acc;
  }, {});

  const maxYear = Math.max(...events.map(e => e.year));
  const recentEvents = events.filter(e => e.year === maxYear);

  return { recentEvents, allEvents, loading, error };
}

export default useEventDetails;
