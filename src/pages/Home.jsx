import { useEffect, useState,useRef } from "react";
import { searchArtist } from "../services/itunes";
import { Link } from "react-router-dom";

const featuredArtists = [
  {
    id: 442122051,
    name: "Frank Ocean",
    image:
      "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/3b/1f/9d/3b1f9d7e-6c9a-1b4d-9b63-5f6b3c6bbf3a/pr_source.png/400x400cc.jpg",
  },
  {
    id: 2715720,
    name: "Kanye West",
    image:
      "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/9b/69/86/9b6986a3-7b90-b9b7-9df1-f93c0e5b5d5c/pr_source.png/400x400cc.jpg",
  },
  {
    id: 159260351,
    name: "Drake",
    image:
      "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/df/07/5f/df075f6c-0d41-8d2c-4c2a-1f36d2b8e5c3/pr_source.png/400x400cc.jpg",
  },
];


function Home() {
  const [artists, setArtists] = useState([]);
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(0);
  const [featured, setFeatured] = useState([]);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
  async function loadFeatured() {
    const frank = await searchArtist("Frank Ocean");
    const kanye = await searchArtist("Kanye West");
    const drake = await searchArtist("Drake");

    const list = [frank[0], kanye[0], drake[0]];

    setFeatured(list);
    setFeaturedIndex(0);
  }

  loadFeatured();
}, []);


  //autorotate
  useEffect(() => {
  if (!featured.length) return;

  const id = setInterval(() => {
    setFeaturedIndex((prev) =>
      prev === featured.length - 1 ? 0 : prev + 1
    );
  }, 3500);

  return () => clearInterval(id);
}, [featured.length]);

  // Search artists
useEffect(() => {
  async function fetchArtists() {
    if (!query) {
      setArtists([]);
      return;
    }

    const results = await searchArtist(query);
    setArtists(results);
    setCurrent(0);
  }

  fetchArtists();
}, [query]);

    //Auto slide carousel
  useEffect(() => {
  if (!featured.length) return;

  const id = setInterval(() => {
    setFeaturedIndex((prev) =>
      prev === featured.length - 1 ? 0 : prev + 1
    );
  }, 3500);

  return () => clearInterval(id);
}, [featured.length]);


  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-2xl font-bold">Melodia</h1>
      </header>
      

      {/* //feature */}
      {featured.length > 0 && (
       <div className="flex justify-center mb-8">
       <Link to={`/artist/${featured[featuredIndex].artistId}`}>
    <img
      src={featured[featuredIndex].artworkUrl100.replace("100x100", "600x600")}
      alt={featured[featuredIndex].artistName}
      className={`w-60 h-60 rounded-2xl object-cover shadow-xl transition-all duration-500 ease-in-out
      ${fade ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
    />
     </Link>
        </div>
      )}

      {/* Search */}
        <div className="text-center mb-10">
      <h2 className="text-4xl font-extrabold tracking-tight mb-3">
      Explore Artists
    </h2>

<p className="text-gray-500 mb-4 text-sm tracking-wide">
  Search and explore albums, tracks and musical journeys.
</p>

  <input
    type="text"
    placeholder="Search…"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    className="border-b border-gray-400 bg-transparent px-2 py-2 w-full max-w-sm text-left outline-none focus:border-black transition"
  />
</div>
      {/* Artists Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {artists.map((artist) => (
          <Link key={artist.artistId} to={`/artist/${artist.artistId}`}>
            <div className="bg-white rounded-xl p-4 shadow hover:shadow-lg transition">
              <img
               src={artist.artworkUrl100.replace("100x100", "400x400")}
               alt={artist.artistName}
               className="w-full rounded mb-2"
              />
              <p className="text-center font-medium">
                {artist.artistName}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;