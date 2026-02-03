/* eslint-disable @typescript-eslint/no-unused-vars */
import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin,Phone } from "lucide-react";
export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-6">
      <div className="container mx-auto px-4">
        
        {/* Top Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            
            {/* About */}
            <div>
                <Link href="/" className="inline-block mb-4">
                   <h2 className="text-2xl font-bold tracking-tight text-[#0f172a]">
                    BOOKSTORE<span className="text-blue-600">PHIMAHA.</span>
                   </h2>
                </Link>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    Your premier destination for books, magazines, and stationary. 
                    Inspiring readers worldwide since 2026.
                </p>
                <div className="flex items-center gap-4">
                    <Link href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-600 hover:text-white transition-colors">
                        <Facebook className="w-4 h-4" />
                    </Link>
                    <Link href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-600 hover:text-white transition-colors">
                        <Twitter className="w-4 h-4" />
                    </Link>
                    <Link href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-600 hover:text-white transition-colors">
                        <Instagram className="w-4 h-4" />
                    </Link>
                    <Link href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-600 hover:text-white transition-colors">
                        <Youtube className="w-4 h-4" />
                    </Link>
                </div>
            </div>

            {/* Links 1 */}
            <div>
                <h3 className="font-bold text-gray-900 mb-4">Explore</h3>
                <ul className="space-y-3 text-sm text-gray-500">
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">About Us</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Store Locations</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Events & Workshops</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Membership Program</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Gift Cards</Link></li>
                </ul>
            </div>

            {/* Links 2 */}
            <div>
                <h3 className="font-bold text-gray-900 mb-4">Help & Support</h3>
                 <ul className="space-y-3 text-sm text-gray-500">
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">FAQ</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Shipping & Delivery</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Returns & Refunds</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
                    <li><Link href="#" className="hover:text-blue-600 transition-colors">Terms of Service</Link></li>
                </ul>
            </div>

             {/* Contact */}
             <div>
                <h3 className="font-bold text-gray-900 mb-4">Contact Us Phimaha</h3>
                <ul className="space-y-4 text-sm text-gray-500">
                    <li className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                        <span>499/699 Street Varaguna, <br/>Literary District, NY 10012</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-blue-600" />
                        <span>+855 (088) 999-8899</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-blue-600" />
                        <span>Adming@reading.store</span>
                    </li>
                </ul>
            </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t text-center border-black pt-6 flex font-bold flex-col md:flex-row items-center text-xs 
            justify-between gap-4">
            <p className="text-gray-400">
                &copy; {new Date().getFullYear()} Bookstore Phimaha Shopping Online Market Place. All rights reserved.
            </p>
            <div className="flex items-center gap-2 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
                {/* Payment Icons Placeholder - using simple divs or text for now */}
                <span className="text-xs font-bold border rounded px-1 min-w-[30px] text-center">VISA</span>
                <span className="text-xs font-bold border rounded px-1 min-w-[30px] text-center">MC</span>
                <span className="text-xs font-bold border rounded px-1 min-w-[30px] text-center">PP</span>
                <span className="text-xs font-bold border rounded px-1 min-w-[30px] text-center">PAYPAL</span>
                <span className="text-xs font-bold border rounded px-1 min-w-[30px] text-center">TRUWELL</span>
                <span className="text-xs font-bold border rounded px-1 min-w-[30px] text-center">QPAY</span>
                <span className="text-xs font-bold border rounded px-1 min-w-[30px] text-center">PromptPay</span>
                <span className="text-xs font-bold border rounded px-1 min-w-[30px] text-center">TrueMoney</span>
                <span className="text-xs font-bold border rounded px-1 min-w-[30px] text-center">ShopeePay</span>
                
            </div>
        </div>
      </div>
    </footer>
  );
}
