type Job = { title: string; place: string; start: number; hours: number; kind: 'install' | 'repair' | 'visit' };

const FIRST_HOUR = 8;
const HOURS = 9;

const crew: { name: string; jobs: Job[] }[] = [
  {
    name: 'Amara',
    jobs: [
      { title: 'Heat pump install', place: 'Orchard Rd', start: 8, hours: 3.5, kind: 'install' },
      { title: 'Annual service', place: 'Mill Lane', start: 13, hours: 2, kind: 'visit' },
    ],
  },
  {
    name: 'Bruno',
    jobs: [
      { title: 'No hot water', place: 'Canal St', start: 8.5, hours: 1.5, kind: 'repair' },
      { title: 'Boiler swap', place: 'Kiln Court', start: 11, hours: 4, kind: 'install' },
    ],
  },
  {
    name: 'Chen',
    jobs: [
      { title: 'Site survey', place: 'Harbour Way', start: 9, hours: 2, kind: 'visit' },
      { title: 'Leak repair', place: 'Station Sq', start: 12, hours: 1.5, kind: 'repair' },
      { title: 'Thermostat fit', place: 'Elm Grove', start: 14.5, hours: 2, kind: 'install' },
    ],
  },
];

const clock = (value: number) => `${Math.floor(value)}:${value % 1 ? '30' : '00'}`;
const percent = (hours: number) => `${(hours / HOURS) * 100}%`;

export function DayBoard() {
  return (
    <figure className="board">
      <figcaption>
        <strong>Thursday</strong>
        <span className="legend">
          <span className="install">Install</span>
          <span className="repair">Repair</span>
          <span className="visit">Visit</span>
        </span>
      </figcaption>
      <div className="board-scroll">
        <div className="board-grid">
          <div className="hours" aria-hidden="true">
            {Array.from({ length: HOURS }, (_, index) => (
              <span key={index}>{FIRST_HOUR + index}:00</span>
            ))}
          </div>
          {crew.map((person) => (
            <div className="lane" key={person.name}>
              <b>{person.name}</b>
              <ul aria-label={`Jobs for ${person.name}`}>
                {person.jobs.map((job) => (
                  <li
                    key={job.title}
                    className={job.kind}
                    style={{ left: percent(job.start - FIRST_HOUR), width: percent(job.hours) }}
                  >
                    <strong>{job.title}</strong>
                    <span>
                      {clock(job.start)} · {job.place}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
