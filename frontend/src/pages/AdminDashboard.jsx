import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Shield, Users, Home, Calendar, DollarSign, ToggleLeft, ToggleRight, Trash2, Eye, Ban } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Stats State
  const [stats, setStats] = useState({
    total_users: 0,
    total_properties: 0,
    total_bookings: 0,
    total_revenue: 0
  });

  // Table lists
  const [usersList, setUsersList] = useState([]);
  const [propertiesList, setPropertiesList] = useState([]);
  const [bookingsList, setBookingsList] = useState([]);

  // Loadings
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/');
    } else if (user) {
      loadStats();
    }
  }, [user]);

  useEffect(() => {
    if (user && user.role === 'admin') {
      if (activeTab === 'users') fetchUsers();
      else if (activeTab === 'properties') fetchProperties();
      else if (activeTab === 'bookings') fetchBookings();
    }
  }, [activeTab]);

  const loadStats = async () => {
    try {
      const response = await axios.get('/admin/stats');
      if (response.data.status === 'success') {
        setStats(response.data.stats);
      }
    } catch (error) {
      console.error('Error fetching admin stats:', error);
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/admin/users');
      if (response.data.status === 'success') {
        setUsersList(response.data.data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/admin/properties');
      if (response.data.status === 'success') {
        setPropertiesList(response.data.data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/admin/bookings');
      if (response.data.status === 'success') {
        setBookingsList(response.data.data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleProperty = async (propertyId) => {
    try {
      const response = await axios.put(`/admin/properties/${propertyId}/toggle`);
      if (response.data.status === 'success') {
        setPropertiesList(prev => 
          prev.map(p => p.id === propertyId ? { ...p, is_active: response.data.is_active } : p)
        );
        loadStats();
      }
    } catch (error) {
      alert('Error changing property active status');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user account? All their listings and bookings will be removed.')) return;

    try {
      const response = await axios.delete(`/admin/users/${userId}`);
      if (response.data.status === 'success') {
        alert('User deleted successfully.');
        setUsersList(prev => prev.filter(u => u.id !== userId));
        loadStats();
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Delete failed.');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking as Admin?')) return;

    try {
      const response = await axios.put(`/bookings/${bookingId}/cancel`);
      if (response.data.status === 'success') {
        alert('Booking cancelled successfully.');
        setBookingsList(prev => 
          prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b)
        );
        loadStats();
      }
    } catch (error) {
      alert('Failed to cancel booking.');
    }
  };

  if (!user || user.role !== 'admin') {
    return <div className="text-center py-24 font-bold">Access Denied.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12">
        
        {/* Header Title */}
        <div className="flex items-center space-x-3 mb-8 border-b border-gray-100 dark:border-gray-800 pb-6">
          <Shield className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">Admin Dashboard</h1>
            <p className="text-xs text-gray-500 font-semibold mt-0.5">Control center for users, properties, reservations, and metrics.</p>
          </div>
        </div>

        {/* Top Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          <div className="bg-white dark:bg-gray-800 border p-6 rounded-3xl flex items-center space-x-4 shadow-sm hover:shadow-md transition">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/10 text-blue-500 rounded-2xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Users</p>
              <p className="text-2xl font-black text-gray-950 dark:text-white mt-0.5">{stats.total_users}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 border p-6 rounded-3xl flex items-center space-x-4 shadow-sm hover:shadow-md transition">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-500 rounded-2xl">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Properties</p>
              <p className="text-2xl font-black text-gray-950 dark:text-white mt-0.5">{stats.total_properties}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 border p-6 rounded-3xl flex items-center space-x-4 shadow-sm hover:shadow-md transition">
            <div className="p-3 bg-amber-50 dark:bg-amber-900/10 text-amber-500 rounded-2xl">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Reservations</p>
              <p className="text-2xl font-black text-gray-950 dark:text-white mt-0.5">{stats.total_bookings}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 border p-6 rounded-3xl flex items-center space-x-4 shadow-sm hover:shadow-md transition">
            <div className="p-3 bg-primary-light dark:bg-primary/5 text-primary rounded-2xl">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Revenue</p>
              <p className="text-2xl font-black text-gray-950 dark:text-white mt-0.5">${stats.total_revenue.toLocaleString()}</p>
            </div>
          </div>

        </div>

        {/* Tab Selection */}
        <div className="flex space-x-2 border-b border-gray-100 dark:border-gray-800 pb-4 mb-8 text-sm font-semibold overflow-x-auto no-scrollbar">
          {['overview', 'users', 'properties', 'bookings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl uppercase tracking-wider text-xs font-black transition ${
                activeTab === tab
                  ? 'bg-gray-950 dark:bg-white text-white dark:text-gray-950 shadow-md'
                  : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xl rounded-3xl p-8 transition-colors">
          
          {/* OVERVIEW INTRO */}
          {activeTab === 'overview' && (
            <div className="space-y-4 max-w-2xl">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Welcome to your Control Panel</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                As an administrator, you have full privileges to review and manage user listings, moderate user reviews, audit active guest bookings, modify profiles, and toggle properties visibility state.
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                Use the navigation tabs above to review records, deactivate listings that violate platform standards, or delete inactive/fraudulent accounts safely.
              </p>
            </div>
          )}

          {/* MANAGE USERS */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">Manage Users</h3>
              {loading ? (
                <div>Loading users...</div>
              ) : (
                <div className="overflow-x-auto no-scrollbar rounded-2xl border border-gray-100 dark:border-gray-700">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700 uppercase text-[10px] font-black tracking-wider">
                        <th className="px-6 py-4">Name</th>
                        <th className="px-6 py-4">Email</th>
                        <th className="px-6 py-4">Phone</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                      {usersList.map((usr) => (
                        <tr key={usr.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/20 transition">
                          <td className="px-6 py-4 font-bold flex items-center space-x-2">
                            <img src={usr.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=80&h=80&q=80'} className="w-7 h-7 rounded-full object-cover" />
                            <span>{usr.name}</span>
                          </td>
                          <td className="px-6 py-4 font-semibold text-gray-500">{usr.email}</td>
                          <td className="px-6 py-4 font-semibold text-gray-500">{usr.phone || 'N/A'}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                              usr.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {usr.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <button
                              onClick={() => handleDeleteUser(usr.id)}
                              disabled={usr.id === user.id}
                              className="text-red-500 hover:text-red-700 transition disabled:opacity-50"
                              title="Delete user"
                            >
                              <Trash2 className="w-4 h-4 mx-auto" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* MANAGE PROPERTIES */}
          {activeTab === 'properties' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">Manage Properties</h3>
              {loading ? (
                <div>Loading properties...</div>
              ) : (
                <div className="overflow-x-auto no-scrollbar rounded-2xl border border-gray-100 dark:border-gray-700">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700 uppercase text-[10px] font-black tracking-wider">
                        <th className="px-6 py-4">Property</th>
                        <th className="px-6 py-4">Host</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Price</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-center">Toggle</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                      {propertiesList.map((prop) => (
                        <tr key={prop.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/20 transition">
                          <td className="px-6 py-4 font-bold text-gray-900 dark:text-white max-w-xs truncate">{prop.title}</td>
                          <td className="px-6 py-4 font-semibold text-gray-500">{prop.host?.name}</td>
                          <td className="px-6 py-4 text-gray-500 font-semibold">{prop.category?.name}</td>
                          <td className="px-6 py-4 font-black">${parseFloat(prop.price_per_night).toLocaleString()}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                              prop.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                            }`}>
                              {prop.is_active ? 'Published' : 'Hidden'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <button
                              onClick={() => handleToggleProperty(prop.id)}
                              className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition"
                              title="Toggle Visibility"
                            >
                              {prop.is_active ? (
                                <ToggleRight className="w-6 h-6 text-emerald-500 mx-auto" />
                              ) : (
                                <ToggleLeft className="w-6 h-6 text-gray-400 mx-auto" />
                              )}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* MANAGE BOOKINGS */}
          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">Manage Bookings</h3>
              {loading ? (
                <div>Loading bookings...</div>
              ) : (
                <div className="overflow-x-auto no-scrollbar rounded-2xl border border-gray-100 dark:border-gray-700">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700 uppercase text-[10px] font-black tracking-wider">
                        <th className="px-6 py-4">Guest</th>
                        <th className="px-6 py-4">Property</th>
                        <th className="px-6 py-4">Dates</th>
                        <th className="px-6 py-4">Total</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                      {bookingsList.map((bk) => (
                        <tr key={bk.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/20 transition">
                          <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">{bk.user?.name}</td>
                          <td className="px-6 py-4 font-semibold text-gray-500 max-w-xs truncate">{bk.property?.title}</td>
                          <td className="px-6 py-4 text-xs font-semibold text-gray-500">
                            {new Date(bk.check_in).toLocaleDateString()} - {new Date(bk.check_out).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 font-black">${parseFloat(bk.total_price).toLocaleString()}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                              bk.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                            }`}>
                              {bk.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            {bk.status === 'confirmed' && (
                              <button
                                onClick={() => handleCancelBooking(bk.id)}
                                className="text-red-500 hover:text-red-700 transition"
                                title="Cancel Booking as Admin"
                              >
                                <Ban className="w-4 h-4 mx-auto" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

        </div>

      </main>
    </div>
  );
}
