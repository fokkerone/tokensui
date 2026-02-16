import { Badge } from "@/registry/default/ui/badge/radix";
import { Button } from "@/registry/default/ui/button/radix";
import { Minus, Plus, Trash2 } from "lucide-react";

interface CartItemProps {
  id: string;
  name: string;
  image: string;
  variant: string;
  sku: string;
  price: number;
  quantity: number;
  inStock: boolean;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export const CartItem = ({
  id,
  name,
  image,
  variant,
  sku,
  price,
  quantity,
  inStock,
  onQuantityChange,
  onRemove,
}: CartItemProps) => {
  const totalPrice = price * quantity;

  return (
    <div className="flex gap-4 p-4 bg-card rounded-lg shadow-card transition-card hover:shadow-card-hover animate-fade-in">
      {/* Product Image */}
      <div className="flex-shrink-0 w-28 h-28 bg-secondary rounded-lg overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="font-heading font-semibold text-lg text-foreground truncate">
              {name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{variant}</p>
            <p className="text-sm text-muted-foreground">SKU: {sku}</p>
            {inStock && (
              <Badge className="mt-2 bg-success/10 text-success hover:bg-success/20 border-0 font-medium text-xs">
                In Stock
              </Badge>
            )}
          </div>

          {/* Price */}
          <div className="text-right flex-shrink-0">
            <p className="font-heading font-semibold text-lg text-foreground">
              ${totalPrice.toFixed(2)}
            </p>
            <p className="text-sm text-muted-foreground">
              ${price.toFixed(2)} each
            </p>
          </div>
        </div>

        {/* Quantity Controls & Remove */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-md border-border hover:bg-secondary"
              onClick={() => onQuantityChange(id, Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-10 text-center font-medium text-foreground">
              {quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-md border-border hover:bg-secondary"
              onClick={() => onQuantityChange(id, quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={() => onRemove(id)}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
};
