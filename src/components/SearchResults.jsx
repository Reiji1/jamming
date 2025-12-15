function Track({ track, onAdd }) {
  return (
    <li className="track">
      <div>
        <div className="track-title">{track.name}</div>
        <div className="track-sub">
          {track.artist} • {track.album}
        </div>
      </div>
      <button className="btn" onClick={() => onAdd(track)}>Add</button>
    </li>
  );
}

export default function SearchResults({ tracks, onAdd }) {
  return (
    <section className="card">
      <h2>Search Results</h2>
      <ul className="list">
        {tracks.map((t) => (
          <Track key={t.id} track={t} onAdd={onAdd} />
        ))}
      </ul>
    </section>
  );
}
