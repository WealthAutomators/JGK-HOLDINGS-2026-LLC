"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, calculateDiscount } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/ui/star-rating";

interface FlashDealCardProps {
  product: Product;
}

export function FlashDealCard({ product }: FlashDealCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPercent = hasDiscount ? calculateDiscount(product.price, product.salePrice!) : 0;
  const claimed = Math.min(92, Math.max(38, Math.round((product.reviews % 55) + 40)));

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white text-foreground">
      <Link href={`/product/${product.slug}`} className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 768px) 70vw, 25vw"
        />
        {hasDiscount && (
          <Badge variant="sale" className="absolute left-3 top-3">
            -{discountPercent}%
          </Badge>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/product/${product.slug}`} className="line-clamp-2 text-sm font-semibold hover:text-secondary">
          {product.name}
        </Link>
        <div className="mt-2">
          <StarRating rating={product.rating} reviews={product.reviews} size="sm" />
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-accent">
            {formatPrice(product.salePrice ?? product.price)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
          )}
        </div>
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
            <span>{claimed}% claimed</span>
            <span>Selling fast</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${claimed}%` }} />
          </div>
        </div>
        <Button
          variant="accent"
          size="sm"
          className="mt-4 w-full"
          onClick={handleAdd}
          aria-label={`Quick add ${product.name} to cart`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" /> Added
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" /> Quick Add
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
