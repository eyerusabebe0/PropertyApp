import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Heart, Home as HomeIcon, Filter } from "lucide-react";

function Home() {
  const [location, setLocation] = useState("");
  const [keyword, setKeyword] = useState("");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchProperties();
    fetchFavorites();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/properties");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setProperties(data);
      setError(null);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const response = await fetch("http://localhost:5000/api/users/favorites", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setFavorites(data.map(f => f._id));
      }
    } catch {}
  };

  const toggleFavorite = async (propertyId) => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Login first");

    const isFav = favorites.includes(propertyId);

    try {
      const response = await fetch(
        `http://localhost:5000/api/users/favorites/${propertyId}`,
        {
          method: isFav ? "DELETE" : "POST",
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const data = await response.json();
      setFavorites(data.map(f => f._id || f));
    } catch {
      alert("Error updating favorites");
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const query = new URLSearchParams();
      if (location) query.append("location", location);
      if (keyword) query.append("keyword", keyword);

      const res = await fetch(`http://localhost:5000/api/properties?${query}`);
      const data = await res.json();
      setProperties(data);
    } finally {
      setLoading(false);
    }
  };

  const PropertyCard = ({ item }) => {
    const isFavorite = favorites.includes(item._id);

    return (
      <div className="bg-[#1f2937] border border-gray-700 rounded-xl overflow-hidden hover:border-emerald-500/40 transition">
        <div className="relative">
          <img
            src={item.image || "/default.jpg"}
            alt=""
            className="w-full h-52 object-cover"
          />
          <button
            onClick={() => toggleFavorite(item._id)}
            className="absolute top-3 right-3 bg-[#111827]/80 p-2 rounded-full"
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite
                  ? "fill-red-500 text-red-500"
                  : "text-gray-400 hover:text-red-400"
              }`}
            />
          </button>
        </div>

        <div className="p-4">
          <h3 className="text-white font-semibold truncate">{item.title}</h3>

          <div className="flex items-center gap-1 text-gray-400 text-sm mt-1">
            <MapPin className="w-4 h-4 text-emerald-400" />
            {item.location}
          </div>

          <p className="text-emerald-400 font-bold mt-2">
            {item.price} ETB
          </p>

          <Link
            to={`/property/${item._id}`}
            className="block mt-3 text-center bg-emerald-500 text-white py-2 rounded-lg text-sm hover:bg-emerald-600 transition"
          >
            View
          </Link>
        </div>
      </div>
    );
  };

  if (loading && properties.length === 0)
    return (
      <div className="flex justify-center py-20 text-gray-400">
        Loading...
      </div>
    );

  return (
   <main className="min-h-screen bg-slate-900">
      
      {/* HERO */}
      <section className="text-center py-12 px-4">
        <h1 className="text-3xl sm:text-5xl font-bold !text-slate-200 mb-4">
  Find Your <span className="text-emerald-400">Property</span>
</h1>
        <p className="text-gray-400 text-sm sm:text-base">
          Simple search. Real results.
        </p>
      </section>

      {/* SEARCH */}
      <section className="max-w-4xl mx-auto px-4 mb-10">
       
          <div className="flex flex-col sm:flex-row gap-3">
            
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-3 text-emerald-400 w-4 h-4" />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 py-2  rounded-lg  bg-slate-800 border border-slate-600 text-slate-200"
              >
                <option value="">All Locations</option>
                <option value="Bole">Bole</option>
                <option value="Piassa">Piassa</option>
              </select>
            </div>

            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 text-emerald-400 w-4 h-4" />
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search..."
                className="w-full pl-10 py-2 bg-slate-800 border border-slate-600 text-slate-200"
              />
            </div>

            <button
              onClick={handleSearch}
              className="bg-emerald-500 px-5 py-2 rounded-lg text-white hover:bg-emerald-600"
            >
              Search
            </button>
          </div>
     
      </section>

      {/* RESULTS */}
      <section className="px-4 max-w-7xl mx-auto pb-12">
        <h2 className="!text-white text-xl mb-6">
          {properties.length} Properties
        </h2>

        {properties.length === 0 ? (
          <p className="text-gray-400">No properties found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((item) => (
              <PropertyCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;