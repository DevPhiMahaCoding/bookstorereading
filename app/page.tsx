/* eslint-disable @next/next/no-img-element */
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BookSection } from "@/components/BookSection";
import { Footer } from "@/components/Footer"; 

// Mock Data
const BESTSELLERS = [
  {
    id: "1",
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 18.99,
    originalPrice: 24.99,
    rating: 4.8,
    image: "https://www.gooshared.com/img/2015/1444643559.jpeg",
    isBestseller: true,
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    price: 16.50,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
    isBestseller: true,
  },
  {
    id: "3",
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: 22.00,
    originalPrice: 28.00,
    rating: 4.9,
    image: "https://www.gooshared.com/img/2025/1752137589.jpg",
    isNew: true,
  },
  {
    id: "4",
    title: "Dune",
    author: "Frank Herbert",
    price: 14.99,
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/71jGA3ftYVL._SL1500_.jpg",
  },
  {
    id: "5",
    title: "Klara and the Sun",
    author: "Kazuo Ishiguro",
    price: 19.99,
    rating: 4.6,
    image: "https://www.gooshared.com/img/2016/1476201165.jpg",
  },
  {
    id: "eng1",
    title: "Civil Engineering HandBook",
    author: "Ohphija Engineering",
    price: 45.00,
    originalPrice: 60.00,
    rating: 4.9,
    image: "https://api.chulabook.com/images/pid-159840.jpg",
    isBestseller: true,
  },
  {
    id: "eng2",
    title: "Mechanical System Design",
    author: "Dr. Smile Phimaha",
    price: 38.50,
    rating: 4.8,
    image: "https://api.chulabook.com/images/pid-6419.jpg",
    isBestseller: true,
  },
  {
    id: "eng3",
    title: "Electrical Circuit Analysis",
    author: "Tech Master IT",
    price: 42.00,
    originalPrice: 55.00,
    rating: 5.0,
    image: "https://api.chulabook.com/images/pid-6891.jpg",
    isBestseller: true,
  },
  {
    id: "eng4",
    title: "Structural Engineering Pro",
    author: "Prof. Coding",
    price: 52.99,
    rating: 4.7,
    image: "https://api.chulabook.com/images/pid-25891.JPG",
    isBestseller: true,
  },
  {
    id: "eng4",
    title: "Structural Engineering Pro",
    author: "Prof. Coding",
    price: 52.99,
    rating: 4.7,
    image: "https://www.gooshared.com/img/2024/1704719641.jpg",
    isBestseller: true,
  },
];


const NEW_ARRIVALS= [
  {
    id: "6",
    title: "Yellowface",
    author: "R.F. Kuang",
    price: 24.00,
    rating: 4.5,
    image: "https://www.gooshared.com/img/2012/1354458162.jpg",
    isNew: true,
  },
  {
    id: "7",
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    price: 18.00,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "8",
    title: "Lessons in Chemistry",
    author: "Bonnie Garmus",
    price: 17.50,
    originalPrice: 26.00,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "9",
    title: "Fourth Wing",
    author: "Rebecca Yarros",
    price: 21.99,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
    isBestseller: true,
  },
  {
    id: "10",
    title: "Happy Place",
    author: "Emily Henry",
    price: 16.99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=800",
  },
];

const FICTION = [
  {
    id: "f1",
    title: "The Covenant of Water",
    author: "Abraham Verghese",
    price: 22.50,
    rating: 4.8,
    image: "https://www.gooshared.com/img/2024/1732176741.jpg",
  },
  {
    id: "f2",
    title: "Demon Copperhead",
    author: "Barbara Kingsolver",
    price: 19.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "f3",
    title: "Bunny",
    author: "Mona Awad",
    price: 16.00,
    rating: 4.2,
    image: "https://www.gooshared.com/img/2025/1742011699.jpg",
  },
  {
    id: "f4",
    title: "Babel",
    author: "R.F. Kuang",
    price: 20.00,
    rating: 4.6,
    image: "https://www.gooshared.com/img/2017/1486921416.jpg",
  },
  {
    id: "f5",
    title: "Sea of Tranquility",
    author: "Emily St. John Mandel",
    price: 17.00,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=800",
  },
];

