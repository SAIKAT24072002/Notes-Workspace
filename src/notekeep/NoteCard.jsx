import {
  Archive,
  Pencil,
  Pin,
  PinOff,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { cardStyles, formatShortDate } from "./noteUtils";

const NoteCard = ({
  note,
  activeSection,
  onView,
  onEdit,
  onPin,
  onArchive,
  onTrash,
  onRestore,
  onDeleteForever,
}) => {
  const tone = cardStyles[note.id % cardStyles.length];

  return (
    <article
      className={`rounded-3xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${tone}`}
    >
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => onView(note)}
          className="min-w-0 flex-1 text-left"
        >
          <div className="flex items-center gap-2">
            <h3 className="line-clamp-2 break-words text-base font-semibold text-stone-900">
              {note.title || "Untitled"}
            </h3>
            {note.pinned && <Pin className="h-4 w-4 shrink-0 text-amber-600" />}
          </div>

          <p className="mt-2 line-clamp-4 text-sm leading-6 text-stone-600">
            {note.content || "No description added yet."}
          </p>
        </button>
      </div>

      {note.tags?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-stone-600 ring-1 ring-stone-200"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-3 text-xs text-stone-500">
        <span>Updated {formatShortDate(note.updatedAt)}</span>
        {note.archived && (
          <span className="rounded-full bg-sky-100 px-2 py-1 font-medium text-sky-700">
            Archived
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {activeSection === "trash" ? (
          <>
            <button
              type="button"
              onClick={() => onRestore(note.id)}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-100 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restore
            </button>
            <button
              type="button"
              onClick={() => onDeleteForever(note.id)}
              className="inline-flex items-center gap-2 rounded-2xl bg-rose-100 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-200"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete forever
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onEdit(note)}
              className="inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-stone-800"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>

            {activeSection !== "archived" && (
              <button
                type="button"
                onClick={() => onPin(note.id)}
                className="inline-flex items-center gap-2 rounded-2xl bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-200"
              >
                {note.pinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
                {note.pinned ? "Unpin" : "Pin"}
              </button>
            )}

            <button
              type="button"
              onClick={() => onArchive(note.id)}
              className="inline-flex items-center gap-2 rounded-2xl bg-sky-100 px-3 py-2 text-xs font-semibold text-sky-700 transition hover:bg-sky-200"
            >
              <Archive className="h-3.5 w-3.5" />
              {note.archived ? "Unarchive" : "Archive"}
            </button>

            <button
              type="button"
              onClick={() => onTrash(note.id)}
              className="inline-flex items-center gap-2 rounded-2xl bg-rose-100 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-200"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Trash
            </button>
          </>
        )}
      </div>
    </article>
  );
};

export default NoteCard;
