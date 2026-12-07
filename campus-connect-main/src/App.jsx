import { lazy, Suspense, useState } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastProvider } from './components/Toast';
import { useAuth } from './AuthContext';
import Predict from './pages/Predict';

// These pages are downloaded only when the user visits them
const EventDetails = lazy(() => import('./pages/EventDetails'));
const CreateEvent = lazy(() => import('./pages/CreateEvent'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

export default function App() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  return (
    <ToastProvider>
      <nav className='nav' aria-label='Primary navigation'>
        <Link to='/' className='logo'><img className='logo-mark' src='/logo.svg' alt='' aria-hidden='true' />CampusConnect</Link>
        <div id='primary-navigation' className={open ? 'links open' : 'links'} onClick={() => setOpen(false)}>
          <NavLink to='/' end>Discover</NavLink>
          <NavLink to='/predict'>Placement</NavLink>
          {user && user.role === 'admin' && <NavLink to='/create'>Create Event</NavLink>}
          {user ? (
            <button className='account-button' onClick={logout} aria-label={`Sign out ${user.name}`}>
              <span className='account-avatar' aria-hidden='true'>{user.name.trim().charAt(0).toUpperCase()}</span>
              <span className='account-name'>{user.name.split(' ')[0]}</span>
              <span className='account-action'>Sign out</span>
            </button>
          ) : (
            <>
              <NavLink to='/login'>Login</NavLink>
              <Link className='btn nav-join' to='/register'>Join the community <span aria-hidden='true'>↗</span></Link>
            </>
          )}
        </div>
        <button
          className='burger'
          type='button'
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls='primary-navigation'
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>
      </nav>
      <Suspense fallback={<main className='wrap'><div className='sk' style={{ height: 240 }} /></main>}>
        <div className='page' key={loc.pathname}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/events/:id' element={<EventDetails />} />
            <Route path='/create' element={<ProtectedRoute role='admin'><CreateEvent /></ProtectedRoute>} />
            <Route path='/events/:id/edit' element={<ProtectedRoute role='admin'><CreateEvent /></ProtectedRoute>} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/predict' element={<Predict />} />
            <Route path='*' element={<main className='wrap'><div className='empty'><h2>Page not found</h2><Link className='btn y' to='/'>Back home <span>→</span></Link></div></main>} />
          </Routes>
        </div>
      </Suspense>
    </ToastProvider>
  );
}
