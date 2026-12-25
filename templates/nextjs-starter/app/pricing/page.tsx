import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Pricing' };

const plans = [
  {
    name: 'Solo',
    price: '$0',
    note: 'for one technician',
    items: ['Day and week schedule', 'Customer text reminders', 'Job photos'],
  },
  {
    name: 'Crew',
    price: '$19',
    note: 'per technician, per month',
    items: ['Everything in Solo', 'Team board and drag to reassign', 'Quotes and signatures', 'Calendar sync'],
    featured: true,
  },
  {
    name: 'Company',
    price: '$39',
    note: 'per technician, per month',
    items: ['Everything in Crew', 'Multiple branches', 'Roles and permissions', 'Data export'],
  },
];

export default function PricingPage() {
  return (
    <section className="pricing wrap">
      <h1>Pay for the people in the field.</h1>
      <p>Office staff are free on every plan. Try Crew for 14 days without a card.</p>
      <div className="plans">
        {plans.map((plan) => (
          <article key={plan.name} className={plan.featured ? 'plan featured' : 'plan'}>
            <h2>{plan.name}</h2>
            <p className="price">
              {plan.price} <span>{plan.note}</span>
            </p>
            <ul>
              {plan.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className={plan.featured ? 'button' : 'button secondary'} href="mailto:hello@example.com">
              Choose {plan.name}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
