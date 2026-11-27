
import { formatDuration } from "../../utils/formatDuration";
import { usePlaylists } from "../../context/PlaylistContext";

function PlaylistDetails({ playlist, onClose }) {
  const {
    removeSongFromPlaylist,
    reorderSongs,
    playSong,
  } = usePlaylists();

  const totalDuration = playlist.songs.reduce(
    (total, song) => total + song.duration,
    0
  );

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 mt-5 shadow-sm">
      <div className="flex justify-between items-center mb-4 gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            {playlist.name}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {playlist.songs.length} songs · {formatDuration(totalDuration)}
          </p>
        </div>

        <button
          onClick={onClose}
          className="text-slate-500 hover:text-black"
        >
          Close
        </button>
      </div>

      {playlist.songs.length === 0 ? (
        <p className="text-center py-6 text-slate-500">
          This playlist is empty.
        </p>
      ) : (
        <div>
          {playlist.songs.map((song, index) => (
            <div
              key={song.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 py-3"
            >
              <div className="min-w-0">
                <h3 className="font-medium text-slate-800">
                  {song.title}
                </h3>
                <p className="text-sm text-slate-500">
                  {song.artist} · {formatDuration(song.duration)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => playSong(song, playlist.songs)}
                  className="bg-blue-600 text-white rounded-lg px-3 py-1.5 text-sm hover:bg-blue-700"
                >
                  ▶ Play
                </button>

                <button
                  disabled={index === 0}
                  onClick={() =>
                    reorderSongs(playlist.id, index, index - 1)
                  }
                  className="border rounded-md px-3 py-1 text-sm disabled:opacity-30"
                >
                  ↑
                </button>

                <button
                  disabled={index === playlist.songs.length - 1}
                  onClick={() =>
                    reorderSongs(playlist.id, index, index + 1)
                  }
                  className="border rounded-md px-3 py-1 text-sm disabled:opacity-30"
                >
                  ↓
                </button>

                <button
                  onClick={() =>
                    removeSongFromPlaylist(playlist.id, song.id)
                  }
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PlaylistDetails;
