import { ArrowDown } from "lucide-react";

export function FlowDiagram() {
  return (
    <div className="flex flex-col items-center gap-2 py-6">
      <div className="px-4 py-2 rounded-lg bg-observer-subject/20 border border-observer-subject/40 font-mono text-sm text-observer-subject">
        AddToCartButton
      </div>
      
      <ArrowDown className="w-5 h-5 text-muted-foreground animate-flow-down" />
      
      <div className="px-4 py-2 rounded-lg bg-observer-subject/20 border border-observer-subject/40 font-mono text-sm text-observer-subject">
        CartStore (Subject)
      </div>
      
      <div className="flex items-center gap-2 text-muted-foreground font-mono text-xs">
        <span>↓</span>
        <span className="text-observer-subject">notify()</span>
        <span>↓</span>
      </div>
      
      <div className="flex flex-wrap justify-center gap-3 mt-1">
        <div className="px-3 py-1.5 rounded-md bg-observer-cart/20 border border-observer-cart/40 font-mono text-xs text-observer-cart">
          CartBtn
        </div>
        <div className="px-3 py-1.5 rounded-md bg-observer-sidebar/20 border border-observer-sidebar/40 font-mono text-xs text-observer-sidebar">
          Sidebar
        </div>
        <div className="px-3 py-1.5 rounded-md bg-observer-notification/20 border border-observer-notification/40 font-mono text-xs text-observer-notification">
          Notification
        </div>
      </div>
      
      <p className="text-xs text-muted-foreground font-mono mt-2">(Observers)</p>
    </div>
  );
}
