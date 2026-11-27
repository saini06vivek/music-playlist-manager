
function PlaylistCard({ playlist, onRename, onDelete, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-blue-300"
    >
      <div>
        <h3 className="font-semibold text-slate-800">
          {playlist.name}
        </h3>

        <p className="text-sm text-slate-500 mt-1">
          {playlist.songs.length} songs
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRename();
          }}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Rename
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="text-sm text-red-600 hover:text-red-800"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default PlaylistCard;
