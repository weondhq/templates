import { statusLabels, type Order, type Status } from '../data';

const nextStep: Record<Status, { label: string; to: Status } | null> = {
  new: { label: 'Start picking', to: 'picking' },
  picking: { label: 'Mark as shipped', to: 'shipped' },
  held: { label: 'Release order', to: 'new' },
  shipped: null,
};

type Props = { order: Order; total: string; onMove: (id: string, status: Status) => void };

export function OrderPanel({ order, total, onMove }: Props) {
  const step = nextStep[order.status];
  return (
    <aside className="sheet panel" aria-label={`Order ${order.id}`}>
      <h2>{order.id}</h2>
      <p>
        {order.customer}, {order.city}
      </p>
      <span className={`status ${order.status}`}>{statusLabels[order.status]}</span>
      <ul>
        {order.lines.map((line) => (
          <li key={line.sku}>
            <span>
              {line.name}
              <small>{line.sku}</small>
            </span>
            <b>× {line.quantity}</b>
          </li>
        ))}
      </ul>
      <p className="panel-total">
        <span>Total</span>
        <b>{total}</b>
      </p>
      {step && (
        <button type="button" className="button" onClick={() => onMove(order.id, step.to)}>
          {step.label}
        </button>
      )}
    </aside>
  );
}
