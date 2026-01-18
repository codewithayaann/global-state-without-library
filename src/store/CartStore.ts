type Subscriber = (count: number) => void;

class CartStore {
  private count = 0;
  private subscribers = new Set<Subscriber>();

  subscribe(fn: Subscriber) {
    this.subscribers.add(fn);
    fn(this.count); // sync initial value

    return () => {
      this.subscribers.delete(fn);
    };
  }

  getCount() {
    return this.count;
  }

  getSubscriberCount() {
    return this.subscribers.size;
  }

  addItem() {
    this.count++;
    this.notify();
  }

  reset() {
    this.count = 0;
    this.notify();
  }

  private notify() {
    this.subscribers.forEach((fn) => fn(this.count));
  }
}

export const cartStore = new CartStore();
