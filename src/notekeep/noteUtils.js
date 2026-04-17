export const STORAGE_KEY = "notes_app_data";

export const sectionMeta = {
  all: {
    title: "All Notes",
    description: "Keep active notes organized with tags, pinning, and search.",
  },
  pinned: {
    title: "Pinned Notes",
    description: "Your most important notes stay at the top here.",
  },
  archived: {
    title: "Archived Notes",
    description: "Notes you want to keep without cluttering the main workspace.",
  },
  trash: {
    title: "Trash",
    description: "Restore deleted notes or remove them permanently.",
  },
};

export const cardStyles = [
  "border-stone-200 bg-white",
  "border-amber-100 bg-amber-50",
  "border-sky-100 bg-sky-50",
  "border-emerald-100 bg-emerald-50",
  "border-rose-100 bg-rose-50",
];

export const createNoteId = () => Date.now() + Math.floor(Math.random() * 10000);

export const normalizeTags = (tags) => {
  if (!Array.isArray(tags)) {
    return [];
  }

  return [...new Set(tags.map((tag) => String(tag).trim().toLowerCase()).filter(Boolean))];
};

export const normalizeNote = (note) => {
  const createdAt = Number(note?.createdAt) || Date.now();
  const updatedAt = Number(note?.updatedAt) || createdAt;
  const trashed = Boolean(note?.trashed);
  const archived = Boolean(note?.archived) && !trashed;

  return {
    id: Number(note?.id) || createNoteId(),
    title: String(note?.title || ""),
    content: String(note?.content || ""),
    tags: normalizeTags(note?.tags),
    pinned: Boolean(note?.pinned) && !archived && !trashed,
    archived,
    trashed,
    createdAt,
    updatedAt,
  };
};

export const loadNotes = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue);
    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.map(normalizeNote);
  } catch {
    return [];
  }
};

export const sortNotes = (notes) =>
  [...notes].sort(
    (left, right) =>
      Number(right.pinned) - Number(left.pinned) || right.updatedAt - left.updatedAt
  );

export const formatShortDate = (timestamp) =>
  new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const formatLongDate = (timestamp) =>
  new Date(timestamp).toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
