import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const submit = () => onSearch(value);

  return (
    <div className="search-row">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search by song, artist, or album…"
        onKeyDown={(e) => e.key === "Enter" && submit()}
      />
      <button className="btn" onClick={submit}>Search</button>
    </div>
  );
}
