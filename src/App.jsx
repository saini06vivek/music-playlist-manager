
import { Music2, Headphones } from "lucide-react";
import SongLibrary from "./pages/SongLibrary";
import PlaylistList from "./components/playlists/PlaylistList";
import PlayerBar from "./components/player/PlayerBar";
import { PlaylistProvider } from "./context/PlaylistContext";

function App() {
  return (
    <PlaylistProvider>
      <div className="min-h-screen bg-[#f5f5f7] pb-28">
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-[#fa5364] text-white p-3 rounded-2xl">
                <Music2 size={24} />
              </div>

              <div>
                <h1 className="text-xl font-bold text-[#1d1d1f]">
                  SoundSpace
                </h1>
                <p className="text-xs text-slate-500">
                  Your personal music collection
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500">
              <Headphones size={18} />
              Your music space
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">
          <section className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm">
            <div className="max-w-xl">
              <p className="text-[#fa5364] font-semibold text-sm mb-3">
                YOUR MUSIC. YOUR MOMENTS.
              </p>

              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-tight">
                All your favourites,
                <span className="text-[#fa5364]"> in one place.</span>
              </h2>

              <p className="text-slate-500 mt-4 text-sm md:text-base leading-7">
                Explore your music library, build playlists and enjoy every beat.
              </p>
            </div>
          </section>

          <SongLibrary />
          <PlaylistList />
        </main>

        <PlayerBar />
      </div>
    </PlaylistProvider>
  );
}

export default App;
