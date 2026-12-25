import Link from 'next/link';
import { DayBoard } from './components/DayBoard';

const features = [
  {
    title: 'Drag a job, everyone knows',
    body: 'Move work between people and the technician and customer get the new time automatically.',
  },
  {
    title: 'See the gaps before 8 am',
    body: 'Free hours, double bookings and travel clashes are visible on one screen for the whole crew.',
  },
  {
    title: 'Close jobs on site',
    body: 'Photos, parts used and a signature are attached to the job before the van leaves.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero wrap">
        <h1>Today’s jobs, on one sheet.</h1>
        <p>Scheduling for plumbing, heating and electrical teams that spend the day on the road.</p>
        <div className="actions">
          <Link className="button" href="/pricing">
            Start free trial
          </Link>
          <Link className="button secondary" href="/#features">
            See how it works
          </Link>
        </div>
        <DayBoard />
      </section>

      <section id="features" className="features wrap">
        <h2>Built for the person who answers the phone</h2>
        <div>
          {features.map((feature) => (
            <article key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
