import React, { useEffect } from 'react';

// Ultra-luxury MK ENTERPRISES website with cinematic intro, background music, and elegant golden theme

export default function MKEnterprisesPage() {
  useEffect(() => {
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2021/09/16/audio_3c3b9d2e9f.mp3?filename=luxury-lounge-ambient-9827.mp3');
    audio.volume = 0.4;
    audio.play().catch(() => {});
  }, []);

  const business = {
    name: 'MK ENTERPRISES',
    tagline: 'Luxury Travel & Lifestyle Experiences — Bholath, Punjab',
    address: 'Opposite OBC Bank, Kartarpur Road, Bholath, Punjab 144622',
    phone: '+91 98781 52666',
    email: 'er.mohitkalia@yahoo.in'
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans overflow-hidden relative">
      {/* Cinematic Intro */}
      <div id="intro" className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 animate-fadeOut delay-[4s]">
        <h1 className="text-6xl font-extrabold text-yellow-400 drop-shadow-glow animate-fadeIn mb-4">{business.name}</h1>
        <p className="text-lg text-gray-300 animate-fadeIn delay-[1s]">Where Luxury Meets Perfection</p>
      </div>

      {/* Hero Section with Video */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-80">
          <source src="https://cdn.pixabay.com/video/2019/07/10/25837-352433724_large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-700/40 via-black/80 to-black/95" />
        <div className="relative z-10 text-center animate-fadeInUp">
          <h2 className="text-6xl font-extrabold text-yellow-400 mb-6 drop-shadow-glow">EXPERIENCE THE WORLD IN LUXURY</h2>
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto">Discover elite travel, exclusive resorts, and global adventures curated by MK ENTERPRISES.</p>
          <a href={`tel:${business.phone}`} className="px-10 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold rounded-full shadow-xl hover:scale-105 transition">Call Now</a>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 text-center bg-gradient-to-b from-black to-gray-900">
        <h3 className="text-4xl font-bold text-yellow-400 mb-12 drop-shadow-glow">Global Destinations</h3>
        <div className="flex overflow-x-auto space-x-6 px-6 scrollbar-hide">
          {['Maldives','Dubai','Paris','Switzerland','Singapore'].map((city, i) => (
            <div key={i} className="relative flex-shrink-0 w-80 h-60 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition">
              <img src={`https://source.unsplash.com/800x600/?luxury,travel,${city}`} alt={city} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 flex items-end justify-center">
                <h4 className="text-yellow-300 text-2xl font-semibold mb-4 drop-shadow-glow">{city}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-yellow-500/30 text-center py-8 text-gray-400">
        <p className="text-yellow-400 font-bold tracking-wider text-lg drop-shadow-glow">{business.name}</p>
        <p className="text-sm">© 2025 All Rights Reserved | Crafted with Luxury by MK ENTERPRISES</p>
      </footer>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeInUp { 0% { opacity: 0; transform: translateY(40px);} 100% { opacity: 1; transform: translateY(0);} }
        @keyframes fadeOut { 0% { opacity: 1; } 100% { opacity: 0; visibility: hidden; } }
        .animate-fadeIn { animation: fadeIn 2s ease forwards; }
        .animate-fadeInUp { animation: fadeInUp 3s ease forwards; }
        .animate-fadeOut { animation: fadeOut 1.5s ease forwards; }
        .drop-shadow-glow { text-shadow: 0 0 15px rgba(255,215,0,0.9), 0 0 25px rgba(255,215,0,0.8); }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
