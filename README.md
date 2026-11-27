# 🎵 Music Playlist Manager

A modern and responsive Music Playlist Manager built with React, Vite, and Tailwind CSS. Manage your favourite songs, create custom playlists, and enjoy a simple music player experience.

## ✨ Features

- 🎵 Browse songs with title, artist, genre, and duration.
- 🔍 Search songs by title or artist.
- 🎼 Filter songs by genre.
- ➕ Create custom playlists.
- ✏️ Rename existing playlists.
- 🗑️ Delete playlists with confirmation.
- 🎧 Add and remove songs from playlists.
- 🚫 Prevent duplicate songs.
- ↕️ Reorder playlist songs using up/down buttons.
- ▶️ Play, pause, next, and previous controls.
- ⏱️ Display total playlist duration and song count.
- 💾 Save playlists using Local Storage.
- 📱 Responsive design for mobile, tablet, and desktop.

## 🛠️ Technologies Used

- React.js
- Vite
- Tailwind CSS
- JavaScript
- Axios
- Lucide React
- Local Storage

## 📁 Project Structure

```text
music-playlist-manager/
│
├── public/
│   └── songs.json
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── player/
│   │   ├── playlists/
│   │   └── songs/
│   │
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/saini06vivek/music-playlist-manager.git
```

### 2. Open the project folder

```bash
cd music-playlist-manager
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 📂 Data Management

- Song data is fetched from `public/songs.json` using Axios.
- Playlist information is stored in browser Local Storage.
- Created playlists remain saved after refreshing the page.

## 🎮 Music Player

The application includes simulated music playback controls:

- Play / Pause
- Next Song
- Previous Song

**Note:** Actual audio streaming is not implemented.

## 👨‍💻 Author

**Vivek Saini**

GitHub: [@saini06vivek](https://github.com/saini06vivek)

## 📄 License

This project was created for educational and frontend development purposes.

---

⭐ If you like this project, consider giving it a star on GitHub!