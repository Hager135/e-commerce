import React from 'react';
import { 
  FaTruck, FaUndo, FaLock, FaHeadset, 
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, 
  FaFacebookF, FaTwitter, FaInstagram, FaYoutube 
} from 'react-icons/fa';
import { SiVisa, SiMastercard, SiPaypal } from 'react-icons/si';
import { IconType } from 'react-icons'; 
import Image from 'next/image';
import logo from '@/public/freshcart-logo.49f1b44d.svg';
import Link from 'next/link';


interface FeatureItemProps {
  icon: IconType;
  title: string;
  desc: string;
}

interface FooterColumnProps {
  title: string;
  children: React.ReactNode; 
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon: Icon, title, desc }) => (
  <div className="flex items-center gap-4 py-4 lg:py-0">
    <div className="text-[#0aad0a] text-3xl opacity-90">
      <Icon />
    </div>
    <div className="flex flex-col">
      <h4 className="text-[#212529] font-bold text-[15px] leading-tight">{title}</h4>
      <p className="text-[#5c6c75] text-[13px] mt-1">{desc}</p>
    </div>
  </div>
);

const FooterColumn: React.FC<FooterColumnProps> = ({ title, children }) => (
  <div className="flex flex-col gap-5">
    <h3 className="text-white font-bold text-[16px]">{title}</h3>
    <ul className="flex flex-col gap-3 text-[14px]">
      {children}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="w-full font-sans border-t border-gray-200">
      
      <div className="bg-[#f0f3f2]">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureItem icon={FaTruck} title="Free Shipping" desc="On orders over 500 EGP" />
            <FeatureItem icon={FaUndo} title="Easy Returns" desc="14-day return policy" />
            <FeatureItem icon={FaLock} title="Secure Payment" desc="100% secure checkout" />
            <FeatureItem icon={FaHeadset} title="24/7 Support" desc="Contact us anytime" />
          </div>
        </div>
      </div>

      <div className="bg-[#0b1320] text-[#9ba4b4] pt-16 pb-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-gray-800">
            
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="bg-white px-5 py-3 rounded-md w-fit shadow-sm">
                <Image src={logo} alt="FreshCart Logo" width={150} height={40} priority />
              </div>
              <p className="text-sm leading-relaxed text-[#8893a7]">
                FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.
              </p>
              <div className="flex flex-col gap-3 text-[13.5px]">
                <div className="flex items-center gap-3"><FaPhoneAlt className="text-[#0aad0a] text-xs" /> +1 (800) 123-4567</div>
                <div className="flex items-center gap-3"><FaEnvelope className="text-[#0aad0a] text-xs" /> support@freshcart.com</div>
                <div className="flex items-center gap-3"><FaMapMarkerAlt className="text-[#0aad0a] text-xs" /> 123 Commerce Street, New York, NY 10001</div>
              </div>
              <div className="flex gap-3 mt-2">
                {[<FaFacebookF />, <FaTwitter />, <FaInstagram />, <FaYoutube />].map((icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-full bg-[#1b2635] flex items-center justify-center border border-gray-700 hover:bg-[#0aad0a] hover:text-white transition-all duration-300">
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            <FooterColumn title="Shop">
              <li><Link href="/products" className="hover:text-[#0aad0a] transition-colors">All Products</Link></li>
              <li><Link href="/categories" className="hover:text-[#0aad0a] transition-colors">Categories</Link></li>
              <li><Link href="/brands" className="hover:text-[#0aad0a] transition-colors">Brands</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Electronics</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Men's Fashion</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Women's Fashion</Link></li>
            </FooterColumn>

            <FooterColumn title="Account">
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">My Account</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Order History</Link></li>
              <li><Link href="/wishlist" className="hover:text-[#0aad0a] transition-colors">Wishlist</Link></li>
              <li><Link href="/cart" className="hover:text-[#0aad0a] transition-colors">Shopping Cart</Link></li>
              <li><Link href="/login" className="hover:text-[#0aad0a] transition-colors">Sign In</Link></li>
              <li><Link href="/register" className="hover:text-[#0aad0a] transition-colors">Create Account</Link></li>
            </FooterColumn>

            <FooterColumn title="Support">
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Contact Us</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Help Center</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Shipping Info</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Returns & Refunds</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Track Order</Link></li>
            </FooterColumn>

            <FooterColumn title="Legal">
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Terms of Service</Link></li>
              <li><Link href="/" className="hover:text-[#0aad0a] transition-colors">Cookie Policy</Link></li>
            </FooterColumn>
          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[12px] text-[#6c757d]">© 2026 FreshCart. All rights reserved.</p>
            <div className="flex items-center gap-5 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <SiVisa size={30} />
              <SiMastercard size={30} />
              <SiPaypal size={25} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}