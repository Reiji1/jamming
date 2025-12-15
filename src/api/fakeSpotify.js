const FAKE_TRACKS = [
  { id: "1", name: "Lose Yourself", artist: "Eminem", album: "8 Mile", uri: "spotify:track:1" },
  { id: "2", name: "Numb", artist: "Linkin Park", album: "Meteora", uri: "spotify:track:2" },
  { id: "3", name: "Blinding Lights", artist: "The Weeknd", album: "After Hours", uri: "spotify:track:3" },
  { id: "4", name: "Bad Guy", artist: "Billie Eilish", album: "WHEN WE ALL FALL ASLEEP...", uri: "spotify:track:4" },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function searchTracks(term) {
  await sleep(250); // pretend network delay
  const q = term.trim().toLowerCase();
  if (!q) return [];
  return FAKE_TRACKS.filter((t) =>
    (t.name + t.artist + t.album).toLowerCase().includes(q)
  );
}
