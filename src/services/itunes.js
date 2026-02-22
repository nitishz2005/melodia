export async function searchArtist(name) {
  const res = await fetch(
    `https://itunes.apple.com/search?term=${encodeURIComponent(
      name
    )}&entity=song&limit=20`
  );

  const data = await res.json();

  // remove duplicate artists
  const unique = [];
  const map = new Set();

  data.results.forEach((item) => {
    if (!map.has(item.artistId)) {
      map.add(item.artistId);
      unique.push(item);
    }
  });

  return unique;
}

export async function getAlbums(artistId) {
  const res = await fetch(
    `https://itunes.apple.com/lookup?id=${artistId}&entity=album`
  );

  const data = await res.json();

  // first item is artist info — remove it
  return data.results.slice(1);
}

export async function getTracks(albumId) {
  const res = await fetch(
    `https://itunes.apple.com/lookup?id=${albumId}&entity=song`
  );

  const data = await res.json();

  // first item is album info — remove it
  return data.results.slice(1);
}