const NON_FICTION = [
  {
    id: "nf1",
    title: "The Wager",
    author: "David Grann",
    price: 21.00,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "nf2",
    title: "Outlive",
    author: "Peter Attia",
    price: 24.00,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1576872381149-7847515ce5d8?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "nf3",
    title: "Spare",
    author: "Prince Harry",
    price: 25.00,
    rating: 3.5,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "nf4",
    title: "I'm Glad My Mom Died",
    author: "Jennette McCurdy",
    price: 18.99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "nf5",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    price: 14.50,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
  },
];

const CHILDRENS = [
  {
    id: "c1",
    title: "Dog Man: Twenty Thousand Fleas Under the Sea",
    author: "Dav Pilkey",
    price: 12.99,
    rating: 4.9,
    image: "https://i.ebayimg.com/images/g/j1UAAeSwzM5okwc~/s-l1600.webp",
  },
  {
    id: "c2",
    title: "The Very Hungry Caterpillar",
    author: "Eric Carle",
    price: 9.99,
    rating: 5.0,
    image: "https://i.ebayimg.com/images/g/kgoAAeSww1Vokwc~/s-l1600.webp",
  },
  {
    id: "c3",
    title: "Charlotte's Web",
    author: "E.B. White",
    price: 8.99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1520263115673-611416e713b9?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "c4",
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    price: 14.99,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1618666012174-83b441c0bc76?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "c5",
    title: "Matilda",
    author: "Roald Dahl",
    price: 10.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800",
  },
];

const BOOK_PROMOTION = [
  {
    id: "bp1",
    title: "Special Edition: World of Wonder",
    author: "Elena Gilbert",
    price: 35.00,
    originalPrice: 50.00,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800",
    isBookPromotion: true,
  },
  {
    id: "bp2",
    title: "The Art of Storytelling",
    author: "Marcus Aurelius",
    price: 28.00,
    originalPrice: 40.00,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
    isBookPromotion: true,
  },
  {
    id: "bp3",
    title: "Journey to the Unknown",
    author: "Sarah J. Maas",
    price: 22.00,
    originalPrice: 30.00,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
    isBookPromotion: true,
  },
  {
    id: "bp4",
    title: "Hidden Gems of Literature",
    author: "Classic Writers",
    price: 15.00,
    originalPrice: 25.00,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800",
    isBookPromotion: true,
  },
  {
    id: "bp5",
    title: "Mastering the Craft",
    author: "Expert Authors",
    price: 45.00,
    originalPrice: 65.00,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800",
    isBookPromotion: true,
  },
  {
    id: "comp1",
    title: "Computer Engineering Excellence",
    author: "Tech Innovators",
    price: 55.00,
    originalPrice: 75.00,
    rating: 5.0,
    image: "https://api.chulabook.com/images/pid-6419.jpg",
    isBookPromotion: true,
  },
  {
    id: "comp2",
    title: "The Digital Age of Coding",
    author: "S. Phimaha",
    price: 42.00,
    originalPrice: 50.00,
    rating: 4.8,
    image: "https://api.chulabook.com/images/pid-6891.jpg",
    isBookPromotion: true,
  },
];

const STATIONERY = [
  {
    id: "s1",
    title: "Premium Dot Grid Notebook",
    author: "Readin Extras",
    price: 18.00,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1531346878377-a513bc951a91?auto=format&fit=crop&q=80&w=800",
    isStationery: true,
  },
  {
    id: "s2",
    title: "Gel Pen Set - 12 Colors",
    author: "InkJoy",
    price: 14.50,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&q=80&w=800",
    isStationery: true,
  },
  {
    id: "s3",
    title: "Desktop Organizer",
    author: "OfficePro",
    price: 24.99,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?auto=format&fit=crop&q=80&w=800",
    isStationery: true,
  },
  {
    id: "s4",
    title: "Washi Tape Collection",
    author: "Crafty",
    price: 12.00,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1615569502941-6e3e536104e4?auto=format&fit=crop&q=80&w=800",
    isStationery: true,
  },
  {
    id: "s5",
    title: "Weekly Planner 2026",
    author: "PlanAhead",
    price: 22.00,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=800",
    isStationery: true,
  },
];

