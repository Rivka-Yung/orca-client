import React, { useEffect, useState } from 'react';
import { httpService } from '../services/httpService';
import { ApiError } from '../services/errorLogger';

interface User {
  id: number;
  userName: string;
  email: string;
}

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedUsers = await httpService.get<User[]>('/users');
        setUsers(fetchedUsers);
        console.log('Users fetched successfully:', fetchedUsers);
      } catch (err) {
        // err כאן יהיה ApiError מה-interceptor
        const apiError = err as ApiError;
        setError(apiError.message);
        
        // אופציונלי: לוג נוסף ברמת הקומפוננטה
        console.error('Error in UserList component:', {
          message: apiError.message,
          status: apiError.status,
          shouldRetry: apiError.shouldRetry
        });
        
        // טיפול בהתאם לסוג השגיאה
        if (apiError.shouldLogout) {
          // כאן אפשר להוסיף לוגיקה לניתוב לדף לוגין
          console.warn('User should be redirected to login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <h2>User List</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user.id}>
              {user.userName} ({user.email})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;