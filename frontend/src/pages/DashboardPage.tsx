import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { tracksApi } from '../api/tracks';
import { useAuthStore } from '../store/authStore';
import { authApi } from '../api/auth';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, clearUser } = useAuthStore();

  const { data: tracks, isLoading } = useQuery({
    queryKey: ['userTracks', user?.id],
    queryFn: () => tracksApi.getUserAliveTracks(user!.id),
    enabled: !!user?.id,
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
          <h1 className="text-3xl font-bold">Dashboard - Week {/* Current Week */}</h1>
          <div className="space-x-4">
            <button
              onClick={() => navigate('/league')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg"
            >
              League View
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
        {tracks && tracks.length > 0 ? (
          <div className="grid gap-6">
            <h2 className="text-2xl font-semibold">Your Tracks</h2>
            {tracks.map((track, index) => (
              <div key={track.id} className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Track {index + 1}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400">Available Picks:</p>
                    <p className="text-2xl font-bold">{track.available_picks.length}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Used Picks:</p>
                    <p className="text-2xl font-bold">{track.used_picks.length}</p>
                  </div>
                  {track.current_pick && (
                    <div className="col-span-2">
                      <p className="text-gray-400">Current Pick:</p>
                      <p className="text-xl font-semibold text-blue-400">{track.current_pick}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-400">No active tracks found</p>
            <button
              onClick={() => navigate('/league')}
              className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg"
            >
              View League
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
