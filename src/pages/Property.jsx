import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Heart, ArrowLeft, Phone, Mail, User } from "lucide-react";

function Property() {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetchPropertyDetail();
    checkFavorite();
  }, [id]);

  const fetchPropertyDetail = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/properties/${id}`);
      if (!response.ok) throw new Error("Property not found");

      const data = await response.json();
      setProperty(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const response = await fetch("http://localhost:5000/api/users/favorites", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setIsFavorite(data.some(fav => fav._id === id));
      }
    } catch {}
  };

  const toggleFavorite = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login first");

    try {
      const response = await fetch(
        `http://localhost:5000/api/users/favorites/${id}`,
        {
          method: isFavorite ? "DELETE" : "POST",
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (response.ok) {
        const data = await response.json();
        setIsFavorite(!isFavorite);
      }
    } catch {
      alert("Error updating favorites");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-emerald-400 text-xl">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-red-400 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-900">
      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-4 pt-6">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>

      {/* Property Content */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        {/* Image Section */}
        <div className="relative rounded-xl overflow-hidden bg-slate-800">
          <div className="w-full h-[450px]">
            {property.image ? (
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-500">
                No image available
              </div>
            )}
          </div>
          
          {/* Favorite Button */}
          <button
            onClick={toggleFavorite}
            className="absolute top-4 right-4 bg-slate-900/80 p-3 rounded-full hover:bg-slate-900 transition"
          >
            <Heart
              className={`w-6 h-6 ${
                isFavorite
                  ? "fill-red-500 text-red-500"
                  : "text-gray-400 hover:text-red-400"
              }`}
            />
          </button>
        </div>

        {/* Title & Price */}
        <div className="mt-6 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <div>
            <h1 className="text-3xl font-bold !text-slate-100">
              {property.title || "Untitled Property"}
            </h1>
            <div className="flex items-center gap-2 mt-2 text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <p>{property.location || "Location not specified"}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-emerald-400 text-2xl font-bold">
              {property.price ? `${property.price} ETB` : "Price not available"}
            </p>
            <p className="text-slate-500 text-sm">/ month</p>
          </div>
        </div>

        {/* Description */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold !text-slate-200 mb-3">Description</h2>
          <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
            <p className="text-slate-300 leading-relaxed">
              {property.description || "No description available for this property."}
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold !text-slate-200 mb-3">Contact Information</h2>
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-slate-700/50 p-2 rounded-lg">
                  <User className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Owner Name</p>
                  <p className="text-slate-200 font-medium">
                    {property.ownerId?.name || "Not provided"}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-slate-700/50 p-2 rounded-lg">
                  <Mail className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Email</p>
                  <p className="text-emerald-400">
                    {property.ownerId?.email || "Not provided"}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-slate-700/50 p-2 rounded-lg">
                  <Phone className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Phone</p>
                  <p className="text-emerald-400">
                    {property.ownerId?.phone || "Not provided"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Property;