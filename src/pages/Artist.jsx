import { useParams } from "react-router-dom";
import { useState,useEffect } from "react";
import { getAlbums } from "../services/itunes";
import { getTracks } from "../services/itunes";

function Artist() {
  const { id } = useParams();

  // later we'll fill these with API data
  const [albums, setAlbums] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [artistInfo, setArtistInfo] = useState(null);

  useEffect(() => {
  async function fetchAlbums() {
    const results = await getAlbums(id);
    setAlbums(results);
    setSelectedAlbum(results[0]); // auto select first album
  }

  fetchAlbums();
  }, [id]);

  useEffect(() => {
  async function fetchArtistInfo() {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${id}`);
    const data = await res.json();
    setArtistInfo(data.results[0]);
  }

  fetchArtistInfo();
}, [id]);

  useEffect(() => {
  if (!selectedAlbum) return;

  async function fetchTracks() {
    const results = await getTracks(selectedAlbum.collectionId);
    setTracks(results);
  }

  fetchTracks();
  }, [selectedAlbum]);

  

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
            <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Discography</h1>

        <button
          onClick={() => window.history.back()}
          className="px-4 py-2 rounded-lg border border-gray-300 text-sm hover:bg-gray-100 transition"
        >
          ← Back
        </button>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-[45%_55%] gap-6">

        {/* Albums (LEFT - smaller) */}
    <div className="bg-white rounded-xl p-6 shadow">
  <h2 className="font-semibold mb-4">Albums</h2>

  <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
    {albums
      .filter(album => album.artworkUrl100)  
      .map((album, index) => (
      <div
        key={album.collectionId || index}
        onClick={() => setSelectedAlbum(album)}
        className={`flex items-center gap-4 cursor-pointer p-3 rounded-lg transition
        ${
          selectedAlbum?.collectionId === album.collectionId
            ? "bg-gray-200"
            : "hover:bg-gray-100"
        }`}
      >
        {album.artworkUrl100 ? (
          <img
            src={album.artworkUrl100.replace("100x100", "200x200")}
            alt={album.collectionName}
            className="w-14 h-14 rounded-md shrink-0"
          />
        ) : (
          <div className="w-14 h-14 rounded-md bg-gray-200 shrink-0" />
        )}

        <p className="text-sm font-medium leading-tight">
          {album.collectionName}
        </p>
      </div>
    ))}
  </div>
</div>
        {/* Tracks (RIGHT - bigger) */}
       <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="font-semibold mb-4">Tracks</h2>

         <div className="space-y-1 max-h-[70vh] overflow-y-auto pr-2
          scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"> 
          {tracks.map((track, index) => (
            <div
              key={track.trackId || index}
              className="flex items-center justify-between border-b pb-2"
            >
              <p className="text-sm font-medium tracking-wide text-gray-800">
              {track.trackName}
            </p>

              <span className="text-xs text-gray-400 font-mono">
                {Math.floor(track.trackTimeMillis / 60000)}:
                {String(Math.floor((track.trackTimeMillis % 60000) / 1000)).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
        </div>
                {/* About Artist + Back Button */}
                {artistInfo && (
          <div className="mt-12 bg-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold mb-4">
              About {artistInfo.artistName}
            </h3>

            <div className="space-y-2 text-sm text-gray-700 leading-relaxed">
              <p>
                <span className="font-medium">Genre:</span>{" "}
                {artistInfo.primaryGenreName}
              </p>

              {artistInfo.country && (
                <p>
                  <span className="font-medium">Country:</span>{" "}
                  {artistInfo.country}
                </p>
              )}

              <p>
                {artistInfo.artistName} is known for contributions in the{" "}
                {artistInfo.primaryGenreName} genre. Explore albums and tracks above
                to experience their musical journey through Melodia.
              </p>
            </div>

            {artistInfo.artistLinkUrl && (
              <a
                href={artistInfo.artistLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-sm text-blue-600 hover:underline"
              >
                View on iTunes →
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Artist;