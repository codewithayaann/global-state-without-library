import { cartStore } from "@/store/CartStore";
import { Plus, RotateCcw } from "lucide-react";
import { ObserverCard } from "./ObserverCard";

export function AddToCartButton() {
  return (
    <ObserverCard variant="subject" title="CartStore (Subject)" icon="🎯" className="w-full">
      <div className="flex flex-col gap-4">
        <p className="text-sm text-muted-foreground font-mono">
          The subject notifies all observers when state changes
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => cartStore.addItem()}
            className="flex items-center gap-2 px-4 py-2.5 bg-observer-subject text-white font-mono font-semibold rounded-lg hover:opacity-90 transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add to Cart
          </button>
          <button
            onClick={() => cartStore.reset()}
            className="flex items-center gap-2 px-4 py-2.5 border border-observer-subject/50 text-observer-subject font-mono font-semibold rounded-lg hover:bg-observer-subject/10 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>
    </ObserverCard>
  );
}
