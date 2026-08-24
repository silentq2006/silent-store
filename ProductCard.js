'use client';

import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { formatPrice, getBadgeColor, getBadgeLabel, getProductTypeLabel } from '@/lib/utils';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product);
  };

  return (
    <Link href={`/product/${product.slug}`} className="card-hover group block">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-dark-800 to-dark-900 overflow-hidden">
        {product.images?.[0] ? (
          <img
            src={product.images[0].url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl bg-primary-500/10 flex items-center justify-center">
              <svg className="w-10 h-10 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        )}

        {/* Badges */}
        {product.badges && product.badges.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            {product.badges.slice(0, 3).map((badge) => (
              <span
                key={badge.badge}
                className={`px-2 py-1 text-xs font-medium rounded-lg border ${getBadgeColor(badge.badge)}`}
              >
                {getBadgeLabel(badge.badge)}
              </span>
            ))}
          </div>
        )}

        {/* Compare price */}
        {product.comparePrice && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 text-xs font-bold bg-red-500 text-white rounded-lg">
              -{Math.round((1 - product.price / product.comparePrice) * 100)}%
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <div className="flex items-center gap-2 mb-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: product.category?.color || '#6b7280' }}
          />
          <span className="text-xs text-gray-400">{product.category?.name}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-400 mb-4 line-clamp-2">
          {product.shortDescription || product.description}
        </p>

        {/* Product type */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs px-2 py-1 bg-white/5 rounded text-gray-300">
            {getProductTypeLabel(product.productType)}
          </span>
          {product.instantDelivery && (
            <span className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded">
              Instant
            </span>
          )}
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-white">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {formatPrice(product.comparePrice)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="p-2 rounded-xl bg-primary-500/10 text-primary-400 hover:bg-primary-500 hover:text-white transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  );
}
