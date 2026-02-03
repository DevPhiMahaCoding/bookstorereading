/* eslint-disable @next/next/no-img-element */
import { ArrowRight } from "lucide-react";
import Link from "next/link";
export function Hero() {
  return (
    <section className="bg-gray-50 py-6 md:py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-[400px]">
          
          {/* Main Hero Banner */}
          <div className="md:col-span-8 lg:col-span-9 relative rounded-xl overflow-hidden bg-blue-900 text-white flex flex-col md:flex-row items-center justify-between px-8 md:px-16 shadow-lg group cursor-pointer">
            {/* Background Pattern/Gradient */}
            <div className="absolute inset-0 bg-linear-gradient-to-r from-blue-900 to-blue-600 opacity-90 z-0"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=2228&q=80')] bg-cover bg-center mix-blend-overlay opacity-30 z-0 transition-transform duration-700 group-hover:scale-105"></div>
            
            <div className="relative z-10 max-w-xl py-8">
              <span className="inline-block py-1 px-3 rounded-full bg-yellow-400 text-blue-900 text-xs font-bold mb-4">
                BOOK OF THE MONTH BOOK IT
              </span>
              <h2 className="text-3xl md:text-3xl font-bold mb-3 leading-tight">
                BOOK STORE EVERYDAY <br/> <span className="text-yellow-600">OHPHIJA SMILE READING BOOK...!</span> 
              </h2>
              <Link 
                href="#"
                className="inline-flex items-center gap-2 bg-white text-blue-900 px-6 py-3 rounded-md font-semibold hover:bg-yellow-400 transition-colors"
              >
                SHOP SMILE NOW <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Add Book Image */}
            <div className="relative z-10 mt-8 md:mt-0 hidden lg:block transform rotate-12 transition-transform duration-500 group-hover:rotate-0">
              <div className="w-48 h-72 bg-white rounded shadow-2xl overflow-hidden border-4 border-white/20">
                  <img
                    src="https://api.chulabook.com/images/pid-159840.jpg" 
                    alt="Book of the Month" 
                    className="w-full h-full object-cover"
                  />
              </div>
            </div>
            {/* Add Book Image */}
            <div className="relative z-10 mt-8 md:mt-0 hidden lg:block transform rotate-12 transition-transform duration-500 group-hover:rotate-0">
              <div className="w-48 h-72 bg-white rounded shadow-2xl overflow-hidden border-4 border-white/20">
                  <img
                    src="https://api.chulabook.com/images/pid-6419.jpg" 
                    alt="Book of the Month" 
                    className="w-full h-full object-cover"
                  />
              </div>
            </div>

            {/* Add Book Image */}
            <div className="relative z-10 mt-8 md:mt-0 hidden lg:block transform rotate-12 transition-transform duration-500 group-hover:rotate-0">
              <div className="w-48 h-72 bg-white rounded shadow-2xl overflow-hidden border-4 border-white/20">
                  <img
                    src="https://api.chulabook.com/images/pid-6891.jpg" 
                    alt="Book of the Month" 
                    className="w-full h-full object-cover"
                  />
             </div>
            </div>
            {/* Add Macbook Image */}
            <div className="relative z-10 mt-8 md:mt-0 hidden xl:block transform -rotate-6 transition-transform duration-500
             group-hover:rotate-0">
              <div className="w-48 h-72 bg-white rounded-lg shadow-2xl overflow-hidden border-4 border-white/20">
                  <img
                    src="https://www.gooshared.com/img/2026/1769770483.png" 
                    alt="Phimaha Pro Macbook" 
                    className="w-full h-full object-cover"
                  />
              </div>
            </div>
          </div>

          {/* Right Side Banners */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-4 h-full">
            {/* Banner 1 */}
            <div className="flex-1 rounded-xl overflow-hidden bg-amber-100 relative p-6 flex flex-col justify-center items-start shadow-sm hover:shadow-md transition-shadow">
               <div className="absolute right-0 bottom-0 w-24 h-24 bg-amber-400 rounded-tl-full opacity-50">
               </div>
               <h3 className="text-xl font-bold text-amber-900 relative z-10">Summer Reading Book IT Ohphija Coding Information Online to Smile</h3>
               <p className="text-sm text-amber-800 mt-1 mb-3 relative z-10">Perfect beach companions</p>
               <Link href="#" className="text-xs font-bold text-amber-900 underline relative z-10">Explore &rarr;</Link>
            </div>

            {/* Banner 2 */}
            <div className="flex-1 rounded-xl overflow-hidden bg-indigo-100 relative p-6 flex flex-col justify-center items-start shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-200 rounded-bl-full opacity-50"></div>
               <h3 className="text-xl font-bold text-indigo-900 relative z-10">
                New Stationary Book Online Free Time to Smile Everyday</h3>
               <p className="text-sm text-indigo-800 mt-1 mb-3 relative z-10">Upgrade your desk setup</p>
               <Link href="#" className="text-xs font-bold text-indigo-900 underline relative z-10">
               Shop Stationery &rarr;
               </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
