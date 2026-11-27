
import { useEffect, useState } from "react";
import { getSongs } from "../services/songService";
import SongRow from "../components/songs/SongRow";
import { usePlaylists } from "../context/PlaylistContext";

function SongLibrary() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const {
    playlists,
    addSongToPlaylist,
    playSong,
    setLibrarySongs,
  } = usePlaylists();

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const data = await getSongs();
        setSongs(data);
        setLibrarySongs(data);
      } catch {
        setError("Failed to load songs.");
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  const genres = ["All", ...new Set(songs.map((song) => song.genre))];

  const filteredSongs = songs.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase());

    const matchesGenre = genre === "All" || song.genre === genre;

    return matchesSearch && matchesGenre;
  });

  const handleAddSong = (song, playlistId) => {
    if (!playlistId) return;

    const playlist = playlists.find(
      (item) => item.id === Number(playlistId)
    );

    if (playlist?.songs.some((item) => item.id === song.id)) {
      alert("Song already exists in this playlist.");
      return;
    }

    addSongToPlaylist(Number(playlistId), song);
    alert("Song added successfully!");
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200 p-5 md:p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-800">Song Library</h2>
        <p className="text-sm text-slate-500 mt-1">
          Browse and add songs to your playlists.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <input
          type="text"
          placeholder="Search by song or artist..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:flex-1 border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
        />

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
        >
          {genres.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Genres" : item}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-center py-8 text-slate-500">Loading songs...</p>
      ) : error ? (
        <p className="text-center py-8 text-red-500">{error}</p>
      ) : filteredSongs.length === 0 ? (
        <p className="text-center py-8 text-slate-500">No songs found.</p>
      ) : (
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          {filteredSongs.map((song) => (
            <div
              key={song.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 border-b border-slate-100 last:border-0"
            >
              <div className="flex-1 min-w-0">
                <SongRow song={song} />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => playSong(song, songs)}
                  className="bg-blue-600 text-white rounded-lg px-3 py-2 text-sm hover:bg-blue-700"
                >
                  ▶ Play
                </button>

                <select
                  defaultValue=""
                  className="border border-slate-300 rounded-lg p-2 text-sm"
                  onChange={(e) => {
                    if (e.target.value) {
                      handleAddSong(song, e.target.value);
                      e.target.value = "";
                    }
                  }}
                  disabled={playlists.length === 0}
                >
                  <option value="">Add to playlist</option>
                  {playlists.map((playlist) => (
                    <option key={playlist.id} value={playlist.id}>
                      {playlist.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default SongLibrary;
