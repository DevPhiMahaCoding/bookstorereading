import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BookCard } from "./BookCard";

// Mock data type, usually would come from props or API
interface Book {
    id: string;
    title: string;
    author: string;
    price: number;
    originalPrice?: number;
    rating: number;
    image: string;
    isNew?: boolean;
    isBestseller?: boolean;
    isSale?: boolean;
    isStationery?: boolean;
    isBookPromotion?: boolean; 
}
interface BookSectionProps {
    title: string;
    linkUrl?: string;
    books: Book[];
}

export function BookSection({ title, linkUrl = "#", books }: BookSectionProps) {
  return (
    <section className="py-8 md:py-12 border-b border-gray-100 last:border-0">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-blue-600 rounded-full inline-block"></span>
                {title}
            </h2>
            <Link href={linkUrl} className="group flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                VIEW ALL <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {books.map((book) => (
                <BookCard 
                    key={book.id}
                    {...book}
                />
            ))}
        </div>
      </div>
    </section>
  );
}
