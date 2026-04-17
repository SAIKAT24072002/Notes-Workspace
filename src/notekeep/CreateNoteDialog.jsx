import { useEffect, useState } from "react";
import { Plus, Tag, X } from "lucide-react";

const CreateNoteDialog = ({ note, allTags, onSave, onClose }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title || "");
      setContent(note.content || "");
      setTags(note.tags || []);
      setTagInput("");
      return;
    }

    setTitle("");
    setContent("");
    setTags([]);
    setTagInput("");
  }, [note]);

  const addTag = () => {
    const trimmedTag = tagInput.trim().toLowerCase();

    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags((currentTags) => [...currentTags, trimmedTag]);
    }

    setTagInput("");
  };

  const removeTag = (tagToRemove) => {
    setTags((currentTags) => currentTags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = () => {
    if (!title.trim() && !content.trim()) {
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim(),
      tags,
    });
  };

  const suggestedTags = allTags.filter((tag) => !tags.includes(tag));

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/45 p-0 sm:items-center sm:p-4">
      <div className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:max-w-xl sm:rounded-3xl sm:p-6">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
          aria-label="Close editor"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <h2 className="text-2xl font-bold text-stone-900">
            {note ? "Edit Note" : "Create Note"}
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Add a title, description, and tags to keep notes easy to find.
          </p>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700" htmlFor="note-title">
              Title
            </label>
            <input
              id="note-title"
              type="text"
              placeholder="Enter a note title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium text-stone-700"
              htmlFor="note-description"
            >
              Description
            </label>
            <textarea
              id="note-description"
              placeholder="Write your note here"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={6}
              className="w-full resize-none rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm leading-6 text-stone-700 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-stone-700">
              <Tag className="h-4 w-4 text-amber-600" />
              Tags
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                placeholder="Add a tag and press Enter"
                value={tagInput}
                onChange={(event) => setTagInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addTag();
                  }
                }}
                className="flex-1 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
              />
              <button
                type="button"
                onClick={addTag}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
              >
                <Plus className="h-4 w-4" />
                Add tag
              </button>
            </div>

            {tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="rounded-full p-0.5 text-amber-700 transition hover:bg-amber-200"
                      aria-label={`Remove ${tag}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {suggestedTags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestedTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setTags((currentTags) => [...currentTags, tag])}
                    className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-600 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-700"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!title.trim() && !content.trim()}
            className="rounded-2xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {note ? "Save Changes" : "Create Note"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateNoteDialog;
