import { useState } from 'react';
import { Product } from '@/types';
import { cn } from '@/utils/cn';
import { businessInfo } from '@/data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price: number) => {
    return `${businessInfo.currency} ${price.toFixed(2)}`;
  };

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {/* Loading skeleton */}
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 animate-shimmer" />
        )}
        
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            'w-full h-full object-cover transition-all duration-500',
            isHovered ? 'scale-110' : 'scale-100',
            isImageLoaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={() => setIsImageLoaded(true)}
          loading="lazy"
        />

        {/* Category badge */}
        <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-[#FDACAC] text-xs font-semibold rounded-full uppercase tracking-wide">
          {product.category}
        </span>

        {/* Stock indicator */}
        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute top-3 right-3 px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
            Only {product.stock} left
          </span>
        )}

        {/* Quick add overlay */}
        <div
          className={cn(
            'absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300',
            isHovered ? 'opacity-100' : 'opacity-0'
          )}
        >
          <button
            onClick={() => onAddToCart(product)}
            disabled={!product.isAvailable}
            className="px-6 py-3 bg-white text-[#FDACAC] font-semibold rounded-full transform transition-all duration-300 hover:bg-[#FDACAC] hover:text-white hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.isAvailable ? '+ Add to Cart' : 'Sold Out'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-serif text-xl font-semibold text-gray-800 mb-2 line-clamp-1">
          {product.name}
        </h3>
        
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[#FDACAC] font-bold text-xl">
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Mobile add button */}
          <button
            onClick={() => onAddToCart(product)}
            disabled={!product.isAvailable}
            className="md:hidden px-4 py-2 bg-[#FDACAC] text-white text-sm font-semibold rounded-full transition-all duration-300 hover:bg-[#f9a0a0] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}
