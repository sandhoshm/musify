import React from 'react';

const Home = () => {
  return (
    <section className="w-full min-h-[calc(100vh-70px)] bg-gradient-to-br from-slate-900 to-slate-800 text-white flex flex-col items-center pt-10 px-4">
      <header className="text-center mb-8">
        <h1 className="text-5xl font-extrabold text-purple-400 mb-3 drop-shadow-lg tracking-wide">
          Welcome to Musify
        </h1>
        <p className="text-lg text-gray-300 italic leading-relaxed">
          Discover your favorite music and playlists!
        </p>
      </header>
      <main className="w-full max-w-[800px]">
        {/* Search Bar */}
        <div className="relative flex items-center bg-slate-700 rounded-full shadow-md overflow-hidden mb-8">
          <input
            type="text"
            placeholder="Search for songs, artists, or albums..."
            className="w-full bg-transparent border-none outline-none text-white placeholder-gray-400 pl-6 pr-16 py-4 text-sm"
          />
          <button className="absolute right-2 bg-purple-500 hover:bg-purple-600 text-white px-5 py-3 rounded-full transition duration-300 text-sm font-semibold">
            Search
          </button>
        </div>

        {/* Featured Playlists */}
        <section className="mb-12">
          <h2 className="text-3xl font-semibold text-purple-400 mb-6 tracking-wide border-b border-slate-700 pb-2">
            Featured Playlists
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Example Playlist Cards */}
            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-800 to-slate-800 opacity-20 rounded-2xl"></div>
              <h3 className="text-lg font-bold text-white mb-3 relative z-10">Top Hits</h3>
              <p className="text-gray-400 text-sm leading-relaxed relative z-10">The most popular songs right now.</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-800 to-slate-800 opacity-20 rounded-2xl"></div>
              <h3 className="text-lg font-bold text-white mb-3 relative z-10">Chill Vibes</h3>
              <p className="text-gray-400 text-sm leading-relaxed relative z-10">Relax and unwind with these tracks.</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red-800 to-slate-800 opacity-20 rounded-2xl"></div>
              <h3 className="text-lg font-bold text-white mb-3 relative z-10">Workout Mix</h3>
              <p className="text-gray-400 text-sm leading-relaxed relative z-10">Get pumped with these energetic beats.</p>
            </div>
          </div>
        </section>
      </main>
    </section>
  );
};

export default Home;