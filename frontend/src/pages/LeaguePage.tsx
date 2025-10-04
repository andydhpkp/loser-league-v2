import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { usersApi } from '../api/users';
import { authApi } from '../api/auth';
import { useAuthStore } from '../store/authStore';

export default function LeaguePage() {
  const navigate = useNavigate();
  const clearUser = useAuthStore((state) => state.clearUser);

  const { data: users, isLoading } = useQuery({
    queryKey: ['allUsers'],
    queryFn: usersApi.getAllUsers,
  });

  const handleLogout = async () => {
    await authApi.logout();
    clearUser();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold">League Standings</h1>
          <div className="space-x-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg"
            >
              My Dashboard
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gray-800 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left">Rank</th>
                <th className="px-6 py-3 text-left">Player</th>
                <th className="px-6 py-3 text-left">Tracks Left</th>
                <th className="px-6 py-3 text-left">Total Wins</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {users?.map((user, index) => {
                const aliveTracks = user.tracks?.filter((t: any) => !t.wrong_pick).length || 0;
                return (
                  <tr key={user.id} className="hover:bg-gray-700">
                    <td className="px-6 py-4">{index + 1}</td>
                    <td className="px-6 py-4 font-semibold">
                      {user.first_name} {user.last_name}
                    </td>
                    <td className="px-6 py-4">{aliveTracks}</td>
                    <td className="px-6 py-4">{user.user_record?.length || 0}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
