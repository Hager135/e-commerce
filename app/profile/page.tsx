"use client";
import { useSession } from "next-auth/react";
import { FiUser, FiMail, FiPhone, FiEdit, FiShield } from "react-icons/fi";
import PulseLoader from "react-spinners/PulseLoader";

export default function ProfilePage() {

  const { data: mySessionData, status } = useSession();

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center h-96">
        <PulseLoader color="#16A34A" />
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className="flex justify-center items-center h-96 text-gray-500 font-bold">
        Please sign in to view your profile.
      </div>
    );
  }

  const user = mySessionData?.user;
  const userName = user?.name || "Guest User";
  const userEmail = user?.email || "No email available";

  return (
    <div className="p-8 animate-in fade-in duration-700">
      <div className="mb-10">
        <h2 className="text-2xl font-extrabold text-[#00173A]">Account Information</h2>
        <p className="text-slate-500 font-medium">View and manage your personal profile details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-50/50 rounded-3xl p-8 border border-slate-100 flex flex-col items-center text-center">
          <div className="relative mb-4">
             <div className="w-24 h-24 bg-[#16A34A] rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-green-100">
                {userName.charAt(0).toUpperCase()}
             </div>
             <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md border border-slate-100 text-[#16A34A] hover:bg-[#16A34A] hover:text-white transition-all">
                <FiEdit size={14} />
             </button>
          </div>
          <h3 className="text-xl font-bold text-[#00173A]">{userName}</h3>
          <span className="bg-[#Eefcf2] text-[#16A34A] text-xs font-bold px-3 py-1 rounded-full mt-2">Verified Account</span>
        </div>

        <div className="space-y-4">
           <div className="flex items-center gap-4 p-4 bg-white border border-slate-50 rounded-2xl shadow-sm">
              <div className="w-11 h-11 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                <FiUser />
              </div>
              <div>
                <p className="text-[12px] font-bold text-slate-400 uppercase tracking-wider">Full Name</p>
                <p className="text-[#00173A] font-bold">{userName}</p>
              </div>
           </div>

           <div className="flex items-center gap-4 p-4 bg-white border border-slate-50 rounded-2xl shadow-sm">
              <div className="w-11 h-11 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                <FiMail />
              </div>
              <div>
                <p className="text-[12px] font-bold text-slate-400 uppercase tracking-wider">Email Address</p>
                <p className="text-[#00173A] font-bold">{userEmail}</p>
              </div>
           </div>

        </div>
      </div>

      <div className="mt-10 p-6 bg-[#F0FDF4] rounded-[2rem] border border-[#DCFCE7] flex items-center gap-4">
         <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#16A34A] shadow-sm shrink-0">
            <FiShield size={24} />
         </div>
         <div>
            <h4 className="font-bold text-[#16A34A]">Privacy & Security</h4>
            <p className="text-[#16A34A]/70 text-sm font-medium">Your data is encrypted and secure.</p>
         </div>
      </div>
    </div>
  );
}