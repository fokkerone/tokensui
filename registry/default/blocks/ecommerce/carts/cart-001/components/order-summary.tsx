"use client";

import { useState } from "react";
import { Badge } from "@/registry/default/ui/badge/radix";
import { Button } from "@/registry/default/ui/button/radix";
import { Input } from "@/registry/default/ui/input/radix";
import { Separator } from "@/registry/default/ui/separator";
import { RotateCcw, ShieldCheck, ShoppingCart, Truck } from "lucide-react";

interface OrderSummaryProps {
  itemCount: number;
  subtotal: number;
  shipping: number;
}

export const OrderSummary = ({
  itemCount,
  subtotal,
  shipping,
}: OrderSummaryProps) => {
  const [promoCode, setPromoCode] = useState("");
  const total = subtotal + shipping;

  return (
    <div className="bg-card rounded-lg shadow-card p-6 animate-fade-in sticky top-6">
      <h2 className="font-heading font-semibold text-xl text-foreground mb-6">
        Order Summary
      </h2>

      {/* Promo Code Input */}
      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Promo code"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
          className="flex-1 bg-background border-border focus:ring-primary"
        />
        <Button variant="outline" className="border-border hover:bg-secondary">
          Apply
        </Button>
      </div>

      {/* Promo Hint */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <span>Try</span>
        <Badge variant="secondary" className="font-mono text-xs px-2 py-0.5">
          SAVE10
        </Badge>
        <span>for 10% off</span>
      </div>

      <Separator className="my-4 bg-border" />

      {/* Items Count */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <ShoppingCart className="h-4 w-4" />
        <span>{itemCount} items</span>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground font-medium">
            ${subtotal.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-foreground font-medium">
            ${shipping.toFixed(2)}
          </span>
        </div>
      </div>

      <Separator className="my-4 bg-border" />

      {/* Total */}
      <div className="flex justify-between items-center mb-6">
        <span className="font-heading font-semibold text-lg text-foreground">
          Total
        </span>
        <span className="font-heading font-bold text-xl text-foreground">
          ${total.toFixed(2)}
        </span>
      </div>

      {/* Checkout Button */}
      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium h-12 text-base">
        Proceed to Checkout
      </Button>

      {/* Tax Note */}
      <p className="text-xs text-center text-muted-foreground mt-4">
        Taxes calculated at checkout
      </p>

      <Separator className="my-6 bg-border" />

      {/* Trust Badges */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Truck className="h-4 w-4 flex-shrink-0" />
          <span>Free shipping on orders over $150</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <RotateCcw className="h-4 w-4 flex-shrink-0" />
          <span>Free 30-day returns</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <ShieldCheck className="h-4 w-4 flex-shrink-0" />
          <span>Secure checkout</span>
        </div>
      </div>
    </div>
  );
};
