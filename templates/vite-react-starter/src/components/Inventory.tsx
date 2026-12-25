import { products } from '../data';

export function Inventory() {
  const scale = Math.max(...products.map((product) => product.onHand));
  return (
    <div className="sheet table-scroll">
      <table>
        <thead>
          <tr><th>Product</th><th>Stock level</th><th className="number">On hand</th><th className="number">Reorder at</th></tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const low = product.onHand < product.reorderAt;
            return (
              <tr key={product.sku}>
                <td>
                  {product.name}
                  <small>{product.sku}</small>
                </td>
                <td>
                  <span className="level">
                    <i className={low ? 'low' : ''} style={{ width: `${(product.onHand / scale) * 100}%` }} />
                  </span>
                  {low && <small className="warning">Below reorder point</small>}
                </td>
                <td className="number">{product.onHand}</td>
                <td className="number">{product.reorderAt}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
