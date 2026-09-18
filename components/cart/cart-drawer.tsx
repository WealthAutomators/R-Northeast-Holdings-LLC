"use client";

import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCartUI } from "@/context/CartUIContext";
import { formatPrice } from "@/lib/format";
import { getEffectivePrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export function CartDrawer() {
  const { items, itemCount, subtotal, updateQuantity, removeFromCart } = useCart();
  const { isOpen, closeCart } = useCartUI();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-graphite/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
        aria-hidden={!isOpen}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-2xl transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
        role="dialog"
        aria-modal={isOpen}
        aria-hidden={!isOpen}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Your bag</p>
            <h2 className="font-serif text-2xl">Cart ({itemCount})</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:bg-muted"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-2xl">Your bag is empty</p>
              <p className="mt-2 text-sm text-muted-foreground">The edit is waiting.</p>
              <Button asChild className="mt-6">
                <Link href="/shop" onClick={closeCart}>Continue shopping</Link>
              </Button>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.product.id} className="flex gap-4 border-b border-border pb-5">
                  <Link href={`/product/${item.product.slug}`} onClick={closeCart} className="relative h-24 w-20 shrink-0 overflow-hidden bg-muted">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link href={`/product/${item.product.slug}`} onClick={closeCart} className="text-sm font-medium leading-snug hover:text-accent">
                      {item.product.name}
                    </Link>
                    <p className="mt-1 text-sm">{formatPrice(getEffectivePrice(item.product))}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QuantitySelector
                        quantity={item.quantity}
                        onChange={(qty) => updateQuantity(item.product.id, qty)}
                        min={1}
                      />
                      <button
                        type="button"
                        className="text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5">
            <p className="text-xs text-muted-foreground">
              {remaining > 0
                ? `${formatPrice(remaining)} away from complimentary shipping.`
                : "Complimentary shipping applied."}
            </p>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <Button asChild className="mt-4 w-full">
              <Link href="/checkout" onClick={closeCart}>Checkout</Link>
            </Button>
            <Button asChild variant="secondary" className="mt-2 w-full">
              <Link href="/cart" onClick={closeCart}>View cart</Link>
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}
