/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookCardProps {
  id?: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  image?: string; // URL string
  isNew?: boolean;
  isBestseller?: boolean;
  isSale?: boolean;
  isStationery?: boolean;
  className?: string;
  isBookPromotion?: boolean;
}

export function BookCard({ 
  id, 
  title, 
  author, 
  price, 
  originalPrice, 
  rating = 5, 
  image, 
  isNew, 
  isBestseller,
  className,
  isSale,
  isStationery,
  isBookPromotion,
  
}: BookCardProps) {
  const [isAdding, setIsAdding] = React.useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    
    // Simulate API call or just show the state
    setTimeout(() => {
      setIsAdding(false);
    }, 2000);
    
    // Original alert as requested
    alert(`Added "${title}" to cart!`);
  };

  return (
    <div className={cn("group flex flex-col h-full bg-white border border-gray-100 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-blue-100", className)}>
      {/* Image Container */}
      <div className="relative aspect-2/3 bg-gray-100 overflow-hidden ml-[26px] mt-4 mr-[26px] mb-2 shadow-sm group-hover:shadow-md transition-shadow">
        {image ? (
            <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
        ) : (
             <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50">
                No Image
             </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {isNew && (
            <span className="bg-green-500 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded shadow-sm">
              New
            </span>
          )}
          {isBestseller && (
            <span className="bg-yellow-400 text-black text-[10px] uppercase font-bold px-2 py-0.5 rounded shadow-sm">
              Hot
            </span>
          )}
          {isSale && (
             <span className="bg-red-600 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded shadow-sm">
              Sale
            </span>
          )}
          {isBookPromotion && (
             <span className="bg-purple-600 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded shadow-sm">
              Book Promotion
            </span>
          )}
          {isStationery && (
             <span className="bg-blue-500 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded shadow-sm">
              Stationery
            </span>
          )}
          {originalPrice && price < originalPrice && (
             <span className="bg-red-500 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded shadow-sm">
              -{Math.round(((originalPrice - price) / originalPrice) * 100)}%
            </span>
          )}
        </div>

         {/* Quick Action Overlay */}
         <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white/90 backdrop-blur-sm border-t border-gray-100 flex justify-center">
             <button 
               onClick={handleAddToCart}
               disabled={isAdding}
               className={cn(
                 "w-full text-white text-xs font-bold py-2 rounded flex items-center justify-center gap-2 transition-all duration-300",
                 isAdding ? "bg-green-600" : "bg-blue-600 hover:bg-blue-700"
               )}
             >
                {isAdding ? (
                  <>✓ Added!</>
                ) : (
                  <>
                    <ShoppingCart className="w-3 h-3" /> Add to Cart
                  </>
                )}
             </button>
         </div>
      </div>

      {/* Content */}
      <div className="p-3 flex-1 flex flex-col">
        <Link href="#" className="flex-1">
            <h3 className="font-bold text-gray-900 leading-tight mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {title}
            </h3>
            <p className="text-xs text-gray-500 mb-2">{author}</p>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center gap-0.5 mb-2">
            {[...Array(5)].map((_, i) => (
                <Star 
                    key={i} 
                    className={cn("w-3 h-3", i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200")} 
                />
            ))}
            <span className="text-[10px] text-gray-400 ml-1">({rating})</span>
        </div>

        {/* Price */}
        <div className="flex items-end gap-2 mt-auto">
            <span className="text-lg font-bold text-blue-900">${price.toFixed(2)}</span>
            {originalPrice && (
                <span className="text-xs text-gray-400 line-through mb-1">${originalPrice.toFixed(2)}</span>
            )}
        </div>
      </div>
    </div>
  );
}
