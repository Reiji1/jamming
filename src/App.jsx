import { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";
import Playlist from "./components/Playlist";
import { searchTracks } from "./api/fakeSpotify";

export default function App() {
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const [playlistName, setPlaylistName] = useState("My Playlist");
  const [playlistTracks, setPlaylistTracks] = useState([]);

  const handleSearch = async (term) => {
    setIsSearching(true);
    try {
      const results = await searchTracks(term);
      setSearchResults(results);
    } finally {
      setIsSearching(false);
    }
  };

  const addTrack = (track) => {
    setPlaylistTracks((prev) =>
      prev.some((t) => t.id === track.id) ? prev : [...prev, track]
    );
  };

  const removeTrack = (track) => {
    setPlaylistTracks((prev) => prev.filter((t) => t.id !== track.id));
  };

  const savePlaylist = () => {
    const uris = playlistTracks.map((t) => t.uri);

    if (!playlistName.trim()) {
    alert("Please name your playlist.");
    return;
    }
    if (uris.length === 0) {
    alert("Add at least 1 track to your playlist.");
    return;
    }

    // This is exactly what we’ll send to Spotify later:
    console.log("PLAYLIST NAME:", playlistName);
    console.log("TRACK URIs:", uris);

    alert(`Ready to save "${playlistName}" with ${uris.length} tracks (check console).`);

    // optional reset (Spotify version often clears playlist after saving)
    // setPlaylistName("My Playlist");
    // setPlaylistTracks([]);
  };


  return (
    <div className="page">
      <h1 className="title">Jammming (Offline UI)</h1>

      <SearchBar onSearch={handleSearch} />

      {isSearching && <p>Searching…</p>}

      <div className="grid">
        <SearchResults tracks={searchResults} onAdd={addTrack} />
        <Playlist
          playlistName={playlistName}
          onPlaylistNameChange={setPlaylistName}
          tracks={playlistTracks}
          onRemove={removeTrack}
          onSave={savePlaylist}
        />
      </div>
    </div>
  );
}
