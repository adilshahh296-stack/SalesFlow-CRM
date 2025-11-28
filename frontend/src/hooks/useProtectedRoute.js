import { useAuth } from '../context/AuthContext';

export const useProtectedRoute = () => {
  const { user, token, loading } = useAuth();
  return { user, token, loading, isAuthenticated: !!token };
};
