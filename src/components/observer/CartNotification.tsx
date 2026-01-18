import { useCartObserver } from "@/hooks/useCartObserver";
import { ObserverCard } from "./ObserverCard";
import { Bell, BellOff } from "lucide-react";
import { useEffect, useState } from "react";

export function CartNotification() {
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
    <ObserverCard
      variant="notification"
      title="CartNotification"
      icon="🔔"
      isActive={isActive}
    >
      <div className="flex items-center gap-3">
        {count > 0 ? (
          <>
            <Bell className="w-5 h-5 text-observer-notification" />
            <span className="font-mono text-lg">
              <span className="text-observer-notification font-bold">{count}</span> items
              in cart
            </span>
          </>
        ) : (
          <>
            <BellOff className="w-5 h-5 text-muted-foreground" />
            <span className="font-mono text-lg text-muted-foreground">No items yet</span>
          </>
        )}
      </div>
    </ObserverCard>
  );
}
