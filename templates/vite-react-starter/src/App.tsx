import { useState } from 'react';
import { Inventory } from './components/Inventory';
import { Orders } from './components/Orders';

const views = { orders: 'Orders', inventory: 'Inventory' } as const;

export function App() {
  const [view, setView] = useState<keyof typeof views>('orders');

  return (
    <>
      <header className="appbar">
        <span className="brand">Stockroom</span>
        <nav aria-label="Main">
          {(Object.keys(views) as (keyof typeof views)[]).map((key) => (
            <button key={key} type="button" aria-current={view === key ? 'page' : undefined} onClick={() => setView(key)}>
              {views[key]}
            </button>
          ))}
        </nav>
        <span className="sample">Sample data</span>
      </header>
      <main>
        <h1>{views[view]}</h1>
        {view === 'orders' ? <Orders /> : <Inventory />}
      </main>
    </>
  );
}
