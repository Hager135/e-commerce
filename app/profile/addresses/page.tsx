"use client";
import { useState, useEffect } from "react";
import { FiPlus, FiMapPin, FiTrash2, FiX, FiEdit } from "react-icons/fi";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

export default function AddressesPage() {
  const { data: session } = useSession();
  const [addresses, setAddresses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentAddressId, setCurrentAddressId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", details: "", phone: "", city: "" });

  const token = (session?.user as any)?.routeToken || (session?.user as any)?.userToken;

  const fetchAddresses = async () => {
    if (!token) return;
    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/addresses", {
        headers: { token: token },
      });
      const data = await res.json();
      if (data.status === "success") setAddresses(data.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchAddresses();
  }, [token]);

  const openEditModal = (addr: any) => {
    setIsEditing(true);
    setCurrentAddressId(addr._id);
    setFormData({ name: addr.name, details: addr.details, phone: addr.phone, city: addr.city });
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ name: "", details: "", phone: "", city: "" });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      const url = "https://ecommerce.routemisr.com/api/v1/addresses";
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "token": token },
        body: JSON.stringify(formData),
      });
      
      const data = await res.json();
      if (data.status === "success") {
        if (isEditing && currentAddressId) {
            await removeAddress(currentAddressId, true);
        }
        toast.success(isEditing ? "Address Updated!" : "Address Added!");
        setIsModalOpen(false);
        fetchAddresses();
      }
    } catch (err) {
      toast.error("Process failed");
    }
  };

  const removeAddress = async (id: string, silent = false) => {
    if (!token) return;
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${id}`, {
        method: "DELETE",
        headers: { token: token },
      });
      const data = await res.json();
      if (data.status === "success" && !silent) {
        toast.success("Address deleted");
        fetchAddresses();
      }
    } catch (err) { console.error(err); }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto min-h-screen font-sans">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 pb-8 border-b border-gray-50">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">My Addresses</h2>
          <p className="text-gray-500 mt-2 font-medium">Manage your delivery locations</p>
        </div>
        <button 
          onClick={openAddModal} 
          className="bg-[#198754] text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-[#157347] transition-all shadow-xl shadow-green-100/20 mt-6 md:mt-0 active:scale-95"
        >
          <FiPlus size={22} /> Add New Address
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#198754]"></div>
        </div>
      ) : addresses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-28 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
            <FiMapPin className="text-gray-200 text-5xl" />
          </div>
          <h3 className="text-xl font-bold text-gray-800">No Addresses Found</h3>
          <p className="text-gray-400 mt-2 max-w-xs text-center font-medium">
            Add your first delivery address to make checkout faster and easier.
          </p>
          <button 
            onClick={openAddModal} 
            className="mt-8 bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm"
          >
            <FiPlus size={18} /> Add Your First Address
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {addresses.map((addr: any) => (
            <div 
              key={addr._id} 
              className="p-6 rounded-[2rem] border border-gray-100 bg-white flex justify-between items-start hover:border-[#A3CFBB] hover:bg-[#F8FFF9] transition-all duration-300 group"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-[#F0FDF4] rounded-2xl flex items-center justify-center shrink-0">
                  <FiMapPin className="text-[#198754] text-2xl" />
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-bold text-gray-950 text-lg leading-tight">{addr.name}</h4>
                  <div className="flex flex-col">
                    <p className="text-gray-500 font-medium text-sm leading-relaxed">{addr.details}</p>
                    <p className="text-gray-400 font-medium text-sm">{addr.city}</p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 font-semibold text-xs pt-1">
                    <span>📞 {addr.phone}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 pt-1">
                <button 
                  onClick={() => openEditModal(addr)}
                  className="w-10 h-10 rounded-xl bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-[#E9FAF1] hover:text-[#198754] transition-all"
                >
                  <FiEdit size={16}/>
                </button>
                <button 
                  onClick={() => removeAddress(addr._id)} 
                  className="w-10 h-10 rounded-xl bg-[#FEF2F2] text-[#DC3545] flex items-center justify-center hover:bg-[#DC3545] hover:text-white transition-all"
                >
                  <FiTrash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-999 flex items-center justify-center bg-gray-950/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-12 shadow-2xl relative animate-in zoom-in-95 duration-300">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors">
              <FiX size={26} />
            </button>
            <h3 className="text-2xl font-extrabold text-gray-950 mb-10 text-center">
                {isEditing ? "Edit Address" : "Add Address"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input required placeholder="Address Name (e.g. Home)" value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-6 py-4.5 outline-none focus:border-[#A3CFBB] focus:bg-white transition-all" />
              <textarea required placeholder="Detailed Address" value={formData.details} onChange={(e)=>setFormData({...formData, details: e.target.value})} className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-6 py-4.5 h-32 outline-none focus:border-[#A3CFBB] focus:bg-white transition-all resize-none" />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="Phone" value={formData.phone} onChange={(e)=>setFormData({...formData, phone: e.target.value})} className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-6 py-4.5 outline-none focus:border-[#A3CFBB] focus:bg-white transition-all" />
                <input required placeholder="City" value={formData.city} onChange={(e)=>setFormData({...formData, city: e.target.value})} className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-6 py-4.5 outline-none focus:border-[#A3CFBB] focus:bg-white transition-all" />
              </div>
              <button type="submit" className="w-full py-4.5 rounded-xl font-bold bg-[#198754] text-white hover:bg-[#157347] active:scale-[0.98] transition-all text-base mt-6 shadow-lg shadow-green-100">
                {isEditing ? "Update Address" : "Save Address"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}