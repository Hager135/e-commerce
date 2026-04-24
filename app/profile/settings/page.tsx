"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { signOut, useSession } from "next-auth/react"; 
import { FiUser, FiLock, FiEye, FiEyeOff, FiSave } from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { updateUserAction, updatePasswordAction } from "./updateAction"; 

export default function SettingsPage() {
  const { data: session } = useSession(); 
  const [showPass, setShowPass] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isUpdatingPass, setIsUpdatingPass] = useState(false);
  
  const [profileInfo, setProfileInfo] = useState({ name: "", email: "", phone: "" });
  const [passwords, setPasswords] = useState({ currentPassword: "", password: "", rePassword: "" });

  const inputCls = "w-full border border-gray-200 rounded-lg px-4 py-2 text-[13px] focus:border-[#0aad0a] focus:ring-1 focus:ring-green-100 outline-none transition-all placeholder:text-gray-300 bg-white";

  useEffect(() => {
    if (session?.user) {
      const user = session.user as any;
      setUserData(user);
      setProfileInfo({ 
        name: user.name || "", 
        email: user.email || "", 
        phone: user.phone || "" 
      });
    } else {
      // Fallback للـ localStorage لو السيشن غير متاح
      const savedUser = localStorage.getItem("userData");
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        setUserData(parsed);
        setProfileInfo({ 
          name: parsed.name || "", 
          email: parsed.email || "", 
          phone: parsed.phone || "" 
        });
      }
    }
  }, [session]);

  const handleLogoutFlow = (msg: string) => {
    toast.success(msg, { duration: 4000 });
    localStorage.removeItem("userData");
    localStorage.removeItem("userToken");
    setTimeout(() => {
      signOut({ redirect: true, callbackUrl: "/login" });
    }, 2000);
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingProfile(true);
    try {
      const result = await updateUserAction(profileInfo);
      if (result && result.success) {
        handleLogoutFlow("Profile updated! Redirecting to login...");
      } else {
        toast.error(result?.message || "Update failed");
      }
    } catch (err) {
      toast.error("Network error");
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.password !== passwords.rePassword) {
      toast.error("Passwords do not match!");
      return;
    }
    setIsUpdatingPass(true);
    try {
      const result = await updatePasswordAction(passwords);
      if (result && result.success) {
        handleLogoutFlow("Password changed! Redirecting to login...");
      } else { 
        toast.error(result?.message || "Invalid password"); 
      }
    } catch (err) {
      toast.error("Error updating password");
    } finally {
      setIsUpdatingPass(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-700 max-w-4xl mx-auto p-4">
      
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-gray-50/20">
          <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
            <FiUser size={16} className="text-[#0aad0a]" />
          </div>
          <div>
            <h2 className="text-gray-800 font-bold text-[15px]">Profile Information</h2>
            <p className="text-gray-500 text-[12px]">Update your personal details</p>
          </div>
        </div>

        <form onSubmit={handleUpdateProfile} className="p-5 flex flex-col gap-4">
          <div className="space-y-1">
            <label className="block text-gray-700 font-semibold text-[13px]">Full Name</label>
            <input 
              type="text" 
              value={profileInfo.name} 
              onChange={(e)=> setProfileInfo({...profileInfo, name: e.target.value})}
              placeholder="Enter your full name"
              className={inputCls} 
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-gray-700 font-semibold text-[13px]">Email Address</label>
            <input 
              type="email" 
              value={profileInfo.email} 
              onChange={(e)=> setProfileInfo({...profileInfo, email: e.target.value})}
              placeholder="Enter your email"
              className={inputCls} 
            />
          </div>

          <div className="space-y-1">
            <label className="block text-gray-700 font-semibold text-[13px]">Phone Number</label>
            <input 
              type="tel" 
              value={profileInfo.phone} 
              onChange={(e)=> setProfileInfo({...profileInfo, phone: e.target.value})}
              placeholder="01xxxxxxxxx"
              className={inputCls} 
            />
          </div>

          <button
            type="submit"
            disabled={isUpdatingProfile}
            className="self-start flex items-center gap-2 bg-[#0aad0a] hover:bg-[#089608] disabled:opacity-70 active:scale-95 text-white font-bold text-[13px] px-6 py-2 rounded-xl transition-all shadow-sm mt-2"
          >
            {isUpdatingProfile ? <AiOutlineLoading3Quarters className="animate-spin" /> : <><FiSave size={14} /> Save Changes</>}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <h3 className="text-gray-800 font-bold text-[15px] mb-4">Account Information</h3>
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between py-2.5 border-b border-gray-50">
            <span className="text-gray-500 text-[13px]">User ID</span>
            <span className="text-gray-700 text-[12px] font-mono select-all">
                {(session?.user as any)?.id || userData?._id || userData?.id || "—"}
            </span>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="text-gray-500 text-[13px]">Role</span>
            <span className="bg-green-50 text-[#0aad0a] text-[11px] font-bold px-3 py-0.5 rounded-full border border-green-100 uppercase">
              {userData?.role || (session?.user as any)?.role || "User"}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-gray-50/20">
          <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <FiLock size={16} className="text-amber-500" />
          </div>
          <div>
            <h2 className="text-gray-800 font-bold text-[15px]">Change Password</h2>
            <p className="text-gray-500 text-[12px]">Update your account password</p>
          </div>
        </div>

        <form onSubmit={handleUpdatePassword} className="p-5 flex flex-col gap-4">
          <div className="space-y-1">
            <label className="block text-gray-700 font-semibold text-[13px]">Current Password</label>
            <div className="relative">
              <input 
                type={showPass ? "text" : "password"} 
                value={passwords.currentPassword} 
                onChange={(e) => setPasswords({...passwords, currentPassword: e.target.value})}
                placeholder="Enter your current password"
                className={inputCls + " focus:border-amber-500 focus:ring-amber-50"} 
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-gray-700 font-semibold text-[13px]">New Password</label>
            <input 
              type={showPass ? "text" : "password"} 
              value={passwords.password} 
              onChange={(e) => setPasswords({...passwords, password: e.target.value})}
              placeholder="Enter your new password"
              className={inputCls + " focus:border-amber-500 focus:ring-amber-50"} 
            />
            <p className="text-gray-400 text-[11px] mt-1">Must be at least 6 characters</p>
          </div>

          <div className="space-y-1">
            <label className="block text-gray-700 font-semibold text-[13px]">Confirm New Password</label>
            <input 
              type={showPass ? "text" : "password"} 
              value={passwords.rePassword} 
              onChange={(e) => setPasswords({...passwords, rePassword: e.target.value})}
              placeholder="Confirm your new password"
              className={inputCls + " focus:border-amber-500 focus:ring-amber-50"} 
            />
          </div>

          <button
            type="submit"
            disabled={isUpdatingPass}
            className="self-start flex items-center gap-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-70 active:scale-95 text-white font-bold text-[13px] px-6 py-2 rounded-xl transition-all shadow-sm mt-2"
          >
            {isUpdatingPass ? <AiOutlineLoading3Quarters className="animate-spin" /> : <><FiLock size={14} /> Change Password</>}
          </button>
        </form>
      </div>
    </div>
  );
}