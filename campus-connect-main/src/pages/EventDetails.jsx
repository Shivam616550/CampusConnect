import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getEvent, deleteEvent } from '../api';
import { useAuth } from '../AuthContext';
import { fmt } from '../format';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError('');
    getEvent(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleDelete() {
    try {
      await deleteEvent(id);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <main className='wrap'><div className='sk' style={{ height: 380 }} /></main>;
  if (error) return <main className='wrap'><div className='empty'><h2>Something went wrong</h2><p role='alert' className='error'>{error}</p><Link className='btn y' to='/'>Back to events</Link></div></main>;

  const pct = Math.min(100, Math.round((event.registered / event.seats) * 100));
  return (
    <main className='wrap'>
      <Link className='back' to='/'>← Back to events</Link>
      <article className={`detail ${event.category}`}>
        <span className='pill'>{event.category}</span>
        <h1>{event.title}</h1>
        <p>Organised by {event.club}</p>
        <div className='facts'>
          <div>{fmt(event.date).full}</div>
          <div>{event.registered} of {event.seats} seats taken</div>
        </div>
        <div className='seat'><i style={{ '--w': `${pct}%` }} /></div>
        {user && user.role === 'admin' && (
          <div className='row'>
            <Link className='btn y' to={`/events/${id}/edit`}>Edit event</Link>
            {confirm ? (
              <>
                <button className='btn y' onClick={handleDelete}>Yes, delete it</button>
                <button className='btn' onClick={() => setConfirm(false)}>Keep event</button>
              </>
            ) : (
              <button className='btn' onClick={() => setConfirm(true)}>Delete event</button>
            )}
          </div>
        )}
      </article>
    </main>
  );
}
