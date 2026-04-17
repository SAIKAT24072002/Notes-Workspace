import { Archive, FileText, Pin, Tag, Trash2, X } from "lucide-react";

const Sidebar = ({
  activeSection,
  allTags,
  noteCount,
  onClose,
  onSectionChange,
  onTagChange,
  selectedTag,
}) => {
  const sections = [
    { key: "all", label: "All Notes", icon: FileText },
    { key: "pinned", label: "Pinned", icon: Pin },
    { key: "archived", label: "Archived", icon: Archive },
    { key: "trash", label: "Trash", icon: Trash2 },
  ];

  return (
    <aside className="flex h-full w-72 flex-col overflow-y-auto border-r border-stone-200 bg-white px-4 py-5 shadow-lg md:shadow-none">
      <div className="mb-8 flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            <FileText className="h-3.5 w-3.5" />
            NoteKeep
          </div>
          <h1 className="mt-3 text-2xl font-bold text-stone-900">Notes Workspace</h1>
          <p className="mt-1 text-sm leading-6 text-stone-500">
            Create, search, tag, archive, and recover your notes anytime.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 md:hidden"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="space-y-2">
        {sections.map((section) => {
          const ItemIcon = section.icon;

          return (
            <button
              key={section.key}
              type="button"
              onClick={() => onSectionChange(section.key)}
              className={`flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-sm font-medium transition ${
                activeSection === section.key
                ? "bg-stone-900 text-white shadow-sm"
                : "text-stone-600 hover:bg-stone-100"
              }`}
            >
              <span className="inline-flex items-center gap-3">
                <ItemIcon className="h-4 w-4" />
                {section.label}
              </span>
              <span
                className={`min-w-7 rounded-full px-2 py-0.5 text-center text-xs font-semibold ${
                  activeSection === section.key
                  ? "bg-white/15 text-white"
                  : "bg-stone-200 text-stone-700"
                }`}
              >
                {noteCount[section.key]}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-8">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
          <Tag className="h-3.5 w-3.5" />
          Tags
        </div>

        {allTags.length === 0 ? (
          <p className="rounded-2xl bg-stone-100 px-3 py-3 text-sm text-stone-500">
            Create a tagged note to see quick filters here.
          </p>
        ) : (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onTagChange("")}
              className={`w-full rounded-2xl px-3 py-2 text-left text-sm transition ${
                selectedTag === ""
                  ? "bg-amber-100 font-semibold text-amber-800"
                  : "text-stone-600 hover:bg-amber-50 hover:text-amber-700"
              }`}
            >
              All Tags
            </button>

            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onTagChange(tag)}
                className={`w-full rounded-2xl px-3 py-2 text-left text-sm transition ${
                  selectedTag === tag
                    ? "bg-amber-100 font-semibold text-amber-800"
                    : "text-stone-600 hover:bg-amber-50 hover:text-amber-700"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