const LABTOPS = [
  {
    id: "nb1",
    title: "Phimaha Pro Macbook X1",
    author: "Apple Phimaha Edition",
    price: 1299.00,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800",
    isNew: true,
  },
  {
    id: "nb2",
    title: "Phimaha Air Slim 13",
    author: "Tech Phimaha",
    price: 999.00,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "nb3",
    title: "Developer Beast v3",
    author: "Coding Pro",
    price: 1599.00,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=800",
    isBestseller: true,
  },
  {
    id: "nb4",
    title: "Creative Studio Macbook",
    author: "Design Phimaha",
    price: 1450.00,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "nb5",
    title: "Engineering Master Pro",
    author: "WorkPhimaha",
    price: 1899.00,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=800",
  },
];

const SALE_ITEMS = [
  {
    id: "sale1",
    title: "Mystery Thriller Bundle",
    author: "Various",
    price: 25.00,
    originalPrice: 45.00,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=800",
    isBestseller: true,
    isSale: true,
  },
  {
    id: "sale2",
    title: "Classic Literature Set",
    author: "Penguin Classics",
    price: 30.00,
    originalPrice: 60.00,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=800",
    isSale: true,
  },
  {
    id: "sale3",
    title: "Art Supply Kit",
    author: "Creative Minds",
    price: 35.00,
    originalPrice: 50.00,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
    isSale: true,
  },
  {
    id: "sale4",
    title: "Cookbook Collection",
    author: "MasterChef",
    price: 20.00,
    originalPrice: 40.00,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&q=80&w=800",
    isSale: true,
  },
  {
    id: "sale5",
    title: "2025 Wall Calendar",
    author: "Scenic Views",
    price: 5.00,
    originalPrice: 15.00,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1506784926709-22f1ec395907?auto=format&fit=crop&q=80&w=800",
    isSale: true,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Hero />
        
        {/* Features / Services */}
        <section className="py-8 bg-white border-b border-gray-100">
           <div className="container mx-auto px-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-bold text-gray-900">
                 {[
                    { title: "Free Shipping", sub: "On orders over $50", icon: "🚚" },
                    { title: "Member Rewards", sub: "Earn points every buy", icon: "🎁" },
                    { title: "Secure Payment", sub: "100% secure payment", icon: "🔒" },
                    { title: "24/7 Support Calling Me", sub: "Dedicated support Calling Me", icon: "📞" },
                 ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                       <span className="text-2xl">{item.icon}</span>
                       <div>
                          <h4 className="font-bold text-sm text-gray-900">{item.title}</h4>
                          <p className="text-xs text-gray-500">{item.sub}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        <div id="bestsellers">
            <BookSection title="Bestsellers" books={BESTSELLERS} />
        </div>
        
        {/* Banner Break */}
        <section className="container mx-auto px-4 py-8">
            <div className="rounded-xl overflow-hidden relative bg-gray-900 text-white py-12 px-6 md:px-16 flex items-center justify-between">
                <div className="relative z-10 max-w-lg">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Join our Monthly Book Club</h2>
                    <p className="text-gray-300 mb-6">Get exclusive access to author interviews, curated book lists, and community discussions.</p>
                    <button className="bg-white text-gray-900 px-6 py-2.5 rounded font-semibold hover:bg-gray-100 transition-colors">
                        Join Now
                    </button>
                </div>
                {/* Decorative circle */}
                <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            </div>
        </section>

        <div id="new-arrivals">
            <BookSection title="New Arrivals" books={NEW_ARRIVALS} />
        </div>

        <div id="fiction">
            <BookSection title="Fiction" books={FICTION} />
        </div>

        <div id="non-fiction">
            <BookSection title="Non-Fiction" books={NON_FICTION} />
        </div>

        <div id="childrens-books">
            <BookSection title="Children's Books" books={CHILDRENS} />
        </div>

        {/* Computer Engineering Banner */}
        <section className="container mx-auto px-4 py-8">
            <div className="rounded-xl overflow-hidden relative bg-blue-900 text-white py-12 px-6 md:px-16 flex items-center justify-between border-4 border-yellow-400">
                <div className="relative z-10 max-w-lg">
                    <span className="bg-yellow-400 text-blue-900 text-[10px] font-bold px-2 py-1 rounded mb-4 inline-block uppercase tracking-wider">
                        Special Promotion
                    </span>
                    <h2 className="text-2xl md:text-4xl font-bold mb-4">Computer Engineering <br/> Mastery Collection</h2>
                    <p className="text-blue-100 text-lg mb-6">Level up your skills with our curated computer engineering and programming library. Now with extra 20% discount!</p>
                    <button className="bg-white text-blue-900 px-8 py-3 rounded-md font-bold hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-lg">
                        Browse Collection
                    </button>
                    <div className="mt-6 flex gap-4">
                         <div className="flex -space-x-3 overflow-hidden">
                            {[6419, 6891, 25891].map((pid) => (
                                <img key={pid} className="inline-block h-12 w-8 rounded bg-white border border-gray-200 object-cover" src={`https://api.chulabook.com/images/pid-${pid}.jpg`} alt="book preview" />
                            ))}
                         </div>
                         <p className="text-xs text-blue-200 self-center">+ 50 other titles included</p>
                    </div>
                </div>
                {/* Book Collage on Right */}
                <div className="hidden lg:flex items-center gap-4 relative z-10 h-64 overflow-hidden">
                    <img src="https://api.chulabook.com/images/pid-159840.jpg" className="w-32 h-48 object-cover rounded shadow-2xl transform -rotate-12 border-2 border-white/20" alt="book layer 1" />
                    <img src="https://api.chulabook.com/images/pid-6419.jpg" className="w-36 h-56 object-cover rounded shadow-2xl z-20 border-2 border-white/40" alt="book layer 2" />
                    <img src="https://api.chulabook.com/images/pid-6891.jpg" className="w-32 h-48 object-cover rounded shadow-2xl transform rotate-12 border-2 border-white/20" alt="book layer 3" />
                </div>
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-blue-700/30 to-transparent pointer-events-none"></div>
            </div>
        </section>

        <div id="book-promotion">
            <BookSection title="Book Promotion" books={BOOK_PROMOTION} />
        </div>

        <div id="labtops">
            <BookSection title="Labtop Collection" books={LABTOPS} />
        </div>

        {/* REVIRES Section */}
        <section id="reviews" className="py-16 bg-white border-b border-gray-100">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                        <span className="w-1.5 h-6 bg-blue-600 rounded-full inline-block"></span>
                        REVIEWS & SHOWCASE
                    </h2>
                    <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                        View All Customer Stories &rarr;
                    </button>
                </div>

                {/* Labtop Showcase Slider Header */}
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 bg-blue-600 text-white text-[10px] font-bold rounded-sm uppercase tracking-tighter">New Collection</span>
                        <div className="h-px flex-1 bg-gray-100"></div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Premium Labtop Showcase</h3>
                    <p className="text-sm text-gray-500 mt-1">Experience the power of Phimaha Pro Series</p>
                </div>

                {/* Labtop Showcase Slider */}
                <div className="relative mb-16 group">
                    <div className="flex gap-4 overflow-x-auto pb-6 snap-x scrollbar-hide outline-none" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        {[
                            { title: "Phimaha Pro Max", subtitle: "The Developer's Choice", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1200" },
                            { title: "Phimaha Ultra Slim", subtitle: "Elegance meets Power", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1200" },
                            { title: "Coding Edition Elite", subtitle: "Built for Performance", img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=1200" },
                            { title: "Engineering Master", subtitle: "CAD & Rendering Pro", img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=1200" },
                            { title: "Phimaha Workspace", subtitle: "Ultimate Desktop Setup", img: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1200" }
                        ].map((item, i) => (
                            <div key={i} className="min-w-[85%] md:min-w-[48%] lg:min-w-[32%] snap-center relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white group/card">
                                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110" />
                                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
                                    <div className="transform translate-y-4 group-hover/card:translate-y-0 transition-transform duration-500">
                                        <span className="text-yellow-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2 inline-block">Featured Model</span>
                                        <h3 className="text-white font-bold text-xl mb-1">{item.title}</h3>
                                        <p className="text-gray-300 text-xs opacity-0 group-hover/card:opacity-100 transition-opacity duration-500">{item.subtitle}</p>
                                    </div>
                                </div>
                                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md rounded-full p-2 opacity-0 group-hover/card:opacity-100 transition-opacity">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Navigation Buttons (Visual) */}
                    <div className="absolute top-1/2 -left-4 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                        <button className="bg-white text-gray-900 p-3 rounded-full shadow-xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
                        </button>
                    </div>
                    <div className="absolute top-1/2 -right-4 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                        <button className="bg-white text-gray-900 p-3 rounded-full shadow-xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full mb-12">
                    {[
                        { name: "John Doe", text: "Amazing selection of books! The Phimaha service is top-notch.", rating: 5, tag: "Books", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=400" },
                        { name: "Jane Smith", text: "Found exactly what I was looking for. Highly recommend the stationery collection.", rating: 5, tag: "Stationery", image: "https://images.unsplash.com/photo-1531346878377-a513bc951a91?auto=format&fit=crop&q=80&w=400" },
                        { name: "Phyja User", text: "Great experience shopping here. The Book Promotion deals are incredible!", rating: 4, tag: "Promotion", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400" },
                        { name: "S. Phimaha", text: "The new Phimaha Pro Macbook I bought for my coding classes is super fast! Best purchase ever.", rating: 5, tag: "Macbook", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400" },
                    ].map((review, i) => (
                        <div key={i} className="flex flex-col p-6 bg-gray-50 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, j) => (
                                        <span key={j} className={`text-sm ${j < review.rating ? "text-yellow-400" : "text-gray-300"}`}>★</span>
                                    ))}
                                </div>
                                <span className="text-[10px] font-bold uppercase py-0.5 px-2 bg-blue-100 text-blue-700 rounded-full">
                                    {review.tag}
                                </span>
                            </div>
                            <div className="mb-4 aspect-video rounded-lg overflow-hidden bg-gray-200">
                                <img src={review.image} alt={review.tag} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <p className="text-gray-600 italic mb-4 text-sm flex-1">&quot;{review.text}&quot;</p>
                            <div className="mt-auto flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                                    <p className="text-[10px] text-gray-400">Verified Buyer</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Labtop Experience Gallery */}
                <div className="mb-12">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex -space-x-4 overflow-hidden">
                            {[1, 2, 3, 4].map((i) => (
                                <img key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                            ))}
                        </div>
                        <p className="text-sm font-medium text-gray-600"><span className="text-blue-600 font-bold">500+</span> Phimaha Pro users sharing their setup</p>
                    </div>
                </div>

                {/* Popular Labtop Series to Review */}
                <div className="mb-12">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                         <span className="p-1.5 bg-yellow-400 rounded-lg text-xs">💻</span>
                         Popular Labtop Series to Review
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {[
                            { name: "Phimaha Pro X1", price: 1299, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=400" },
                            { name: "Coding Edition Labtop", price: 999, img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=400" },
                            { name: "Phimaha Slim Air", price: 850, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400" },
                            { name: "Developer Beast v2", price: 1550, img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=400" },
                            { name: "Education Plus", price: 650, img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400" },
                        ].map((laptop, i) => (
                            <div key={i} className="group bg-white border border-gray-100 rounded-xl p-3 hover:shadow-md transition-all cursor-pointer">
                                <div className="aspect-video rounded-lg bg-gray-50 mb-3 overflow-hidden">
                                    <img src={laptop.img} alt={laptop.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                </div>
                                <h4 className="font-bold text-xs text-gray-900 group-hover:text-blue-600 truncate">{laptop.name}</h4>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-[10px] font-bold text-blue-900">${laptop.price}</span>
                                    <div className="flex text-[8px] text-yellow-400">★★★★★</div>
                                </div>
                                <button className="w-full mt-3 py-1.5 bg-gray-50 group-hover:bg-blue-600 group-hover:text-white text-[10px] font-bold rounded-md transition-colors">
                                    Write Review
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Premium Stationery Notebooks to Review */}
                <div className="mb-12">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                         <span className="p-1.5 bg-blue-100 rounded-lg text-xs">📓</span>
                         Premium Stationery Notebooks to Review
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {[
                            { name: "Phimaha Classic Journal", price: 25, img: "https://images.unsplash.com/photo-1531346878377-a513bc951a91?auto=format&fit=crop&q=80&w=400" },
                            { name: "Dot Grid Master", price: 18, img: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400" },
                            { name: "Leatherbound Pro", price: 45, img: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?auto=format&fit=crop&q=80&w=400" },
                            { name: "Eco-Friendly Kraft", price: 12, img: "https://images.unsplash.com/photo-1589218436045-ee32007730b3?auto=format&fit=crop&q=80&w=400" },
                            { name: "Coding Sketchbook", price: 22, img: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=400" },
                        ].map((notebook, i) => (
                            <div key={i} className="group bg-white border border-gray-100 rounded-xl p-3 hover:shadow-md transition-all cursor-pointer">
                                <div className="aspect-square rounded-lg bg-gray-50 mb-3 overflow-hidden">
                                    <img src={notebook.img} alt={notebook.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                </div>
                                <h4 className="font-bold text-xs text-gray-900 group-hover:text-blue-600 truncate">{notebook.name}</h4>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-[10px] font-bold text-gray-900">${notebook.price}</span>
                                    <div className="flex text-[8px] text-yellow-400">★★★★★</div>
                                </div>
                                <button className="w-full mt-3 py-1.5 bg-gray-50 group-hover:bg-blue-600 group-hover:text-white text-[10px] font-bold rounded-md transition-colors">
                                    Write Review
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Submit Review / Labtop Input Section */}
                <div className="mt-12 p-8 bg-blue-50 rounded-2xl border border-blue-100 shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                         <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/>
                         </svg>
                    </div>
                    <div className="max-w-3xl mx-auto relative z-10">
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-gray-900">Share Your Smile Experience</h3>
                            <p className="text-gray-600 mt-2 italic">Recently purchased a Labtop or Book? Let the community know!</p>
                        </div>
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="user-name" className="text-xs font-bold text-gray-700 uppercase tracking-wider ml-1">Your Name</label>
                                <input id="user-name" type="text" placeholder="Enter your full name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="product-category" className="text-xs font-bold text-gray-700 uppercase tracking-wider ml-1">Product Category</label>
                                <select id="product-category" title="Product Category" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2
                                  focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white cursor-pointer">
                                    <option value="">Select Category</option>
                                    <option value="laptop">Labtop & Desktop IT</option>
                                    <option value="books">Books & Education</option>
                                    <option value="stationery">Premium Stationery</option>
                                    <option value="other">Other Service</option>
                                </select> 
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label htmlFor="image-upload" className="text-xs font-bold text-gray-700 uppercase tracking-wider ml-1">Upload Product/Labtop Image</label>
                                <div className="relative group/upload cursor-pointer">
                                    <input 
                                        id="image-upload"
                                        type="file" 
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" 
                                    />
                                    <div className="w-full border-2 border-dashed border-gray-200 rounded-xl py-8 px-4 flex flex-col items-center justify-center bg-gray-50/50 group-hover/upload:bg-blue-50/50 group-hover/upload:border-blue-400 transition-all duration-300">
                                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-3 group-hover/upload:scale-110 transition-transform">
                                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <p className="text-sm font-bold text-gray-700">Click to upload or drag & drop</p>
                                        <p className="text-xs text-gray-500 mt-1">PNG, JPG or WebP (Max. 5MB). Show off your setup!</p>
                                    </div>
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label htmlFor="review-textarea" className="text-xs font-bold text-gray-700 uppercase tracking-wider ml-1">Your Labtop/Book Review</label>
                                <textarea id="review-textarea" rows={3} placeholder="What did you love about your purchase? (mention your Labtop model here if possible)" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"></textarea>
                            </div>
                            <div className="md:col-span-2 pt-2">
                                <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-[0.98] flex items-center justify-center gap-2">
                                    Submit Review Now &rarr;
                                </button>
                                <p className="text-center text-[10px] text-gray-500 mt-3 uppercase tracking-tighter">Your review helps other Phimaha users choose the best Tech & Books!</p>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Phimaha Lifestyle Showcase Slider */}
                <div className="mt-20">
                    <div className="text-center mb-10">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Phimaha Lifestyle Experience</h3>
                        <p className="text-gray-500">How our Phimaha Pro series powers your creativity anywhere</p>
                    </div>
                    <div className="relative group/lifestyle">
                         <div className="flex gap-6 overflow-x-auto pb-10 snap-x scrollbar-hide px-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                            {[
                                "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1600",
                                "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=1600",
                                "https://images.unsplash.com/photo-1481487196290-c152efe083f5?auto=format&fit=crop&q=80&w=1600",
                                "https://images.unsplash.com/photo-1537498425277-c283d32ef9db?auto=format&fit=crop&q=80&w=1600",
                                "https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=1600"
                            ].map((img, i) => (
                                <div key={i} className="min-w-[85%] md:min-w-[60%] lg:min-w-[40%] snap-center aspect-video rounded-3xl overflow-hidden shadow-2xl relative group/img cursor-pointer">
                                    <img src={img} className="w-full h-full object-cover transition-transform duration-1000 group-hover/img:scale-110" alt={`lifestyle ${i}`} />
                                    <div className="absolute inset-0 bg-black/30 group-hover/img:bg-black/10 transition-colors duration-500"></div>
                                    <div className="absolute bottom-8 left-8 flex flex-col gap-2">
                                         <span className="w-fit bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest">Setup {i + 1}</span>
                                         <span className="text-white font-bold text-lg md:text-xl drop-shadow-md">Phimaha Pro Experience</span>
                                    </div>
                                </div>
                            ))}
                         </div>
                         {/* Navigation Buttons */}
                        <div className="absolute top-1/2 -left-4 -translate-y-1/2 opacity-0 group-hover/lifestyle:opacity-100 transition-opacity hidden xl:block">
                            <button className="bg-white text-gray-900 p-4 rounded-full shadow-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
                            </button>
                        </div>
                        <div className="absolute top-1/2 -right-4 -translate-y-1/2 opacity-0 group-hover/lifestyle:opacity-100 transition-opacity hidden xl:block">
                            <button className="bg-white text-gray-900 p-4 rounded-full shadow-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Phimaha Live Section */}
        <section id="phimaha-live" className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                            <span className="w-1.5 h-6 bg-red-600 rounded-full inline-block"></span>
                            Phimaha Live
                        </h2>
                        <span className="bg-red-600 text-white text-[10px] uppercase font-bold px-2 py-1 rounded animate-pulse">
                            Live Now
                        </span>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Live Stream Placeholder */}
                    <div className="lg:col-span-8">
                        <div className="aspect-video bg-black rounded-2xl relative overflow-hidden group cursor-pointer shadow-xl">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <div className="w-0 h-0 border-t-10 border-t-transparent border-l-18 border-l-white border-r-18 border-r-transparent border-b-transparent ml-1"></div>
                                </div>
                            </div>
                            <div className="absolute bottom-0 inset-x-0 p-6 bg-linear-to-t from-black/80 to-transparent">
                                <h3 className="text-white font-bold text-xl">Author Talk: The Future of Literature</h3>
                                <p className="text-gray-300 text-sm">Join us for a live discussion with award-winning authors.</p>
                            </div>
                        </div>
                    </div>
                    {/* Sidebar / Upcoming */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        <h4 className="font-bold text-gray-900 mb-2">Upcoming Streams</h4>
                        {[
                            { title: "Book Unboxing", time: "Tomorrow, 6 PM", desc: "Limited editions unboxing!" },
                            { title: "Stationery Spotlight", time: "Feb 5, 2 PM", desc: "New premium pens collection." },
                        ].map((stream, i) => (
                            <div key={i} className="p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                                <span className="text-blue-600 text-[10px] font-bold uppercase">{stream.time}</span>
                                <h5 className="font-bold text-gray-900 mt-1">{stream.title}</h5>
                                <p className="text-gray-500 text-xs mt-1">{stream.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        <div id="stationery">
            <BookSection title="Stationery" books={STATIONERY} />
        </div>
        
        <div id="sale">
            <BookSection title="Sale" books={SALE_ITEMS} />
        </div>
        
        {/* Categories Grid */}
        <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Shop by Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {["Fiction", "Non-Fiction", "Sci-Fi", "Mystery", "Business", "History"].map((cat) => (
                        <a key={cat} href="#" className="flex items-center justify-center h-32 bg-white rounded-lg border
                         border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-1 transition-all">
                            <span className="font-bold text-gray-700">{cat}</span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
