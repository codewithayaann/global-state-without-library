import { CartButton } from "@/components/observer/CartButton";
import { CartSidebar } from "@/components/observer/CartSidebar";
import { CartNotification } from "@/components/observer/CartNotification";
import { AddToCartButton } from "@/components/observer/AddToCartButton";
import { FlowDiagram } from "@/components/observer/FlowDiagram";
import { CodeBlock } from "@/components/observer/CodeBlock";
import { Eye, Zap, GitBranch } from "lucide-react";

const observerCode = `class CartStore {
  private subscribers = new Set<Subscriber>();

  subscribe(fn: Subscriber) {
    this.subscribers.add(fn);
    return () => this.subscribers.delete(fn);
  }

  addItem() {
    this.count++;
    this.notify(); // Notify all observers!
  }

  private notify() {
    this.subscribers.forEach(fn => fn(this.count));
  }
}`;

const hookCode = `function useCartObserver() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Subscribe on mount, unsubscribe on unmount
    return cartStore.subscribe(setCount);
  }, []);

  return count;
}`;

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="border-b border-border">
        <div className="container max-w-5xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Eye className="w-6 h-6 text-primary" />
            </div>
            <span className="font-mono text-sm text-primary">Design Pattern</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Observer Pattern
            <span className="text-muted-foreground"> in React</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A behavioral pattern where an object (subject) maintains a list of dependents 
            (observers) and notifies them automatically of any state changes.
          </p>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto px-4 py-12">
        {/* Key Concepts */}
        <section className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="w-10 h-10 rounded-lg bg-observer-subject/10 flex items-center justify-center mb-4">
              <GitBranch className="w-5 h-5 text-observer-subject" />
            </div>
            <h3 className="font-semibold mb-2">Decoupled Components</h3>
            <p className="text-sm text-muted-foreground">
              Observers don't need to know about each other—only the subject.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Automatic Updates</h3>
            <p className="text-sm text-muted-foreground">
              All observers receive updates instantly when state changes.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="w-10 h-10 rounded-lg bg-observer-notification/10 flex items-center justify-center mb-4">
              <Eye className="w-5 h-5 text-observer-notification" />
            </div>
            <h3 className="font-semibold mb-2">Easy to Extend</h3>
            <p className="text-sm text-muted-foreground">
              Add new observers without modifying existing code.
            </p>
          </div>
        </section>

        {/* Interactive Demo */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Interactive Demo</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left: Controls & Diagram */}
            <div className="space-y-6">
              <AddToCartButton />
              
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-mono text-sm text-muted-foreground mb-2">Data Flow</h3>
                <FlowDiagram />
              </div>
            </div>
            
            {/* Right: Observers */}
            <div className="space-y-4">
              <h3 className="font-mono text-sm text-muted-foreground mb-2">
                Observers (auto-update on notify)
              </h3>
              <CartButton />
              <CartSidebar />
              <CartNotification />
            </div>
          </div>
        </section>

        {/* Code Examples */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold mb-6">Implementation</h2>
          
          <div className="grid lg:grid-cols-2 gap-6">
            <CodeBlock title="CartStore.ts (Subject)" code={observerCode} />
            <CodeBlock title="useCartObserver.ts (Hook)" code={hookCode} />
          </div>
        </section>

        {/* Use Cases */}
        <section className="mt-16 p-8 rounded-xl bg-gradient-to-br from-primary/5 to-observer-subject/5 border border-border">
          <h2 className="text-xl font-bold mb-4">When to Use</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-primary">•</span>
              <span>Multiple components need to react to the same state changes</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary">•</span>
              <span>You want loose coupling between components</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary">•</span>
              <span>State changes should trigger updates across the app (e.g., cart, notifications, real-time data)</span>
            </li>
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container max-w-5xl mx-auto px-4 py-8">
          <p className="text-sm text-muted-foreground text-center font-mono">
            Observer Pattern Demo — Built with React + TypeScript
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
