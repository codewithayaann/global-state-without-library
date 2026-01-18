import { useCartObserver } from "@/hooks/useCartObserver";
import { ObserverCard } from "./ObserverCard";
import { ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

export function CartButton() {
  const count = useCartObserver();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (count > 0) {
      setIsActive(true);
      const timer = setTimeout(() => setIsActive(false), 300);
      return () => clearTimeout(timer);
    }
  }, [count]);

  return (
    <ObserverCard variant="cart" title="CartButton" icon="🛒" isActive={isActive}>
      <div className="flex items-center gap-3">
        <ShoppingCart className="w-5 h-5 text-observer-cart" />
        <span className="font-mono text-lg">
          Cart (<span className="text-observer-cart font-bold">{count}</span>)
        </span>
      </div>
    </ObserverCard>
  );
}
