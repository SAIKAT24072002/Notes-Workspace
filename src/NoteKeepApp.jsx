import { useEffect, useState } from "react";
import { Menu, Pin, Plus, Search, X } from "lucide-react";
import CreateNoteDialog from "./notekeep/CreateNoteDialog";
import EmptyState from "./notekeep/EmptyState";
import NoteCard from "./notekeep/NoteCard";
import NoteDetailModal from "./notekeep/NoteDetailModal";
import Sidebar from "./notekeep/Sidebar";
import {
  STORAGE_KEY,
  createNoteId,
  loadNotes,
  normalizeTags,
  sectionMeta,
  sortNotes,
} from "./notekeep/noteUtils";

function NoteKeepApp() {
  const [notes, setNotes] = useState(loadNotes);
  const [activeSection, setActiveSection] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    if (!selectedNote) {
      return;
    }

    const latestNote = notes.find((note) => note.id === selectedNote.id);

    if (!latestNote) {
      setSelectedNote(null);
      return;
    }

    if (latestNote !== selectedNote) {
      setSelectedNote(latestNote);
    }
  }, [notes, selectedNote]);

  const handleSaveNote = (noteData) => {
    const now = Date.now();

    if (editingNote) {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === editingNote.id
            ? {
                ...note,
                title: noteData.title,
                content: noteData.content,
                tags: normalizeTags(noteData.tags),
                updatedAt: now,
              }
            : note
        )
      );
      setEditingNote(null);
    } else {
      setNotes((currentNotes) => [
        {
          id: createNoteId(),
          title: noteData.title,
          content: noteData.content,
          tags: normalizeTags(noteData.tags),
          pinned: false,
          archived: false,
          trashed: false,
          createdAt: now,
          updatedAt: now,
        },
        ...currentNotes,
      ]);
    }

    setShowCreateDialog(false);
  };

  const handlePinToggle = (id) => {
    const now = Date.now();

    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === id && !note.archived && !note.trashed
          ? { ...note, pinned: !note.pinned, updatedAt: now }
          : note
      )
    );
  };

  const handleArchiveToggle = (id) => {
    const now = Date.now();

    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === id && !note.trashed
          ? { ...note, archived: !note.archived, pinned: false, updatedAt: now }
          : note
      )
    );
  };

  const handleMoveToTrash = (id) => {
    const now = Date.now();

    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === id
          ? { ...note, trashed: true, archived: false, pinned: false, updatedAt: now }
          : note
      )
    );
  };

  const handleRestore = (id) => {
    const now = Date.now();

    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === id ? { ...note, trashed: false, updatedAt: now } : note
      )
    );
  };

  const handleDeleteForever = (id) => {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
  };

  const openCreateDialog = () => {
    setEditingNote(null);
    setShowCreateDialog(true);
  };

  const openEditDialog = (note) => {
    setEditingNote(note);
    setSelectedNote(null);
    setShowCreateDialog(true);
  };

  const handleSectionChange = (section) => {
    setActiveSection(section);
    setSearchQuery("");
    setSelectedTag("");
    setSidebarOpen(false);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedTag("");
  };

  const allTags = [...new Set(notes.flatMap((note) => note.tags || []))].sort((left, right) =>
    left.localeCompare(right)
  );

  const noteCount = {
    all: notes.filter((note) => !note.archived && !note.trashed).length,
    pinned: notes.filter((note) => note.pinned && !note.archived && !note.trashed).length,
    archived: notes.filter((note) => note.archived && !note.trashed).length,
    trash: notes.filter((note) => note.trashed).length,
  };

  const baseNotes =
    activeSection === "pinned"
      ? notes.filter((note) => note.pinned && !note.archived && !note.trashed)
      : activeSection === "archived"
        ? notes.filter((note) => note.archived && !note.trashed)
        : activeSection === "trash"
          ? notes.filter((note) => note.trashed)
          : notes.filter((note) => !note.archived && !note.trashed);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredNotes = sortNotes(
    baseNotes.filter((note) => {
      const matchesSearch =
        !normalizedQuery ||
        [note.title, note.content, ...(note.tags || [])].some((value) =>
          value.toLowerCase().includes(normalizedQuery)
        );

      const matchesTag = !selectedTag || note.tags.includes(selectedTag);

      return matchesSearch && matchesTag;
    })
  );

  const pinnedNotes = filteredNotes.filter((note) => note.pinned);
  const otherNotes = filteredNotes.filter((note) => !note.pinned);
  const hasFilters = Boolean(searchQuery || selectedTag);

  return (
    <div className="relative flex h-screen overflow-hidden bg-[#f6f1e7] text-stone-900">
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-20 bg-stone-950/35 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      <div
        className={`fixed left-0 top-0 z-30 h-full transition-transform duration-300 md:static md:translate-x-0 md:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar
          activeSection={activeSection}
          allTags={allTags}
          noteCount={noteCount}
          onClose={() => setSidebarOpen(false)}
          onSectionChange={handleSectionChange}
          onTagChange={(tag) => {
            setSelectedTag(tag);
            setSidebarOpen(false);
          }}
          selectedTag={selectedTag}
        />
      </div>

      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="border-b border-stone-200 bg-white/80 px-4 py-4 shadow-sm backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-2xl border border-stone-200 bg-white p-2.5 text-stone-600 transition hover:border-amber-300 hover:text-amber-700 md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search notes by title, description, or tag"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="w-full rounded-2xl border border-stone-200 bg-stone-50 py-3 pl-10 pr-11 text-sm text-stone-700 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-stone-400 transition hover:bg-stone-200 hover:text-stone-700"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {activeSection !== "trash" && (
              <button
                type="button"
                onClick={openCreateDialog}
                className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-amber-500 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-600"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">New Note</span>
              </button>
            )}
          </div>

          {(searchQuery || selectedTag) && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {searchQuery && (
                <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
                  Search: {searchQuery}
                </span>
              )}
              {selectedTag && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                  Tag: #{selectedTag}
                </span>
              )}
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-stone-500 transition hover:text-amber-700"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        <section className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
                Notes Manager
              </p>
              <h2 className="mt-1 text-3xl font-bold text-stone-900">
                {sectionMeta[activeSection].title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-500">
                {sectionMeta[activeSection].description}
              </p>
            </div>

            <div className="rounded-3xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-500 shadow-sm">
              Showing <span className="font-semibold text-stone-900">{filteredNotes.length}</span> of{" "}
              <span className="font-semibold text-stone-900">{baseNotes.length}</span> notes
            </div>
          </div>

          {filteredNotes.length === 0 ? (
            <EmptyState
              activeSection={activeSection}
              hasFilters={hasFilters}
              onClearFilters={clearFilters}
            />
          ) : (
            <div className="space-y-8">
              {activeSection === "all" && pinnedNotes.length > 0 && (
                <div>
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-stone-500">
                    <Pin className="h-4 w-4 text-amber-600" />
                    Pinned
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {pinnedNotes.map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        activeSection={activeSection}
                        onView={setSelectedNote}
                        onEdit={openEditDialog}
                        onPin={handlePinToggle}
                        onArchive={handleArchiveToggle}
                        onTrash={handleMoveToTrash}
                        onRestore={handleRestore}
                        onDeleteForever={handleDeleteForever}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div>
                {activeSection === "all" && otherNotes.length > 0 && (
                  <div className="mb-3 text-sm font-semibold text-stone-500">Others</div>
                )}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {(activeSection === "all" ? otherNotes : filteredNotes).map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      activeSection={activeSection}
                      onView={setSelectedNote}
                      onEdit={openEditDialog}
                      onPin={handlePinToggle}
                      onArchive={handleArchiveToggle}
                      onTrash={handleMoveToTrash}
                      onRestore={handleRestore}
                      onDeleteForever={handleDeleteForever}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {selectedNote && (
        <NoteDetailModal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
          onEdit={() => openEditDialog(selectedNote)}
        />
      )}

      {showCreateDialog && (
        <CreateNoteDialog
          note={editingNote}
          allTags={allTags}
          onSave={handleSaveNote}
          onClose={() => {
            setShowCreateDialog(false);
            setEditingNote(null);
          }}
        />
      )}
    </div>
  );
}

export default NoteKeepApp;
