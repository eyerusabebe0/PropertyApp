import React, { useEffect, useState } from "react";

function Owner() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // FORM STATE
  const [form, setForm] = useState({
    title: "",
    price: "",
    location: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/properties/owner",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      setProperties(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // IMAGE VALIDATION
  const validateImage = (file) => {
    if (!file) return "Image required";

    const allowed = ["image/jpeg", "image/png", "image/jpg"];
    if (!allowed.includes(file.type)) {
      return "Only JPG, JPEG, PNG allowed";
    }

    if (file.size > 2 * 1024 * 1024) {
      return "Image must be less than 2MB";
    }

    return null;
  };

  // HANDLE CREATE PROPERTY
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      if (!form.image || !form.title || !form.price) {
        return setError("Title, price and image are required");
      }

      const res = await fetch(
        "http://localhost:5000/api/properties",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Error creating property");

      setProperties((prev) => [data, ...prev]);

      // reset form
      setForm({
        title: "",
        price: "",
        location: "",
        description: "",
        image: "",
      });
    } catch (err) {
      setError(err.message);
    }
  };

  // DELETE (ONLY DRAFT ALLOWED)
  const handleDelete = async (id, status) => {
    if (status === "published") {
      return alert("Published property cannot be deleted");
    }

    if (!window.confirm("Delete this property?")) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/properties/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Delete failed");

      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  // PUBLISH
  const handlePublish = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/properties/${id}/publish`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updated = await res.json();

      setProperties((prev) =>
        prev.map((p) => (p._id === id ? updated : p))
      );
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F14] text-white p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-emerald-400 mb-6">
        Owner Dashboard (Add Property)
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#111827] p-5 rounded-xl mb-6 grid gap-3"
      >
        <input
          placeholder="Title"
          className="p-2 bg-black border border-gray-700 rounded"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          placeholder="Price"
          type="number"
          className="p-2 bg-black border border-gray-700 rounded"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <input
          placeholder="Location"
          className="p-2 bg-black border border-gray-700 rounded"
          value={form.location}
          onChange={(e) =>
            setForm({ ...form, location: e.target.value })
          }
        />

        <textarea
          placeholder="Description"
          className="p-2 bg-black border border-gray-700 rounded"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        {/* IMAGE URL (PRODUCTION SAFE APPROACH) */}
        <input
          placeholder="Image URL (Cloudinary recommended)"
          className="p-2 bg-black border border-gray-700 rounded"
          value={form.image}
          onChange={(e) =>
            setForm({ ...form, image: e.target.value })
          }
        />

        <button className="bg-emerald-500 text-black py-2 rounded font-bold">
          Save as Draft
        </button>
      </form>

      {/* ERROR */}
      {error && (
        <p className="text-red-400 mb-3">{error}</p>
      )}

      {/* LIST */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {properties.map((p) => (
            <div
              key={p._id}
              className="bg-[#111827] p-4 rounded-xl"
            >
              <img
                src={p.image}
                className="h-40 w-full object-cover rounded"
              />

              <h2 className="font-bold mt-2">{p.title}</h2>
              <p className="text-emerald-400">{p.price} ETB</p>
              <p className="text-gray-400">{p.location}</p>

              <p
                className={`text-xs mt-2 inline-block px-2 py-1 rounded ${
                  p.status === "published"
                    ? "bg-emerald-500 text-black"
                    : "bg-yellow-500 text-black"
                }`}
              >
                {p.status}
              </p>

              {/* ACTIONS */}
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() =>
                    handleDelete(p._id, p.status)
                  }
                  className="bg-red-600 px-3 py-1 rounded text-sm"
                  disabled={p.status === "published"}
                >
                  Delete
                </button>

                {p.status === "draft" && (
                  <button
                    onClick={() => handlePublish(p._id)}
                    className="bg-emerald-500 text-black px-3 py-1 rounded text-sm"
                  >
                    Publish
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Owner;