export type Status = 'new' | 'picking' | 'shipped' | 'held';

export type Order = {
  id: string;
  customer: string;
  city: string;
  placed: string;
  total: number;
  status: Status;
  lines: { sku: string; name: string; quantity: number }[];
};

export type Product = { sku: string; name: string; onHand: number; reorderAt: number };

export const statusLabels: Record<Status, string> = {
  new: 'New',
  picking: 'Picking',
  shipped: 'Shipped',
  held: 'On hold',
};

export const products: Product[] = [
  { sku: 'MUG-350', name: 'Stoneware mug, 350 ml', onHand: 412, reorderAt: 120 },
  { sku: 'BWL-180', name: 'Serving bowl, 18 cm', onHand: 74, reorderAt: 90 },
  { sku: 'PLT-270', name: 'Dinner plate, 27 cm', onHand: 233, reorderAt: 150 },
  { sku: 'JUG-100', name: 'Water jug, 1 l', onHand: 12, reorderAt: 40 },
  { sku: 'CUP-090', name: 'Espresso cup, 90 ml', onHand: 508, reorderAt: 200 },
];

const line = (sku: string, quantity: number) => ({
  sku,
  quantity,
  name: products.find((product) => product.sku === sku)?.name ?? sku,
});

export const orders: Order[] = [
  { id: 'SO-2041', customer: 'Corner Table Café', city: 'Leeds', placed: '2026-03-12', total: 486, status: 'new', lines: [line('MUG-350', 36), line('CUP-090', 24)] },
  { id: 'SO-2040', customer: 'Hollis & Daughter', city: 'Bristol', placed: '2026-03-12', total: 1240, status: 'picking', lines: [line('PLT-270', 60), line('BWL-180', 24)] },
  { id: 'SO-2039', customer: 'The Allotment Kitchen', city: 'York', placed: '2026-03-11', total: 312, status: 'held', lines: [line('JUG-100', 18)] },
  { id: 'SO-2038', customer: 'Saltmarsh Rooms', city: 'Whitby', placed: '2026-03-11', total: 918, status: 'shipped', lines: [line('PLT-270', 40), line('MUG-350', 40)] },
  { id: 'SO-2037', customer: 'Fern Street Bakery', city: 'Manchester', placed: '2026-03-10', total: 204, status: 'shipped', lines: [line('CUP-090', 48)] },
  { id: 'SO-2036', customer: 'Lantern Hotel', city: 'Durham', placed: '2026-03-10', total: 1876, status: 'picking', lines: [line('PLT-270', 80), line('BWL-180', 40), line('JUG-100', 12)] },
];
