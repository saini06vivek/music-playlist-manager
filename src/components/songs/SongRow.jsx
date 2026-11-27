
import { formatDuration } from "../../utils/formatDuration";

function SongRow({ song }) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-4 border-b border-slate-100 last:border-b-0 hover:bg-slate-50">
      <div>
        <h3 className="font-medium text-slate-800">
          {song.title}
        </h3>

        <p className="text-sm text-slate-500 mt-1">
          {song.artist} · {song.genre}
        </p>
      </div>

      <span className="text-sm text-slate-500 whitespace-nowrap">
        {formatDuration(song.duration)}
      </span>
    </div>
  );
}

export default SongRow;
