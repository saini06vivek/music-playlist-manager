import { useState } from "react";
import { usePlaylists } from "../../context/PlaylistContext";
import PlaylistCard from "./PlaylistCard";
import PlaylistDetails from "./PlaylistDetails";
import Button from "../common/Button";
import Input from "../common/Input";
import Modal from "../common/Modal";

function PlaylistList() {
  const {
    playlists,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
  } = usePlaylists();

  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [activePlaylistId, setActivePlaylistId] = useState(null);

  const activePlaylist = playlists.find(
    (playlist) => playlist.id === activePlaylistId
  );

  const handleSave = () => {
    const success = editingId
      ? renamePlaylist(editingId, name)
      : createPlaylist(name);

    if (success) {
      setName("");
      setEditingId(null);
      setIsOpen(false);
    } else {
      alert("Please enter a unique playlist name.");
    }
  };

  const handleRename = (playlist) => {
    setEditingId(playlist.id);
    setName(playlist.name);
    setIsOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this playlist?")) {
      deletePlaylist(id);

      if (activePlaylistId === id) {
        setActivePlaylistId(null);
      }
    }
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200 p-5 md:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            My Playlists
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Create and manage your playlists.
          </p>
        </div>

        <Button
          onClick={() => {
            setEditingId(null);
            setName("");
            setIsOpen(true);
          }}
        >
          + Create Playlist
        </Button>
      </div>

      {playlists.length === 0 ? (
        <div className="text-center py-10 bg-slate-50 rounded-lg border border-dashed border-slate-300">
          <p className="text-slate-600 font-medium">
            No playlists created yet
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Create your first playlist.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {playlists.map((playlist) => (
            <PlaylistCard
              key={playlist.id}
              playlist={playlist}
              onRename={() => handleRename(playlist)}
              onDelete={() => handleDelete(playlist.id)}
              onSelect={() =>
                setActivePlaylistId(playlist.id)
              }
            />
          ))}
        </div>
      )}

      {activePlaylist && (
        <PlaylistDetails
          playlist={activePlaylist}
          onClose={() => setActivePlaylistId(null)}
        />
      )}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          {editingId ? "Rename Playlist" : "Create Playlist"}
        </h3>

        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter playlist name"
        />

        <div className="flex justify-end gap-2 mt-5">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 rounded-lg border border-slate-300 text-sm"
          >
            Cancel
          </button>

          <Button onClick={handleSave}>Save</Button>
        </div>
      </Modal>
    </section>
  );
}

export default PlaylistList;
