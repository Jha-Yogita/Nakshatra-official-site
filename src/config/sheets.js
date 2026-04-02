export const SHEET_URLS = {
  team: import.meta.env.VITE_SHEET_TEAM,
  events: import.meta.env.VITE_SHEET_EVENTS,
  alumni: import.meta.env.VITE_SHEET_ALUMNI,
  achievements: "",
};

export const CLOUDINARY = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD,
  baseUrl: `https://res.cloudinary.com/${import.meta.env.VITE_CLOUDINARY_CLOUD}/image/upload`,
};