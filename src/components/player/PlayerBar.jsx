
import { usePlaylists } from "../../context/PlaylistContext";

function PlayerBar() {
  const {
    currentSong,
    isPlaying,
    togglePlay,
    playNext,
    playPrevious,
  } = usePlaylists();

  if (!currentSong) {
    return (
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 px-5 py-4 text-center text-sm text-slate-500">
        Select a song to start playing
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 shadow-lg px-4 py-3 z-40">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-800 truncate">
            {currentSong.title}
          </h3>
          <p className="text-sm text-slate-500 truncate">
            {currentSong.artist}
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <button
            onClick={playPrevious}
            className="text-xl text-slate-600 hover:text-blue-600"
            title="Previous"
          >
            ⏮
          </button>

          <button
            onClick={togglePlay}
            className="bg-blue-600 text-white rounded-full w-10 h-10 hover:bg-blue-700"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? "Ⅱ" : "▶"}
          </button>

          <button
            onClick={playNext}
            className="text-xl text-slate-600 hover:text-blue-600"
            title="Next"
          >
            ⏭
          </button>
        </div>
      </div>
    </div>
  );
}

export default PlayerBar;
