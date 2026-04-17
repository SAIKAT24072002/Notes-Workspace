import { FileText } from "lucide-react";

const EmptyState = ({ activeSection, hasFilters, onClearFilters }) => {
  const title = hasFilters ? "No notes match the current filters" : "No notes here yet";
  const description = hasFilters
    ? "Try another keyword or remove the selected tag filter."
    : activeSection === "trash"
      ? "Trash is empty. Deleted notes will appear here."
      : activeSection === "archived"
        ? "Archive notes to keep them handy without showing them in All Notes."
        : "Create your first note to start capturing ideas.";

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="max-w-md rounded-[28px] border border-dashed border-stone-300 bg-white/70 p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <FileText className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-stone-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-stone-500">{description}</p>
        {hasFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-4 rounded-2xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
