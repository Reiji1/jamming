function Track({ track, onRemove }) {
  return (
    <li className="track">
      <div>
        <div className="track-title">{track.name}</div>
        <div className="track-sub">
          {track.artist} • {track.album}
        </div>
      </div>
      <button className="btn" onClick={() => onRemove(track)}>Remove</button>
    </li>
  );
}

export default function Playlist({
  playlistName,
  onPlaylistNameChange,
  tracks,
  onRemove,
  onSave,
}) {
  return (
    <section className="card">
      <h2>Playlist</h2>
      <input
        className="playlist-name"
        value={playlistName}
        onChange={(e) => onPlaylistNameChange(e.target.value)}
      />

      <ul className="list">
        {tracks.map((t) => (
          <Track key={t.id} track={t} onRemove={onRemove} />
        ))}
      </ul>

      <button className="btn primary" onClick={onSave}>
        Save to Spotify (later)
      </button>
    </section>
  );
}
