import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) return <main className='wrap'><div className='sk' style={{ height: 200 }} /></main>;
  if (!user) return <Navigate to='/login' replace />;
  if (role && user.role !== role) {
    return <main className='wrap'><div className='empty'><h2>Admins only</h2><p role='alert' className='error'>You do not have permission to view this page.</p></div></main>;
  }
  return children;
}
