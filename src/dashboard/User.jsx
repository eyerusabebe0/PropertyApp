import React, { useState, useEffect } from "react";
import { MapPin, DollarSign } from "lucide-react";

function User() {
  const [favorites, setFavorites] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
    fetchFavorites();
  }, []);

  const fetchUser = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/users/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setUser(data);
  };

  const fetchFavorites = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/users/favorites", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setFavorites(data);
    setLoading(false);
  };

  const removeFavorite = async (id) => {
    const token = localStorage.getItem("token");
    await fetch(`http://localhost:5000/api/users/favorites/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setFavorites(favorites.filter((f) => f._id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-slate-300">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-6">

      <div className="bg-slate-800 border border-slate-600 rounded-xl p-6 mb-6">
        <h1 className="text-2xl font-bold">
          Welcome <span className="text-emerald-400">{user?.name}</span>
        </h1>
        <p className="text-slate-400">Your saved properties</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {favorites.map((item) => (
          <div key={item._id} className="bg-slate-800 border border-slate-600 rounded-xl overflow-hidden">

            <img src={item.image} className="h-40 w-full object-cover" />

            <div className="p-4">
              <h2 className="font-semibold text-slate-200">{item.title}</h2>

              <div className="flex items-center text-slate-400 text-sm gap-1 mt-1">
                <MapPin size={14} /> {item.location}
              </div>

              <div className="flex items-center text-emerald-400 font-semibold mt-2">
                <DollarSign size={14} /> {item.price}
              </div>

              <button
                onClick={() => removeFavorite(item._id)}
                className="mt-3 w-full bg-red-500/10 border border-red-400 text-red-400 py-2 rounded-lg hover:bg-red-500 hover:text-white"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default User;