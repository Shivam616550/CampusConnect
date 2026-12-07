import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getEvents, getMyRsvps, rsvpEvent, cancelRsvp, deleteEvent } from '../api';
import { useAuth } from '../AuthContext';
import { useToast } from '../components/Toast';
import { fmt } from '../format';
import EventCard from '../components/EventCard';
import StatCard from '../components/StatCard';
import Reveal from '../components/Reveal';

const categories = ['All', 'Tech', 'Cultural', 'Sports'];
const highlights = [
  {
    number: '01',
    title: 'Find your people',
    text: 'Meet the clubs, classmates and communities that make campus feel like yours.',
    className: 'find',
  },
  {
    number: '02',
    title: 'Make a plan',
    text: 'See what is happening, compare dates and save a spot in a couple of clicks.',
    className: 'plan',
  },
  {
    number: '03',
    title: 'Show up',
    text: 'Spend less time searching group chats and more time being part of it.',
    className: 'show-up',
  },
];

export default function Home() {
  const { user } = useAuth();
  const toast = useToast();
  const [events, setEvents] = useState([]);
  const [myIds, setMyIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  async function loadData() {
    try {
      const eventList = await getEvents();
      setEvents(eventList);
      if (user) {
        const mine = await getMyRsvps();
        setMyIds(mine.map((event) => event.id));
      } else {
        setMyIds([]);
      }
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function toggleRegister(id) {
    try {
      const wasRegistered = myIds.includes(id);
      if (wasRegistered) await cancelRsvp(id);
      else await rsvpEvent(id);
      await loadData();
      toast(wasRegistered ? 'RSVP cancelled' : "You're in! See you there.");
    } catch (err) {
      toast(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteEvent(id);
      await loadData();
      toast('Event deleted');
    } catch (err) {
      toast(err.message);
    }
  }

  const query = search.trim().toLowerCase();
  const filtered = events.filter((event) => {
    const matchesText = event.title.toLowerCase().includes(query)
      || event.club.toLowerCase().includes(query);
    return matchesText && (category === 'All' || event.category === category);
  });
  const today = new Date().toISOString().slice(0, 10);
  const next = [...events]
    .filter((event) => event.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))[0] || events[0];

  return (
    <main className='home-page'>
      <section className='home-hero wrap' aria-labelledby='home-title'>
        <div className='home-hero__inner'>
          <div className='hero-copy'>
            <p className='hero-eyebrow'><span /> Campus life, brought together</p>
            <h1 className='hero-title' id='home-title'>The best parts of campus happen <em>together.</em></h1>
            <p className='hero-lead'>Find events, meet your people and make your next campus moment happen.</p>
            <div className='hero-actions'>
              <a className='btn y' href='#events'>Explore what&apos;s on <span aria-hidden='true'>↓</span></a>
              {user ? (
                <Link className='hero-text-link' to='/predict'>Explore placement insights <span aria-hidden='true'>↗</span></Link>
              ) : (
                <Link className='hero-text-link' to='/register'>Join the community <span aria-hidden='true'>↗</span></Link>
              )}
            </div>
            <div className='hero-caption'>
              <span className='caption-mark' aria-hidden='true'>CC</span>
              <span>Made for students, clubs and the moments in between.</span>
            </div>
          </div>

          <div className='hero-art-shell'>
            <div className='hero-art'>
              <svg className='campus-illustration' viewBox='0 0 640 520' role='img' aria-labelledby='campus-art-title'>
                <title id='campus-art-title'>Illustration of a welcoming campus courtyard</title>
                <rect width='640' height='520' fill='#dfe8d8' />
                <circle cx='494' cy='99' r='48' fill='#e8a66f' />
                <path d='M0 315c82-48 141-44 217-12 77 32 133 20 201-20 87-52 151-50 222-7v244H0z' fill='#c5d6bd' />
                <path d='M0 383c93-37 171-32 248 7 82 41 156 37 236 4 61-25 104-26 156-9v135H0z' fill='#9fbd9e' />
                <path d='m167 171 134-91 134 91z' fill='#315d49' />
                <rect x='184' y='169' width='234' height='190' rx='4' fill='#f5f0e2' />
                <rect x='205' y='194' width='48' height='61' rx='2' fill='#96b5a0' />
                <rect x='277' y='194' width='48' height='61' rx='2' fill='#96b5a0' />
                <rect x='349' y='194' width='48' height='61' rx='2' fill='#96b5a0' />
                <rect x='205' y='273' width='48' height='61' rx='2' fill='#96b5a0' />
                <rect x='277' y='273' width='48' height='86' rx='2' fill='#bd7659' />
                <rect x='349' y='273' width='48' height='61' rx='2' fill='#96b5a0' />
                <path d='M0 442c120-38 231-25 326 10 92 34 197 30 314-9v77H0z' fill='#668c6e' />
                <path d='M79 340V215m0 12c-29-24-36-45-30-63 25 7 40 24 40 50m-10 4c22-31 45-36 61-27-12 25-32 38-59 39' fill='none' stroke='#315d49' strokeLinecap='round' strokeLinejoin='round' strokeWidth='13' />
                <path d='M510 365v-93m0 22c-22-20-26-37-22-52 19 6 30 19 30 40m-7 5c17-23 34-27 46-20-9 19-24 29-45 30' fill='none' stroke='#315d49' strokeLinecap='round' strokeLinejoin='round' strokeWidth='11' />
                <circle cx='133' cy='382' r='16' fill='#bd7659' />
                <path d='M111 444c2-32 9-45 22-45s22 13 24 45' fill='#315d49' />
                <circle cx='452' cy='378' r='14' fill='#e8a66f' />
                <path d='M432 437c2-29 8-42 20-42s21 13 23 42' fill='#b95640' />
                <path d='M286 360h31v13h-31zm-7 13h45v7h-45z' fill='#315d49' />
              </svg>
              <span className='art-caption'>A LITTLE CLOSER TO CAMPUS</span>
              <img className='art-stamp' src='/logo.svg' alt='' aria-hidden='true' />
            </div>
            {next ? (
              <Link className='hero-ticket' to={`/events/${next.id}`} aria-label={`View upcoming event: ${next.title}`}>
                <span className='ticket-date'><b>{fmt(next.date).day}</b><span>{fmt(next.date).mon}</span></span>
                <span className='ticket-copy'><small>UP NEXT ON CAMPUS</small><strong>{next.title}</strong><span>{next.club}</span></span>
                <span className='ticket-arrow' aria-hidden='true'>↗</span>
              </Link>
            ) : (
              <div className='hero-ticket hero-ticket--empty'>
                <span className='ticket-date'><b>+</b></span>
                <span className='ticket-copy'><small>YOUR CAMPUS CALENDAR</small><strong>Good things start here.</strong><span>Find something to look forward to.</span></span>
              </div>
            )}
          </div>
        </div>
        <a className='scroll-cue' href='#why-campus-connect'><span aria-hidden='true'>↓</span> SCROLL TO EXPLORE</a>
      </section>

      <section className='value-section wrap' id='why-campus-connect' aria-labelledby='value-title'>
        <div className='value-heading'>
          <div>
            <p className='eyebrow'>LESS SCROLLING. MORE SHOWING UP.</p>
            <h2 id='value-title'>Campus feels better <em>together.</em></h2>
          </div>
          <p>One easy place to discover what&apos;s happening and decide what to be part of.</p>
        </div>
        <div className='value-grid'>
          {highlights.map((item, index) => (
            <Reveal key={item.number} d={index}>
              <article className={`value-card ${item.className}`}>
                <span className='value-number'>{item.number}</span>
                <div className='value-symbol' aria-hidden='true'>
                  {index === 0 ? '○' : index === 1 ? '↗' : '＋'}
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className='event-area' id='events' aria-labelledby='events-title'>
        <div className='wrap event-browser'>
          <div className='stats' aria-label='Campus event overview'>
            <StatCard label='Events to explore' value={events.length} />
            <StatCard label='Matching your search' value={filtered.length} />
            <StatCard label='Your RSVPs' value={myIds.length} />
          </div>

          <div className='section-heading'>
            <div>
              <p className='eyebrow'>MAKE A PLAN</p>
              <h2 id='events-title'>Find your next thing.</h2>
            </div>
            <p className='muted'>{filtered.length} {filtered.length === 1 ? 'event' : 'events'} to explore</p>
          </div>
          <div className='controls'>
            <label className='search-field'>
              <span aria-hidden='true'>⌕</span>
              <input
                type='search'
                placeholder='Search events or clubs'
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label='Search events or clubs'
              />
            </label>
            <div className='chips' aria-label='Filter events by category'>
              {categories.map((item) => (
                <button
                  key={item}
                  type='button'
                  className={item === category ? 'chip active' : 'chip'}
                  aria-pressed={item === category}
                  onClick={() => setCategory(item)}
                >
                  {item === 'Cultural' ? 'Culture' : item}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <section className='grid' aria-label='Loading events'>
              {[1, 2, 3].map((item) => <div key={item} className='sk' />)}
            </section>
          ) : error ? (
            <div className='empty'>
              <h2>Could not load events</h2>
              <p role='alert' className='error'>{error}</p>
              <button className='btn y' onClick={loadData}>Try again</button>
            </div>
          ) : filtered.length === 0 ? (
            <div className='empty'>
              <h2>No events found</h2>
              <p className='muted'>Try another search or choose a different category.</p>
            </div>
          ) : (
            <section className='grid' aria-live='polite'>
              {filtered.map((event, index) => (
                <Reveal key={event.id} d={index % 3}>
                  <EventCard
                    event={event}
                    isRegistered={myIds.includes(event.id)}
                    onToggle={user ? toggleRegister : null}
                    isAdmin={user?.role === 'admin'}
                    onDelete={handleDelete}
                  />
                </Reveal>
              ))}
            </section>
          )}
        </div>
      </section>

      <section className='closing-cta wrap' aria-labelledby='closing-title'>
        <div>
          <p className='eyebrow'>YOUR NEXT CAMPUS MOMENT</p>
          <h2 id='closing-title'>Make a little room for <em>something good.</em></h2>
          <p>There&apos;s always something worth stepping out for.</p>
        </div>
        <a className='btn y' href='#events'>Browse events <span aria-hidden='true'>↑</span></a>
      </section>

      <footer className='site-footer'>
        <div className='site-footer__inner wrap'>
          <Link to='/' className='footer-brand'><img src='/logo.svg' alt='' aria-hidden='true' />CampusConnect</Link>
          <p>Find your people. Make the most of campus.</p>
          <div className='footer-links'>
            <a href='#events'>Events</a>
            <Link to='/predict'>Placement predictor</Link>
            {!user && <Link to='/login'>Log in</Link>}
          </div>
          <span className='footer-copy'>© {new Date().getFullYear()} CampusConnect</span>
        </div>
      </footer>
    </main>
  );
}
