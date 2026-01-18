import { useCartObserver } from "@/hooks/useCartObserver";
import { ObserverCard } from "./ObserverCard";
import { Package } from "lucide-react";
import { useEffect, useState } from "react";

export function CartSidebar() {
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
    <ObserverCard variant="sidebar" title="CartSidebar" icon="📦" isActive={isActive}>
      <div className="flex items-center gap-3">
        <Package className="w-5 h-5 text-observer-sidebar" />
        <span className="font-mono text-lg">
          Total items: <span className="text-observer-sidebar font-bold">{count}</span>
        </span>
      </div>
    </ObserverCard>
  );
}
