import { useEffect, useState } from "react";
import { cartStore } from "@/store/CartStore";

export function useCartObserver() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    return cartStore.subscribe(setCount);
  }, []);

  return count;
}
