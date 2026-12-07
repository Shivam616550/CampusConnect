import { useState } from 'react';
import { Link } from 'react-router-dom';
import { fmt } from '../format';

export default function EventCard({ event, isRegistered, onToggle, isAdmin, onDelete }) {
  const [confirm, setConfirm] = useState(false);
  const left = event.seats - event.registered;
  const pct = Math.min(100, Math.round((event.registered / event.seats) * 100));
  const { day, mon, year } = fmt(event.date);
  const tag = left <= 0 ? 'Sold out' : pct >= 80 ? 'Almost full' : null;

  return (
    <article className={`card ${event.category}`}>
      {tag && <span className='sticker'>{tag}</span>}
      <div className='card-top'>
        <div className='date'><b>{day}</b><span>{mon} {year}</span></div>
        <span className='pill'>{event.category}</span>
      </div>
      <h3><Link to={`/events/${event.id}`}>{event.title}</Link></h3>
      <p className='by'>{event.club}</p>
      <div className='seat'><i style={{ '--w': `${pct}%` }} /></div>
      <p className='left'>{left > 0 ? `${left} of ${event.seats} seats left` : 'No seats left'}</p>
      {onToggle ? (
        <button className={isRegistered ? 'rsvp on' : 'rsvp'} onClick={() => onToggle(event.id)} disabled={left <= 0 && !isRegistered}>
          {isRegistered ? "You're in · Cancel" : 'RSVP'}<span>→</span>
        </button>
      ) : (
        <Link className='rsvp' to='/login'>Login to RSVP<span>→</span></Link>
      )}
      {isAdmin && (
        <div className='admin'>
          <Link className='mini' to={`/events/${event.id}/edit`}>Edit</Link>
          {confirm ? (
            <>
              <button className='mini danger' onClick={() => onDelete(event.id)}>Confirm delete</button>
              <button className='mini' onClick={() => setConfirm(false)}>Cancel</button>
            </>
          ) : (
            <button className='mini' onClick={() => setConfirm(true)}>Delete</button>
          )}
        </div>
      )}
    </article>
  );
}
