import { useState } from 'react';
import { orders as initialOrders, statusLabels, type Order, type Status } from '../data';
import { OrderPanel } from './OrderPanel';

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
const filters = ['all', 'new', 'picking', 'held', 'shipped'] as const;

export function Orders() {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState<'all' | Status>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(initialOrders[0].id);

  const needle = query.trim().toLowerCase();
  const visible = orders.filter(
    (order) =>
      (filter === 'all' || order.status === filter) &&
      `${order.id} ${order.customer} ${order.city}`.toLowerCase().includes(needle),
  );
  const selected = orders.find((order) => order.id === selectedId);
  const openValue = orders.filter((order) => order.status !== 'shipped').reduce((sum, order) => sum + order.total, 0);
  const countOf = (status: Status) => orders.filter((order) => order.status === status).length;

  const move = (id: string, status: Status) =>
    setOrders((current) => current.map((order: Order) => (order.id === id ? { ...order, status } : order)));

  return (
    <>
      <dl className="summary">
        <div><dt>Waiting to pick</dt><dd>{countOf('new')}</dd></div>
        <div><dt>Being picked</dt><dd>{countOf('picking')}</dd></div>
        <div><dt>On hold</dt><dd>{countOf('held')}</dd></div>
        <div><dt>Open order value</dt><dd>{money.format(openValue)}</dd></div>
      </dl>

      <div className="toolbar">
        <div className="segments" role="group" aria-label="Filter by status">
          {filters.map((item) => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item === 'all' ? 'All' : statusLabels[item]}
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label="Search orders"
          placeholder="Search order, customer or city"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="workspace">
        <div className="sheet table-scroll">
          <table>
            <thead>
              <tr><th>Order</th><th>Customer</th><th>Placed</th><th>Status</th><th className="number">Total</th></tr>
            </thead>
            <tbody>
              {visible.map((order) => (
                <tr key={order.id} className={order.id === selectedId ? 'selected' : undefined}>
                  <td>
                    <button type="button" className="link" onClick={() => setSelectedId(order.id)}>
                      {order.id}
                    </button>
                  </td>
                  <td>
                    {order.customer}
                    <small>{order.city}</small>
                  </td>
                  <td>{day.format(new Date(order.placed))}</td>
                  <td><span className={`status ${order.status}`}>{statusLabels[order.status]}</span></td>
                  <td className="number">{money.format(order.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!visible.length && <p className="empty">No orders match. Clear the search or choose another status.</p>}
        </div>
        {selected && <OrderPanel order={selected} total={money.format(selected.total)} onMove={move} />}
      </div>
    </>
  );
}
