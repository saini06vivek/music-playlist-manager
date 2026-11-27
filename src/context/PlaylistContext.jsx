
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const PlaylistContext = createContext();

export function PlaylistProvider({ children }) {
  const [playlists, setPlaylists] = useState(() => {
    try {
      const saved = localStorage.getItem("playlists");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [librarySongs, setLibrarySongs] = useState([]);

  useEffect(() => {
    localStorage.setItem("playlists", JSON.stringify(playlists));
  }, [playlists]);

  const createPlaylist = (name) => {
    const trimmedName = name.trim();

    if (
      !trimmedName ||
      playlists.some((p) => p.name.toLowerCase() === trimmedName.toLowerCase())
    ) return false;

    setPlaylists((prev) => [
      ...prev,
      { id: Date.now(), name: trimmedName, songs: [] },
    ]);
    return true;
  };

  const renamePlaylist = (id, newName) => {
    const trimmedName = newName.trim();

    if (
      !trimmedName ||
      playlists.some(
        (p) => p.id !== id && p.name.toLowerCase() === trimmedName.toLowerCase()
      )
    ) return false;

    setPlaylists((prev) =>
      prev.map((p) => p.id === id ? { ...p, name: trimmedName } : p)
    );
    return true;
  };

  const deletePlaylist = (id) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
  };

  const addSongToPlaylist = (playlistId, song) => {
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id !== playlistId || p.songs.some((s) => s.id === song.id)) {
          return p;
        }
        return { ...p, songs: [...p.songs, song] };
      })
    );
  };

  const removeSongFromPlaylist = (playlistId, songId) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId
          ? { ...p, songs: p.songs.filter((s) => s.id !== songId) }
          : p
      )
    );
  };

  const reorderSongs = (playlistId, fromIndex, toIndex) => {
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id !== playlistId) return p;
        if (
          toIndex < 0 || toIndex >= p.songs.length ||
          fromIndex < 0 || fromIndex >= p.songs.length
        ) return p;

        const updatedSongs = [...p.songs];
        const [movedSong] = updatedSongs.splice(fromIndex, 1);
        updatedSongs.splice(toIndex, 0, movedSong);

        return { ...p, songs: updatedSongs };
      })
    );
  };

  const playSong = (song, songs = librarySongs) => {
    setLibrarySongs(songs);
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (currentSong) setIsPlaying((prev) => !prev);
  };

  const playNext = () => {
    if (!currentSong || librarySongs.length === 0) return;
    const index = librarySongs.findIndex((s) => s.id === currentSong.id);
    const nextSong = librarySongs[(index + 1) % librarySongs.length];
    setCurrentSong(nextSong);
    setIsPlaying(true);
  };

  const playPrevious = () => {
    if (!currentSong || librarySongs.length === 0) return;
    const index = librarySongs.findIndex((s) => s.id === currentSong.id);
    const previousSong =
      librarySongs[(index - 1 + librarySongs.length) % librarySongs.length];
    setCurrentSong(previousSong);
    setIsPlaying(true);
  };

  return (
    <PlaylistContext.Provider
      value={{
        playlists,
        createPlaylist,
        renamePlaylist,
        deletePlaylist,
        addSongToPlaylist,
        removeSongFromPlaylist,
        reorderSongs,
        currentSong,
        isPlaying,
        playSong,
        togglePlay,
        playNext,
        playPrevious,
        setLibrarySongs,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
}

export const usePlaylists = () => useContext(PlaylistContext);
