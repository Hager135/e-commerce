"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMapPin, FiSettings, FiUser } from "react-icons/fi";
import { LuPackageSearch } from "react-icons/lu";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { name: "My Addresses", icon: <FiMapPin />, href: "/profile/addresses" },
    { name: "Settings", icon: <FiSettings />, href: "/profile/settings" },
  ];

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col">
      
      <section className="w-full h-60 flex items-center bg-[linear-gradient(135deg,#16A34A_0%,#22C55E_50%,#4ADE80_100%)] shrink-0">
        <div className="container mx-auto px-6 md:px-16">
           
           <div className="flex items-center gap-2 text-white/80 mb-4 text-[14px]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-medium">My Account</span>
          </div>
          
          {/* Banner Content */}
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-xl">
              <LuPackageSearch size={36} />
            </div>
            <div>
              <h1 className="text-white text-3xl md:text-4xl font-bold tracking-tight">My Account</h1>
              <p className="text-white/80 text-[15px]">Manage your profile and account settings</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-12 py-10 relative">
        <div className="flex flex-col md:flex-row gap-8 items-start">
            
          <aside className="w-full md:w-1/4">
            <div className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#00173A] mb-6 px-2">My Account</h2>
              <nav className="flex flex-col gap-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-[14px] transition-all ${
                      pathname === item.href 
                        ? "bg-[#16A34A] text-white shadow-md" 
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#16A34A]"
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          <section className="flex-1 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm min-h-125">
             {children}
          </section>

        </div>
      </div>
    </main>
  );
}