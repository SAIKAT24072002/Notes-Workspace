import { Clock3, Pencil, Pin, X } from "lucide-react";
import { formatLongDate } from "./noteUtils";

const NoteDetailModal = ({ note, onClose, onEdit }) => (
  <div className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/45 p-0 sm:items-center sm:p-4">
    <div className="relative max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:max-w-xl sm:rounded-3xl sm:p-6">
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
        aria-label="Close note"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="pr-10">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {note.pinned && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
              <Pin className="h-3.5 w-3.5" />
              Pinned
            </span>
          )}
          {note.archived && (
            <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
              Archived
            </span>
          )}
        </div>

        <h2 className="break-words text-2xl font-bold text-stone-900">
          {note.title || "Untitled"}
        </h2>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-stone-500">
        <span className="inline-flex items-center gap-1">
          <Clock3 className="h-3.5 w-3.5" />
          Updated {formatLongDate(note.updatedAt)}
        </span>
        <span>Created {formatLongDate(note.createdAt)}</span>
      </div>

      <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-7 text-stone-700">
        {note.content || "No description added yet."}
      </p>

      {note.tags?.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-2xl border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-50"
        >
          Close
        </button>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
        >
          <Pencil className="h-4 w-4" />
          Edit note
        </button>
      </div>
    </div>
  </div>
);

export default NoteDetailModal;
