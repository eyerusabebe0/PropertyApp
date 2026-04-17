import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  RefreshCw,
  Search,
  Download,
  Mail,
  Phone,
  UserX
} from "lucide-react";

function Admin() {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("properties");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) return navigate("/login");

      const [pRes, uRes] = await Promise.all([
        fetch("http://localhost:5000/api/properties/admin/all", {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch("http://localhost:5000/api/users/admin/all", {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      const pData = await pRes.json();
      const uData = await uRes.json();

      setProperties(pData);
      setUsers(uData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateUserRole = async (id, role) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5000/api/admin/users/${id}/role`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ role })
    });

    setUsers(users.map(u => u._id === id ? { ...u, role } : u));
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete user?")) return;
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5000/api/admin/users/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });

    setUsers(users.filter(u => u._id !== id));
  };

  const filteredProperties = properties.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-emerald-400 animate-spin">
          <RefreshCw size={40} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      <div className="container mx-auto px-6 py-10">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400">
              Admin Dashboard
            </h1>
            <p className="text-slate-400">
              Manage users & properties
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            className="bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <RefreshCw size={18} /> Refresh
          </button>
        </div>

        {/* SEARCH */}
        <div className="mb-6 flex gap-3">
          <div className="flex items-center bg-slate-800 px-3 py-2 rounded-lg w-full border border-slate-600">
            <Search size={18} className="text-slate-400" />
            <input
              className="bg-transparent w-full ml-2 outline-none text-slate-200"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <Download size={18} /> Export
          </button>
        </div>

        {/* TABS */}
        <div className="flex gap-4 border-b border-slate-600 mb-6">
          <button
            onClick={() => setActiveTab("properties")}
            className={`pb-2 ${
              activeTab === "properties"
                ? "text-emerald-400 border-b-2 border-emerald-400"
                : "text-slate-400"
            }`}
          >
            Properties
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`pb-2 ${
              activeTab === "users"
                ? "text-emerald-400 border-b-2 border-emerald-400"
                : "text-slate-400"
            }`}
          >
            Users
          </button>
        </div>

        {/* PROPERTIES */}
        {activeTab === "properties" && (
          <div className="space-y-3">
            {filteredProperties.map(p => (
              <div
                key={p._id}
                className="bg-slate-800 border border-slate-600 p-4 rounded-xl flex justify-between"
              >
                <div>
                  <h3 className="text-emerald-400 font-bold">{p.title}</h3>
                  <p className="text-slate-400 text-sm">{p.location}</p>
                  <p className="text-slate-200">{p.price} ETB</p>
                </div>

                <span className="text-sm text-slate-400">{p.status}</span>
              </div>
            ))}
          </div>
        )}

        {/* USERS */}
        {activeTab === "users" && (
          <div className="space-y-3">
            {filteredUsers.map(u => (
              <div
                key={u._id}
                className="bg-slate-800 border border-slate-600 p-4 rounded-xl flex justify-between items-center"
              >
                <div>
                  <h3 className="text-emerald-400 font-bold">{u.name}</h3>

                  <div className="text-slate-400 text-sm flex items-center gap-2">
                    <Mail size={14} /> {u.email}
                  </div>

                  {u.phone && (
                    <div className="text-slate-400 text-sm flex items-center gap-2">
                      <Phone size={14} /> {u.phone}
                    </div>
                  )}
                </div>

                <div className="flex gap-2 items-center">
                  <select
                    value={u.role}
                    onChange={(e) => updateUserRole(u._id, e.target.value)}
                    className="bg-slate-900 border border-slate-600 px-2 py-1 rounded text-sm text-slate-200"
                  >
                    <option>user</option>
                    <option>owner</option>
                    <option>admin</option>
                  </select>

                  <button
                    onClick={() => deleteUser(u._id)}
                    className="bg-red-500/20 text-red-400 px-3 py-1 rounded hover:bg-red-500 hover:text-white flex items-center gap-1"
                  >
                    <UserX size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Admin;