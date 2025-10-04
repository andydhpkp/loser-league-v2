import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { authApi } from '../api/auth';
import { useAuthStore } from '../store/authStore';
import { tracksApi } from '../api/tracks';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, setUser, clearUser } = useAuthStore();

  // Fetch logged-in user if not in store
  const { data: fetchedUser } = useQuery({
    queryKey: ['loggedInUser'],
    queryFn: authApi.getLoggedInUser,
    enabled: !user,
  });

  useEffect(() => {
    if (fetchedUser) {
      setUser(fetchedUser);
    }
  }, [fetchedUser, setUser]);

  const { data: tracks } = useQuery({
    queryKey: ['userTracks', user?.id],
    queryFn: () => tracksApi.getUserAliveTracks(user!.id),
    enabled: !!user?.id,
  });

  const handleLogout = async () => {
    await authApi.logout();
    clearUser();
    navigate('/');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const aliveTracks = tracks?.filter((t) => !t.wrong_pick) || [];

  // Redirect to dashboard if user has tracks
  if (aliveTracks.length > 0) {
    navigate('/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold">Profile</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gray-800 p-8 rounded-lg max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">Welcome, {user.first_name}!</h2>
          <div className="space-y-4">
            <div>
              <p className="text-gray-400">Username</p>
              <p className="text-xl">{user.username}</p>
            </div>
            <div>
              <p className="text-gray-400">Email</p>
              <p className="text-xl">{user.email}</p>
            </div>
            <div>
              <p className="text-gray-400">Total Wins</p>
              <p className="text-xl">{user.user_record?.length || 0}</p>
            </div>
          </div>

          {aliveTracks.length === 0 && (
            <div className="mt-8 text-center">
              <p className="text-gray-400 mb-4">
                You don't have any active tracks. Contact an admin to get started!
              </p>
              <button
                onClick={() => navigate('/league')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg"
              >
                View League Standings
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
