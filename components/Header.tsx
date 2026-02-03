import Link from "next/link";
import { Search, ShoppingCart, User, Heart, Menu } from "lucide-react";
const NAV_ITEMS = [
  { label: "HOME", href: "#" },
  { label: "NEW ARRIVALS", href: "#new-arrivals" },
  { label: "BESTSELLERS", href: "#bestsellers" },
  { label: "FICTION", href: "#fiction" },
  { label: "NON-FICTION", href: "#non-fiction" },
  { label: "CHILDREN'S BOOKS", href: "#childrens-books" },
  { label: "BOOK PROMOTION", href: "#book-promotion" },
  { label: "REVIEWS", href: "#reviews" },
  { label: "PHIMAHA LIVE", href: "#phimaha-live" },
  { label: "STATIONERY", href: "#stationery" },
  { label: "LABTOPS", href: "#labtops" },
  { label: "SALE", href: "#sale" },
  { label: "SUPPORT", href: "#support" },
];

export function Header() {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#1e293b] text-white py-1 px-4 text-xs hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 grayscale opacity-50 hover:grayscale-0 hover:text-white transition-all">
            <span>Store Locations</span>
            <span>Phimaha Service</span>
            <span>Help Center</span>
            <span>Contact Us</span>
          </div>
          <div className="flex items-center gap-2 grayscale opacity-50 hover:grayscale-0 hover:text-white transition-all">
            <span>Please To Download OhPhija Application</span>
            <span>English / USD</span>
            <span>Khmer / Riel</span> 
            <span>Thai / THB</span>
            <span>Register</span>
            <span>Login</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-linear-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
              BOOKSTORE PHIMAHHA<span className="from-blue-600 to-red-600 bg-linear-to-r bg-clip-text text-transparent">..IT..!</span>
            </h1>
          </Link>

          {/* Search Bar - Hidden on mobile, shown on md */}
          <div className="hidden md:flex flex-1 max-w-2xl relative">
            <input
              type="text"
              placeholder="Search by Title, Author, or ISBN..."
              className="w-full pl-4 pr-12 py-2.5 rounded-l-md border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-r-md transition-colors flex items-center justify-center">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2 md:gap-6 text-gray-700">
            <button className="hidden md:flex flex-col items-center gap-1 hover:text-blue-600 transition-colors">
              <User className="w-6 h-6" />
              <span className="text-xs font-medium">ACCOUNT LOGIN</span>
            </button>
            <button className="hidden md:flex flex-col items-center gap-1 hover:text-blue-600 transition-colors">
              <Heart className="w-6 h-6" /> 
              <span className="text-xs font-medium">WISHLIST LIKE</span>
            </button>
            <button className="flex flex-col items-center gap-1 hover:text-blue-600 transition-colors relative">
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 
                rounded-full flex items-center justify-center font-bold">
                  50
                </span>
              </div>
              <span className="text-xs font-medium hidden md:block">ADD CART</span>
            </button>
            <button className="md:hidden p-2">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        {/* Mobile Search - Visible only on mobile */}
        <div className="mt-4 md:hidden relative">
           <input
              type="text"
              placeholder="Search books..."
              className="w-full pl-10 pr-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:border-blue-500"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="border-t border-gray-200 hidden md:block bg-white">
        <div className="container mx-auto px-4">
          <ul className="flex items-center gap-8 py-3 text-sm font-medium text-gray-800 overflow-x-auto">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link 
                  href={item.href} 
                  className={`hover:text-blue-600 whitespace-nowrap transition-colors ${item.className || ""}`} 
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
