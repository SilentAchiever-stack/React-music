import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const MUSIC_CATALOG = [
  { id: 1, title: "Blinding Lights", artist: "The Weeknd", genre: "pop", year: 2019, duration: "3:20", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSQNFYdVGeiEa8s2DVb4KnJmxmNQ6vsR24PQ&s", spotifyId: "0VjIjW4GlUZAMYd2vXMi3b", youtubeId: "4NRXx6U8ABQ", soundcloudUrl: "https://soundcloud.com/theweeknd/blinding-lights", popular: true },
  { id: 2, title: "Watermelon Sugar", artist: "Harry Styles", genre: "pop", year: 2020, duration: "2:54", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6kG3G9WBSv_DZpu0h5c796wiBWp-jbDd2gw&s", spotifyId: "6UelLqGlWMcVH1E5c4H7lY", youtubeId: "E07s5ZYygMg", soundcloudUrl: "https://soundcloud.com/harrystyles/watermelon-sugar", popular: true },
  { id: 3, title: "Levitating", artist: "Dua Lipa", genre: "pop", year: 2020, duration: "3:23", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjjjrkWPE26Z87m_5CqoDP8gaapV22UM6MPA&s", spotifyId: "463CkQjx2Zk1yXoBuierM9", youtubeId: "TUVcZfQe-Kw", soundcloudUrl: "https://soundcloud.com/dualipa/levitating", popular: true },
  { id: 4, title: "Bohemian Rhapsody", artist: "Queen", genre: "rock", year: 1975, duration: "5:55", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV42TusCuAzx2FQTVAYNnq9PK1V6yKlRb7g&s", spotifyId: "4u7EnebtmKWzUH433cf5Qv", youtubeId: "fJ9rUzIMcZQ", soundcloudUrl: "https://soundcloud.com/queen-official/bohemian-rhapsody", popular: true },
  { id: 5, title: "Smells Like Teen Spirit", artist: "Nirvana", genre: "rock", year: 1991, duration: "5:01", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ037mxKjRqY3CyIsVCJFAZjBXD_PrsJQ133g&s", spotifyId: "4CeeEOM32jQcH3eN9Q2dGj", youtubeId: "hTWKbfoikeg", soundcloudUrl: "https://soundcloud.com/nirvana/smells-like-teen-spirit", popular: true },
  { id: 6, title: "Hotel California", artist: "Eagles", genre: "rock", year: 1976, duration: "6:30", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS73xEWslfGIyRKUCvHNUu7IBuP1rdRRZ4Ug&s", spotifyId: "40riOy7x9W7GXjyGp4pjAv", youtubeId: "09839DpTctU", soundcloudUrl: "https://soundcloud.com/eagles/hotel-california", popular: false },
  { id: 7, title: "God's Plan", artist: "Drake", genre: "hip-hop", year: 2018, duration: "3:19", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGdoK3x6-JWgNpBSynpgyYGazRoCT84Jh1aA&s", spotifyId: "6DCZcSspjsKoFjzjrWoCdn", youtubeId: "xpVfcZ0ZcFM", soundcloudUrl: "https://soundcloud.com/octobersveryown/gods-plan", popular: true },
  { id: 8, title: "HUMBLE.", artist: "Kendrick Lamar", genre: "hip-hop", year: 2017, duration: "2:57", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqiAAbIojZpiIeS19ET2TLFLO33LW589dbbA&s", spotifyId: "7KXjTSCq5nL1LoYtL7XAwS", youtubeId: "tvTRZJ-4EyI", soundcloudUrl: "https://soundcloud.com/kendrick-lamar-music/humble", popular: true },
  { id: 9, title: "Strobe", artist: "Deadmau5", genre: "electronic", year: 2009, duration: "10:36", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHE1atagmp9Vr6v0B2kGUFVJSe7bWGXQIuFg&s", spotifyId: "7MXVkk9YMctZqd1Srtv4MB", youtubeId: "tKi9Z-f6qX4", soundcloudUrl: "https://soundcloud.com/deadmau5/strobe", popular: false },
  { id: 10, title: "Clarity", artist: "Zedd ft. Foxes", genre: "electronic", year: 2012, duration: "4:31", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREJE1180Rnk_IFgTxcG8ghPGqauLuywN-4RA&s", spotifyId: "3vdLVMw6aJmKwNcs5dBjWw", youtubeId: "IxxstCcJlsc", soundcloudUrl: "https://soundcloud.com/zedd/clarity-feat-foxes", popular: true },
  { id: 11, title: "Take Five", artist: "Dave Brubeck Quartet", genre: "jazz", year: 1959, duration: "5:24", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGCYhN9BUHjco7cmUWw9pPBGSkz_rBAQxi0w&s", spotifyId: "1YQWosTIljIvxAgHWTp7KP", youtubeId: "vmDDOFXSgAs", soundcloudUrl: "https://soundcloud.com/jazz-classics/take-five", popular: false },
  { id: 12, title: "Fly Me to the Moon", artist: "Frank Sinatra", genre: "jazz", year: 1964, duration: "2:28", image: "https://i.scdn.co/image/ab67616d0000b273eda558a2542990afb0bfcb32", spotifyId: "5b7OOEXyNNhLNTbKYCgq0w", youtubeId: "5hxibHJOE5E", soundcloudUrl: "https://soundcloud.com/frank-sinatra/fly-me-to-the-moon", popular: true },
  { id: 13, title: "Symphony No. 9", artist: "Ludwig van Beethoven", genre: "classical", year: 1824, duration: "65:00", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSehTwsAGJT7iSgPdyf3j-GO-iF8TJ5IcW9RQ&s", spotifyId: "2Yb8ULz8LYvLOcFFBdZhfF", youtubeId: "t3217H8JppI", soundcloudUrl: "https://soundcloud.com/classical-music/beethoven-symphony-9", popular: false },
  { id: 14, title: "Electric Feel", artist: "MGMT", genre: "indie", year: 2007, duration: "3:49", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaT-55kD33uegoa0NldZovOnzVQYdkBQMUww&s", spotifyId: "3FtYbEfTbdJbJspb3ReNCX", youtubeId: "MmZexg8sxyk", soundcloudUrl: "https://soundcloud.com/mgmt/electric-feel", popular: false },
  { id: 15, title: "Old Town Road", artist: "Lil Nas X", genre: "country", year: 2019, duration: "2:37", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl6GC56Do6KJdm_qV-EZl-Mf14x3hSyhBItQ&s", spotifyId: "2YpeDb67231RjR0MgVLzsG", youtubeId: "w2Ov5jzm3j8", soundcloudUrl: "https://soundcloud.com/lilnasx/old-town-road", popular: true },
];

const PLAYLISTS = [
  { id: 1, title: "Today's Top Hits", description: "The most played songs right now", type: "Popular", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO5lkiuHPEocpXzaUHWC2__UY8o1eIyOkwNw&s", songCount: 50, spotifyPlaylistId: "37i9dQZF1DXcBWIGoYBM5M" },
  { id: 2, title: "Chill Vibes", description: "Relax and unwind with these mellow tracks", type: "Mood", image: "https://i.scdn.co/image/ab67616d0000b27371d62ea7ea8a5be92d3c1f62", songCount: 35, spotifyPlaylistId: "37i9dQZF1DX4WYpdgoIcn6" },
  { id: 3, title: "Workout Motivation", description: "High-energy tracks to power your workout", type: "Fitness", image: "https://thumbs.dreamstime.com/b/dark-fitness-motivational-poster-text-beast-mode-gritty-background-sports-typography-design-beast-mode-dark-fitness-402062650.jpg", songCount: 40, spotifyPlaylistId: "37i9dQZF1DX76Wlfdnj7AP" },
  { id: 4, title: "Classic Rock Legends", description: "Timeless rock anthems from the greatest bands", type: "Genre", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSZNURzSr8bOL26paw1-gEPPJxIoxVEOcZZg&s", songCount: 60, spotifyPlaylistId: "37i9dQZF1DWXRqgorJj26U" },
  { id: 5, title: "Jazz Café", description: "Smooth jazz for a sophisticated atmosphere", type: "Mood", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ3Y39jp9Nju_UoSWzbJswWvbSP3CGCqFkcQ&s", songCount: 25, spotifyPlaylistId: "37i9dQZF1DX0SM0LYsmbMT" },
  { id: 6, title: "Electronic Beats", description: "The best in electronic and dance music", type: "Genre", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEeiou1bgZBlFC-v-wkJGIcl7gS-nMyk-tKQ&s", songCount: 45, spotifyPlaylistId: "37i9dQZF1DX4dyzvuaRJ0n" },
];

const ARTISTS = [
  { id: 1, name: "The Weeknd", genre: "Pop/R&B", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSQNFYdVGeiEa8s2DVb4KnJmxmNQ6vsR24PQ&s", monthlyListeners: "85M", topSong: "Blinding Lights" },
  { id: 2, name: "Drake", genre: "Hip Hop", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGdoK3x6-JWgNpBSynpgyYGazRoCT84Jh1aA&s", monthlyListeners: "75M", topSong: "God's Plan" },
  { id: 3, name: "Dua Lipa", genre: "Pop", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjjjrkWPE26Z87m_5CqoDP8gaapV22UM6MPA&s", monthlyListeners: "65M", topSong: "Levitating" },
  { id: 4, name: "Queen", genre: "Rock", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV42TusCuAzx2FQTVAYNnq9PK1V6yKlRb7g&s", monthlyListeners: "45M", topSong: "Bohemian Rhapsody" },
  { id: 5, name: "Kendrick Lamar", genre: "Hip Hop", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqiAAbIojZpiIeS19ET2TLFLO33LW589dbbA&s", monthlyListeners: "55M", topSong: "HUMBLE." },
  { id: 6, name: "Deadmau5", genre: "Electronic", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHE1atagmp9Vr6v0B2kGUFVJSe7bWGXQIuFg&s", monthlyListeners: "15M", topSong: "Strobe" },
];

const GENRES = [
  { key: "pop", label: "Pop", icon: "🎵", desc: "Chart-topping hits" },
  { key: "rock", label: "Rock", icon: "🎸", desc: "Classic & modern rock" },
  { key: "hip-hop", label: "Hip Hop", icon: "🎤", desc: "Beats & rhymes" },
  { key: "electronic", label: "Electronic", icon: "🎛️", desc: "Digital soundscapes" },
  { key: "jazz", label: "Jazz", icon: "🎺", desc: "Smooth & sophisticated" },
  { key: "classical", label: "Classical", icon: "🎻", desc: "Timeless compositions" },
];

// ─── STYLES ──────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #080810;
    --surface: #10101e;
    --surface2: #181828;
    --accent: #ff4d6d;
    --accent2: #4cc9f0;
    --accent3: #7b5ea7;
    --text: #f0f0ff;
    --muted: #8888aa;
    --border: rgba(255,255,255,0.07);
    --card-hover: rgba(76,201,240,0.07);
    --radius: 16px;
    --header-h: 72px;
  }

  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text); overflow-x: hidden; }
  img { display: block; width: 100%; height: 100%; object-fit: cover; }
  button { cursor: pointer; border: none; background: none; font-family: inherit; }

  /* ── HEADER ── */
  .sw-header {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    height: var(--header-h);
    background: rgba(8,8,16,0.85);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
  }
  .sw-header-inner {
    max-width: 1400px; margin: 0 auto;
    height: 100%; padding: 0 24px;
    display: flex; align-items: center; gap: 24px;
  }
  .sw-brand { display: flex; flex-direction: column; line-height: 1; flex-shrink: 0; }
  .sw-brand h1 {
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.5rem;
    background: linear-gradient(135deg, #ff4d6d, #4cc9f0);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .sw-brand span { font-size: 0.65rem; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 2px; }
  .sw-nav { display: flex; gap: 4px; margin-left: auto; }
  .sw-nav a {
    color: var(--muted); text-decoration: none; font-size: 0.875rem; font-weight: 500;
    padding: 6px 14px; border-radius: 8px; transition: all 0.2s;
  }
  .sw-nav a:hover, .sw-nav a.active { color: var(--text); background: var(--surface2); }
  .sw-nav a.active { color: var(--accent2); }
  .sw-header-actions { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
  .sw-search {
    display: flex; align-items: center; gap: 8px;
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 10px; padding: 0 12px; height: 38px;
    transition: border-color 0.2s;
  }
  .sw-search:focus-within { border-color: var(--accent2); }
  .sw-search input {
    background: none; border: none; outline: none;
    color: var(--text); font-size: 0.875rem; width: 160px;
  }
  .sw-search input::placeholder { color: var(--muted); }
  .sw-search button { color: var(--muted); padding: 0; font-size: 0.875rem; }
  .sw-fav-btn {
    position: relative; width: 38px; height: 38px;
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 10px; color: var(--accent); font-size: 0.9rem;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s;
  }
  .sw-fav-btn:hover { background: var(--surface); }
  .sw-fav-count {
    position: absolute; top: -5px; right: -5px;
    background: var(--accent); color: #fff;
    font-size: 0.65rem; font-weight: 700;
    width: 16px; height: 16px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
  }
  .sw-menu-btn {
    width: 38px; height: 38px;
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 10px; color: var(--text); font-size: 1rem;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  /* ── HERO ── */
  .sw-hero {
    min-height: 100vh; display: flex; align-items: center;
    padding: calc(var(--header-h) + 40px) 24px 60px;
    position: relative; overflow: hidden;
  }
  .sw-hero-bg {
    position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse 80% 60% at 70% 50%, rgba(76,201,240,0.12) 0%, transparent 70%),
                radial-gradient(ellipse 50% 40% at 20% 60%, rgba(255,77,109,0.1) 0%, transparent 60%);
  }
  .sw-hero-dots {
    position: absolute; inset: 0; pointer-events: none;
    background-image: radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 36px 36px;
  }
  .sw-hero-inner {
    max-width: 1400px; margin: 0 auto; width: 100%;
    display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
    position: relative; z-index: 1;
  }
  .sw-hero-label {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(76,201,240,0.1); border: 1px solid rgba(76,201,240,0.3);
    color: var(--accent2); font-size: 0.75rem; font-weight: 600;
    letter-spacing: 0.1em; text-transform: uppercase;
    padding: 6px 14px; border-radius: 999px; margin-bottom: 24px;
  }
  .sw-hero h2 {
    font-family: 'Syne', sans-serif; font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 800; line-height: 1.1; margin-bottom: 20px;
  }
  .sw-hero h2 .hl { color: var(--accent); }
  .sw-hero p { color: var(--muted); font-size: 1.1rem; line-height: 1.7; margin-bottom: 36px; max-width: 480px; }
  .sw-hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
  .btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, #ff4d6d, #c62a47);
    color: #fff; font-weight: 600; font-size: 0.9rem;
    padding: 12px 28px; border-radius: 12px;
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 4px 20px rgba(255,77,109,0.35);
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(255,77,109,0.5); }
  .btn-secondary {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--text); font-weight: 600; font-size: 0.9rem;
    padding: 12px 28px; border-radius: 12px;
    transition: border-color 0.2s, background 0.2s;
  }
  .btn-secondary:hover { border-color: var(--accent2); background: var(--card-hover); }

  /* ── HERO VISUAL WAVES ── */
  .sw-hero-visual {
    display: flex; align-items: center; justify-content: center;
    position: relative; height: 400px;
  }
  .sw-vinyl {
    width: 280px; height: 280px; border-radius: 50%;
    background: conic-gradient(from 0deg, #1a1a2e, #16213e, #0f3460, #1a1a2e, #16213e, #0f3460, #1a1a2e);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 0 60px rgba(76,201,240,0.25), 0 0 120px rgba(255,77,109,0.1);
    animation: spin 8s linear infinite; position: relative; z-index: 2;
  }
  .sw-vinyl-inner {
    width: 80px; height: 80px; border-radius: 50%;
    background: var(--bg); border: 3px solid var(--accent2);
    display: flex; align-items: center; justify-content: center;
    animation: spin-reverse 8s linear infinite;
  }
  .sw-vinyl-inner i { color: var(--accent2); font-size: 1.5rem; }
  .sw-rings {
    position: absolute; inset: -40px; border-radius: 50%;
    border: 1px solid rgba(76,201,240,0.15);
    animation: pulse-ring 3s ease-in-out infinite;
  }
  .sw-rings:nth-child(2) { inset: -80px; animation-delay: 0.5s; border-color: rgba(255,77,109,0.1); }
  .sw-rings:nth-child(3) { inset: -120px; animation-delay: 1s; border-color: rgba(123,94,167,0.1); }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes spin-reverse { to { transform: rotate(-360deg); } }
  @keyframes pulse-ring { 0%,100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 0.8; transform: scale(1.04); } }

  /* ── SECTION SHARED ── */
  .sw-section { padding: 80px 24px; }
  .sw-section-inner { max-width: 1400px; margin: 0 auto; }
  .sw-section-title {
    font-family: 'Syne', sans-serif; font-size: clamp(1.6rem, 3vw, 2.2rem);
    font-weight: 700; margin-bottom: 40px;
    display: flex; align-items: center; gap: 12px;
  }
  .sw-section-title::after {
    content: ''; flex: 1; height: 1px; background: var(--border);
  }

  /* ── FEATURED ── */
  .sw-featured-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
  }

  /* ── GENRES ── */
  .sw-genres-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 16px;
  }
  .sw-genre-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 28px 20px;
    text-align: center; cursor: pointer;
    transition: all 0.25s;
  }
  .sw-genre-card:hover {
    border-color: var(--accent2); background: var(--card-hover);
    transform: translateY(-4px);
  }
  .sw-genre-icon { font-size: 2.4rem; margin-bottom: 12px; }
  .sw-genre-card h3 { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700; margin-bottom: 4px; }
  .sw-genre-card p { font-size: 0.78rem; color: var(--muted); }

  /* ── CATALOG ── */
  .sw-catalog-controls {
    display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 28px;
  }
  .sw-catalog-controls select {
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--text); padding: 8px 14px; border-radius: 10px;
    font-size: 0.875rem; font-family: inherit; outline: none; cursor: pointer;
    transition: border-color 0.2s;
  }
  .sw-catalog-controls select:focus { border-color: var(--accent2); }
  .sw-view-btn {
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--muted); width: 38px; height: 38px; border-radius: 10px;
    font-size: 0.9rem; display: flex; align-items: center; justify-content: center;
    transition: all 0.2s; margin-left: auto;
  }
  .sw-view-btn:hover { color: var(--text); border-color: var(--accent2); }
  .sw-catalog-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
  }
  .sw-catalog-grid.list {
    grid-template-columns: 1fr;
  }
  .sw-catalog-grid.list .sw-music-card {
    display: flex; flex-direction: row; gap: 0;
  }
  .sw-catalog-grid.list .sw-music-card-img {
    width: 80px; height: 80px; flex-shrink: 0; border-radius: var(--radius) 0 0 var(--radius);
  }
  .sw-catalog-grid.list .sw-music-card-body {
    padding: 12px 16px; display: flex; align-items: center; gap: 16px; flex: 1;
  }
  .sw-catalog-grid.list .sw-music-card-genre { margin-bottom: 0; }
  .sw-catalog-grid.list .sw-music-card-title { font-size: 0.95rem; }

  /* ── MUSIC CARD ── */
  .sw-music-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); overflow: hidden;
    transition: all 0.25s; cursor: pointer;
  }
  .sw-music-card:hover { border-color: var(--accent2); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.4); }
  .sw-music-card-img {
    position: relative; aspect-ratio: 1;
    background: var(--surface2); overflow: hidden;
  }
  .sw-music-card-img img { transition: transform 0.4s; }
  .sw-music-card:hover .sw-music-card-img img { transform: scale(1.05); }
  .sw-play-overlay {
    position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
    background: rgba(0,0,0,0.5); opacity: 0; transition: opacity 0.2s;
  }
  .sw-music-card:hover .sw-play-overlay { opacity: 1; }
  .sw-play-btn {
    width: 52px; height: 52px; border-radius: 50%;
    background: var(--accent); color: #fff; font-size: 1.1rem;
    display: flex; align-items: center; justify-content: center;
    transition: transform 0.2s, background 0.2s;
  }
  .sw-play-btn:hover { transform: scale(1.1); background: #ff2244; }
  .sw-music-card-body { padding: 14px; }
  .sw-music-card-genre {
    font-size: 0.7rem; font-weight: 600; color: var(--accent2);
    text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 4px;
  }
  .sw-music-card-title {
    font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.95rem;
    margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .sw-music-card-artist { font-size: 0.82rem; color: var(--muted); margin-bottom: 10px; }
  .sw-music-card-footer { display: flex; align-items: center; justify-content: space-between; }
  .sw-music-card-meta { font-size: 0.75rem; color: var(--muted); }
  .sw-heart-btn {
    color: var(--muted); font-size: 0.9rem; padding: 4px;
    transition: color 0.2s, transform 0.2s;
  }
  .sw-heart-btn:hover, .sw-heart-btn.active { color: var(--accent); }
  .sw-heart-btn.active { transform: scale(1.2); }

  /* ── PLAYLISTS ── */
  .sw-playlists-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 20px;
  }
  .sw-playlist-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); overflow: hidden;
    transition: all 0.25s; cursor: pointer;
  }
  .sw-playlist-card:hover { border-color: var(--accent3); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.4); }
  .sw-playlist-card-img {
    position: relative; aspect-ratio: 1; background: var(--surface2); overflow: hidden;
  }
  .sw-playlist-card-img img { transition: transform 0.4s; }
  .sw-playlist-card:hover .sw-playlist-card-img img { transform: scale(1.05); }
  .sw-playlist-card:hover .sw-play-overlay { opacity: 1; }
  .sw-playlist-card-body { padding: 14px; }
  .sw-playlist-type {
    font-size: 0.7rem; font-weight: 600; color: var(--accent3);
    text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 4px;
  }
  .sw-playlist-title {
    font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1rem; margin-bottom: 4px;
  }
  .sw-playlist-desc { font-size: 0.8rem; color: var(--muted); margin-bottom: 10px; line-height: 1.5; }
  .sw-playlist-count { font-size: 0.75rem; color: var(--muted); }

  /* ── ARTISTS ── */
  .sw-artists-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
  }
  .sw-artist-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); overflow: hidden; text-align: center;
    transition: all 0.25s; cursor: pointer;
  }
  .sw-artist-card:hover { border-color: var(--accent); transform: translateY(-4px); }
  .sw-artist-img {
    width: 100px; height: 100px; border-radius: 50%; overflow: hidden;
    margin: 24px auto 16px; border: 3px solid var(--border);
    transition: border-color 0.2s;
  }
  .sw-artist-card:hover .sw-artist-img { border-color: var(--accent); }
  .sw-artist-name {
    font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1rem; margin-bottom: 4px;
  }
  .sw-artist-genre { font-size: 0.78rem; color: var(--accent2); margin-bottom: 12px; }
  .sw-artist-stats { font-size: 0.75rem; color: var(--muted); padding: 0 16px 20px; line-height: 1.8; }

  /* ── MODAL ── */
  .sw-modal-overlay {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(0,0,0,0.7); backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center; padding: 24px;
    animation: fade-in 0.2s ease;
  }
  @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
  .sw-modal {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 20px; width: 100%; max-width: 540px;
    max-height: 90vh; overflow-y: auto;
    animation: slide-up 0.25s ease;
  }
  @keyframes slide-up { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .sw-modal-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 24px; border-bottom: 1px solid var(--border);
    position: sticky; top: 0; background: var(--surface); z-index: 1;
  }
  .sw-modal-header h3 { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.1rem; }
  .sw-modal-close {
    width: 32px; height: 32px; border-radius: 8px;
    background: var(--surface2); color: var(--muted); font-size: 0.85rem;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
  }
  .sw-modal-close:hover { background: var(--accent); color: #fff; }
  .sw-modal-body { padding: 24px; }

  /* ── PLAYER ── */
  .sw-player-info { text-align: center; margin-bottom: 24px; }
  .sw-player-info img {
    width: 100px; height: 100px; border-radius: 12px; object-fit: cover;
    margin: 0 auto 16px;
  }
  .sw-player-info h3 { font-family: 'Syne', sans-serif; font-weight: 700; color: var(--accent2); margin-bottom: 6px; }
  .sw-player-info p { color: var(--muted); font-size: 0.875rem; }
  .sw-platform-tabs { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 20px; }
  .sw-platform-tab {
    display: flex; align-items: center; gap: 6px;
    padding: 8px 16px; border-radius: 999px; font-size: 0.8rem; font-weight: 600;
    border: 1px solid var(--border); color: var(--muted); transition: all 0.2s;
  }
  .sw-platform-tab:hover, .sw-platform-tab.active {
    background: var(--accent2); border-color: var(--accent2); color: var(--bg);
  }
  .sw-iframe-wrap { border-radius: 12px; overflow: hidden; }
  .sw-iframe-wrap iframe { display: block; }
  .sw-player-actions {
    display: flex; gap: 12px; justify-content: center; margin-top: 20px;
  }
  .sw-action-btn {
    display: flex; align-items: center; gap: 6px;
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--muted); padding: 8px 16px; border-radius: 10px; font-size: 0.8rem;
    transition: all 0.2s;
  }
  .sw-action-btn:hover { border-color: var(--accent2); color: var(--text); }

  /* ── FAV MODAL ── */
  .sw-fav-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 0; border-bottom: 1px solid var(--border);
  }
  .sw-fav-item:last-child { border-bottom: none; }
  .sw-fav-img { width: 48px; height: 48px; border-radius: 8px; flex-shrink: 0; overflow: hidden; }
  .sw-fav-info { flex: 1; }
  .sw-fav-title { font-weight: 600; font-size: 0.9rem; }
  .sw-fav-sub { font-size: 0.78rem; color: var(--muted); margin-top: 2px; }
  .sw-fav-btns { display: flex; gap: 8px; }
  .sw-fav-play-btn {
    width: 34px; height: 34px; border-radius: 8px;
    background: var(--accent); color: #fff; font-size: 0.75rem;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .sw-empty-state { text-align: center; padding: 48px 0; color: var(--muted); }
  .sw-empty-state i { font-size: 3rem; margin-bottom: 12px; display: block; opacity: 0.3; }

  /* ── FOOTER ── */
  .sw-footer { background: var(--surface); border-top: 1px solid var(--border); padding: 60px 24px 32px; }
  .sw-footer-inner { max-width: 1400px; margin: 0 auto; }
  .sw-footer-grid {
    display: grid; grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 40px; margin-bottom: 48px;
  }
  .sw-footer-brand h3 {
    font-family: 'Syne', sans-serif; font-size: 1.3rem; font-weight: 800; margin-bottom: 12px;
    background: linear-gradient(135deg, #ff4d6d, #4cc9f0);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .sw-footer-brand p { color: var(--muted); font-size: 0.875rem; line-height: 1.7; margin-bottom: 20px; }
  .sw-social-links { display: flex; gap: 12px; }
  .sw-social-links a {
    width: 38px; height: 38px; border-radius: 10px;
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--muted); font-size: 1rem;
    display: flex; align-items: center; justify-content: center;
    text-decoration: none; transition: all 0.2s;
  }
  .sw-social-links a:hover { border-color: var(--accent2); color: var(--accent2); }
  .sw-footer-col h4 { font-family: 'Syne', sans-serif; font-weight: 700; margin-bottom: 16px; font-size: 0.9rem; }
  .sw-footer-col ul { list-style: none; }
  .sw-footer-col ul li { margin-bottom: 10px; }
  .sw-footer-col ul li a, .sw-footer-col ul li {
    color: var(--muted); text-decoration: none; font-size: 0.875rem; transition: color 0.2s;
  }
  .sw-footer-col ul li a:hover { color: var(--text); }
  .sw-footer-col p { color: var(--muted); font-size: 0.875rem; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
  .sw-footer-bottom {
    border-top: 1px solid var(--border); padding-top: 24px;
    text-align: center; color: var(--muted); font-size: 0.8rem;
  }

  /* ── TOAST ── */
  .sw-toast {
    position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(80px);
    z-index: 300; background: var(--surface2); border: 1px solid var(--border);
    border-radius: 12px; padding: 12px 20px;
    display: flex; align-items: center; gap: 10px;
    color: var(--text); font-size: 0.875rem;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    transition: transform 0.3s ease;
    white-space: nowrap;
  }
  .sw-toast.show { transform: translateX(-50%) translateY(0); }
  .sw-toast i { color: var(--accent2); }

  /* ── MOBILE NAV DRAWER ── */
  .sw-mobile-nav {
    position: fixed; top: var(--header-h); left: 0; right: 0; z-index: 99;
    background: var(--surface); border-bottom: 1px solid var(--border);
    padding: 16px 24px;
    display: flex; flex-direction: column; gap: 4px;
    transform: translateY(-110%); transition: transform 0.3s ease;
  }
  .sw-mobile-nav.open { transform: translateY(0); }
  .sw-mobile-nav a {
    color: var(--muted); text-decoration: none; font-size: 1rem; font-weight: 500;
    padding: 10px 14px; border-radius: 10px; transition: all 0.2s;
  }
  .sw-mobile-nav a:hover, .sw-mobile-nav a.active { color: var(--text); background: var(--surface2); }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .sw-footer-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 768px) {
    .sw-nav { display: none; }
    .sw-search input { width: 120px; }
    .sw-menu-btn { display: flex; }
    .sw-hero-inner { grid-template-columns: 1fr; gap: 40px; }
    .sw-hero-visual { height: 260px; }
    .sw-vinyl { width: 200px; height: 200px; }
    .sw-footer-grid { grid-template-columns: 1fr; gap: 32px; }
    .sw-section { padding: 60px 20px; }
  }
  @media (max-width: 480px) {
    .sw-header-inner { padding: 0 16px; gap: 12px; }
    .sw-search { display: none; }
    .sw-section-title { font-size: 1.4rem; }
    .sw-hero { padding-left: 20px; padding-right: 20px; }
    .sw-hero h2 { font-size: 2.2rem; }
    .sw-modal { border-radius: 16px; }
    .sw-platform-tabs { gap: 6px; }
    .sw-platform-tab { padding: 7px 12px; font-size: 0.75rem; }
  }
`;

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function MusicCard({ song, isFav, onPlay, onFavToggle, listView }) {
  return (
    <div className={`sw-music-card${listView ? " list-item" : ""}`} onClick={() => onPlay(song)}>
      <div className="sw-music-card-img">
        <img src={song.image} alt={song.title} onError={e => { e.target.src = "https://via.placeholder.com/200x200/181828/4cc9f0?text=♪"; }} />
        <div className="sw-play-overlay">
          <button className="sw-play-btn" onClick={e => { e.stopPropagation(); onPlay(song); }}>
            <i className="fas fa-play" />
          </button>
        </div>
      </div>
      <div className="sw-music-card-body">
        <div className="sw-music-card-genre">{song.genre}</div>
        <div className="sw-music-card-title">{song.title}</div>
        <div className="sw-music-card-artist">{song.artist}</div>
        <div className="sw-music-card-footer">
          <div className="sw-music-card-meta">{song.year} · {song.duration}</div>
          <button className={`sw-heart-btn${isFav ? " active" : ""}`} onClick={e => { e.stopPropagation(); onFavToggle(song); }}>
            <i className="fas fa-heart" />
          </button>
        </div>
      </div>
    </div>
  );
}

function PlayerModal({ song, playlist, onClose, favorites, onFavToggle }) {
  const [platform, setPlatform] = useState("spotify");
  const item = song || playlist;
  if (!item) return null;

  const isFav = song ? favorites.some(f => f.id === song.id) : false;

  const getIframeSrc = () => {
    if (playlist) return `https://open.spotify.com/embed/playlist/${playlist.spotifyPlaylistId}?utm_source=generator&theme=0`;
    if (platform === "spotify") return `https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator&theme=0`;
    if (platform === "youtube") return `https://www.youtube.com/embed/${song.youtubeId}`;
    if (platform === "soundcloud") return `https://w.soundcloud.com/player/?url=${encodeURIComponent(song.soundcloudUrl)}&color=%234cc9f0&auto_play=false&visual=true`;
    return "";
  };

  return (
    <div className="sw-modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sw-modal">
        <div className="sw-modal-header">
          <h3>{song ? `${song.title} — ${song.artist}` : playlist.title}</h3>
          <button className="sw-modal-close" onClick={onClose}><i className="fas fa-times" /></button>
        </div>
        <div className="sw-modal-body">
          <div className="sw-player-info">
            <img src={item.image} alt={item.title || item.name} onError={e => { e.target.src = "https://via.placeholder.com/100x100/181828/4cc9f0?text=♪"; }} />
            <h3>{song ? song.title : playlist.title}</h3>
            <p>{song ? `${song.artist} · ${song.year} · ${song.duration}` : `${playlist.description} · ${playlist.songCount} songs`}</p>
          </div>
          {song && (
            <div className="sw-platform-tabs">
              {[["spotify", "fab fa-spotify", "Spotify"], ["youtube", "fab fa-youtube", "YouTube"], ["soundcloud", "fab fa-soundcloud", "SoundCloud"]].map(([p, icon, label]) => (
                <button key={p} className={`sw-platform-tab${platform === p ? " active" : ""}`} onClick={() => setPlatform(p)}>
                  <i className={icon} /> {label}
                </button>
              ))}
            </div>
          )}
          <div className="sw-iframe-wrap">
            <iframe key={`${platform}-${item.id}`} src={getIframeSrc()} width="100%" height="352" frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="player" />
          </div>
          {song && (
            <div className="sw-player-actions">
              <button className={`sw-action-btn${isFav ? " active" : ""}`} style={isFav ? { borderColor: "var(--accent)", color: "var(--accent)" } : {}}
                onClick={() => onFavToggle(song)}>
                <i className="fas fa-heart" /> {isFav ? "Saved" : "Save"}
              </button>
              <a href={`https://open.spotify.com/track/${song.spotifyId}`} target="_blank" rel="noreferrer" className="sw-action-btn" onClick={e => e.stopPropagation()}>
                <i className="fab fa-spotify" /> Open in Spotify
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FavoritesModal({ favorites, onClose, onPlay, onFavToggle }) {
  return (
    <div className="sw-modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sw-modal">
        <div className="sw-modal-header">
          <h3><i className="fas fa-heart" style={{ color: "var(--accent)", marginRight: 8 }} />Your Favorites</h3>
          <button className="sw-modal-close" onClick={onClose}><i className="fas fa-times" /></button>
        </div>
        <div className="sw-modal-body">
          {favorites.length === 0 ? (
            <div className="sw-empty-state">
              <i className="fas fa-heart" />
              <p>No favorites yet</p>
              <p style={{ fontSize: "0.8rem", marginTop: 6 }}>Start adding songs!</p>
            </div>
          ) : favorites.map(song => (
            <div className="sw-fav-item" key={song.id}>
              <div className="sw-fav-img"><img src={song.image} alt={song.title} /></div>
              <div className="sw-fav-info">
                <div className="sw-fav-title">{song.title}</div>
                <div className="sw-fav-sub">{song.artist} · {song.year}</div>
              </div>
              <div className="sw-fav-btns">
                <button className="sw-heart-btn active" onClick={() => onFavToggle(song)}><i className="fas fa-heart" /></button>
                <button className="sw-fav-play-btn" onClick={() => { onPlay(song); onClose(); }}><i className="fas fa-play" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Toast({ message, visible }) {
  return (
    <div className={`sw-toast${visible ? " show" : ""}`}>
      <i className="fas fa-music" />
      <span>{message}</span>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function SoundWave() {
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const isMobile = windowWidth <= 768;

  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sw-favs")) || []; } catch { return []; }
  });
  const [activePlayer, setActivePlayer] = useState(null); // {type: 'song'|'playlist', data}
  const [showFavs, setShowFavs] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [genreFilter, setGenreFilter] = useState("all");
  const [sortFilter, setSortFilter] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [listView, setListView] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const [activeSection, setActiveSection] = useState("home");
  const toastTimer = useRef(null);

  // Sections refs for scroll spy
  const sectionIds = ["home", "featured", "genres", "catalog", "playlists", "artists"];

  useEffect(() => {
    try { localStorage.setItem("sw-favs", JSON.stringify(favorites)); } catch {}
  }, [favorites]);

  const showToast = useCallback((msg) => {
    setToast({ visible: true, message: msg });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 3000);
  }, []);

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const headerH = 72;
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(`sw-${id}`);
        if (el && window.scrollY >= el.offsetTop - headerH - 60) {
          setActiveSection(id); break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(`sw-${id}`);
    if (el) { const h = 72; window.scrollTo({ top: el.offsetTop - h - 16, behavior: "smooth" }); }
    setMobileMenuOpen(false);
  };

  const toggleFav = useCallback((song) => {
    setFavorites(prev => {
      const exists = prev.find(f => f.id === song.id);
      if (exists) { showToast(`Removed "${song.title}" from favorites`); return prev.filter(f => f.id !== song.id); }
      showToast(`Added "${song.title}" to favorites`);
      return [...prev, song];
    });
  }, [showToast]);

  const playSong = useCallback((song) => setActivePlayer({ type: "song", data: song }), []);
  const playPlaylist = useCallback((pl) => { setActivePlayer({ type: "playlist", data: pl }); showToast(`Playing: ${pl.title}`); }, [showToast]);

  // Filter + sort catalog
  const filteredCatalog = (() => {
    let items = [...MUSIC_CATALOG];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q) || s.genre.toLowerCase().includes(q));
    }
    if (genreFilter !== "all") items = items.filter(s => s.genre === genreFilter);
    if (sortFilter === "title") items.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortFilter === "artist") items.sort((a, b) => a.artist.localeCompare(b.artist));
    else if (sortFilter === "year") items.sort((a, b) => b.year - a.year);
    else if (sortFilter === "popularity") items.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    return items;
  })();

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    scrollTo("catalog");
    showToast(filteredCatalog.length ? `Found ${filteredCatalog.length} songs` : "No songs found");
  };

  const featuredSongs = MUSIC_CATALOG.filter(s => s.popular).slice(0, 6);
  const isFav = (id) => favorites.some(f => f.id === id);

  return (
    <>
      <style>{styles}</style>

      {/* HEADER */}
      <header className="sw-header">
        <div className="sw-header-inner">
          <div className="sw-brand">
            <h1><i className="fas fa-music" style={{ marginRight: 8 }} />SoundWave</h1>
            <span>Your Music Universe</span>
          </div>
          {!isMobile && (
            <nav className="sw-nav">
              {sectionIds.map(id => (
                <a key={id} href={`#sw-${id}`} className={activeSection === id ? "active" : ""}
                  onClick={e => { e.preventDefault(); scrollTo(id); }}>
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              ))}
            </nav>
          )}
          <div className="sw-header-actions">
            <div className="sw-search">
              <input placeholder="Search songs, artists…" value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSearch()} />
              <button onClick={handleSearch}><i className="fas fa-search" /></button>
            </div>
            <button className="sw-fav-btn" onClick={() => setShowFavs(true)}>
              <i className="fas fa-heart" />
              {favorites.length > 0 && <span className="sw-fav-count">{favorites.length}</span>}
            </button>
            {isMobile && (
              <button className="sw-menu-btn" onClick={() => setMobileMenuOpen(o => !o)}>
                <i className={`fas fa-${mobileMenuOpen ? "times" : "bars"}`} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <nav className={`sw-mobile-nav${mobileMenuOpen ? " open" : ""}`}>
        {sectionIds.map(id => (
          <a key={id} href={`#sw-${id}`} className={activeSection === id ? "active" : ""}
            onClick={e => { e.preventDefault(); scrollTo(id); }}>
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>

      {/* HERO */}
      <section className="sw-hero" id="sw-home">
        <div className="sw-hero-bg" />
        <div className="sw-hero-dots" />
        <div className="sw-hero-inner">
          <div>
            <div className="sw-hero-label"><i className="fas fa-bolt" />New Music Every Week</div>
            <h2>Discover<br /><span className="hl">Amazing</span><br />Music</h2>
            <p>Stream millions of songs from your favorite artists and discover new ones across every genre imaginable.</p>
            <div className="sw-hero-btns">
              <button className="btn-primary" onClick={() => scrollTo("catalog")}><i className="fas fa-play" />Start Listening</button>
              <button className="btn-secondary" onClick={() => scrollTo("playlists")}><i className="fas fa-list" />Browse Playlists</button>
            </div>
          </div>
          <div className="sw-hero-visual">
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div className="sw-rings" />
              <div className="sw-rings" />
              <div className="sw-rings" />
              <div className="sw-vinyl">
                <div className="sw-vinyl-inner">
                  <i className="fas fa-music" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="sw-section" id="sw-featured" style={{ background: "var(--surface)" }}>
        <div className="sw-section-inner">
          <h2 className="sw-section-title"><i className="fas fa-fire" style={{ color: "var(--accent)", marginRight: 8 }} />Featured This Week</h2>
          <div className="sw-featured-grid">
            {featuredSongs.map(s => (
              <MusicCard key={s.id} song={s} isFav={isFav(s.id)} onPlay={playSong} onFavToggle={toggleFav} />
            ))}
          </div>
        </div>
      </section>

      {/* GENRES */}
      <section className="sw-section" id="sw-genres">
        <div className="sw-section-inner">
          <h2 className="sw-section-title">Browse by Genre</h2>
          <div className="sw-genres-grid">
            {GENRES.map(g => (
              <div key={g.key} className="sw-genre-card" onClick={() => { setGenreFilter(g.key); scrollTo("catalog"); }}>
                <div className="sw-genre-icon">{g.icon}</div>
                <h3>{g.label}</h3>
                <p>{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATALOG */}
      <section className="sw-section" id="sw-catalog" style={{ background: "var(--surface)" }}>
        <div className="sw-section-inner">
          <h2 className="sw-section-title">Music Catalog</h2>
          <div className="sw-catalog-controls">
            <select value={genreFilter} onChange={e => setGenreFilter(e.target.value)}>
              <option value="all">All Genres</option>
              {["pop","rock","hip-hop","electronic","jazz","classical","indie","country"].map(g => (
                <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>
              ))}
            </select>
            <select value={sortFilter} onChange={e => setSortFilter(e.target.value)}>
              <option value="default">Sort by</option>
              <option value="title">Title A–Z</option>
              <option value="artist">Artist A–Z</option>
              <option value="year">Year</option>
              <option value="popularity">Popularity</option>
            </select>
            <button className="sw-view-btn" onClick={() => setListView(v => !v)}>
              <i className={`fas fa-${listView ? "th-large" : "list"}`} />
            </button>
          </div>
          <div className={`sw-catalog-grid${listView ? " list" : ""}`}>
            {filteredCatalog.length === 0 ? (
              <div className="sw-empty-state" style={{ gridColumn: "1/-1" }}>
                <i className="fas fa-search" />
                <p>No songs found</p>
              </div>
            ) : filteredCatalog.map(s => (
              <MusicCard key={s.id} song={s} isFav={isFav(s.id)} onPlay={playSong} onFavToggle={toggleFav} listView={listView} />
            ))}
          </div>
        </div>
      </section>

      {/* PLAYLISTS */}
      <section className="sw-section" id="sw-playlists">
        <div className="sw-section-inner">
          <h2 className="sw-section-title">Curated Playlists</h2>
          <div className="sw-playlists-grid">
            {PLAYLISTS.map(pl => (
              <div key={pl.id} className="sw-playlist-card" onClick={() => playPlaylist(pl)}>
                <div className="sw-playlist-card-img">
                  <img src={pl.image} alt={pl.title} onError={e => { e.target.src = "https://via.placeholder.com/220x220/181828/7b5ea7?text=♫"; }} />
                  <div className="sw-play-overlay">
                    <button className="sw-play-btn" onClick={e => { e.stopPropagation(); playPlaylist(pl); }}><i className="fas fa-play" /></button>
                  </div>
                </div>
                <div className="sw-playlist-card-body">
                  <div className="sw-playlist-type">{pl.type}</div>
                  <div className="sw-playlist-title">{pl.title}</div>
                  <div className="sw-playlist-desc">{pl.description}</div>
                  <div className="sw-playlist-count"><i className="fas fa-music" style={{ marginRight: 4 }} />{pl.songCount} songs</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARTISTS */}
      <section className="sw-section" id="sw-artists" style={{ background: "var(--surface)" }}>
        <div className="sw-section-inner">
          <h2 className="sw-section-title">Featured Artists</h2>
          <div className="sw-artists-grid">
            {ARTISTS.map(a => (
              <div key={a.id} className="sw-artist-card">
                <div className="sw-artist-img"><img src={a.image} alt={a.name} onError={e => { e.target.src = "https://via.placeholder.com/100x100/181828/ff4d6d?text=♪"; }} /></div>
                <div className="sw-artist-name">{a.name}</div>
                <div className="sw-artist-genre">{a.genre}</div>
                <div className="sw-artist-stats">
                  <div><i className="fas fa-users" style={{ marginRight: 4 }} />{a.monthlyListeners} monthly listeners</div>
                  <div><i className="fas fa-star" style={{ marginRight: 4 }} />Top: {a.topSong}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="sw-footer">
        <div className="sw-footer-inner">
          <div className="sw-footer-grid">
            <div className="sw-footer-brand">
              <h3><i className="fas fa-music" style={{ marginRight: 8 }} />SoundWave</h3>
              <p>Your ultimate destination for discovering and streaming amazing music from around the world.</p>
              <div className="sw-social-links">
                <a href="https://open.spotify.com" target="_blank" rel="noreferrer"><i className="fab fa-spotify" /></a>
                <a href="https://music.apple.com" target="_blank" rel="noreferrer"><i className="fab fa-apple" /></a>
                <a href="https://www.youtube.com/music" target="_blank" rel="noreferrer"><i className="fab fa-youtube" /></a>
                <a href="https://soundcloud.com" target="_blank" rel="noreferrer"><i className="fab fa-soundcloud" /></a>
              </div>
            </div>
            <div className="sw-footer-col">
              <h4>Quick Links</h4>
              <ul>
                {sectionIds.map(id => (
                  <li key={id}><a href={`#sw-${id}`} onClick={e => { e.preventDefault(); scrollTo(id); }}>{id.charAt(0).toUpperCase() + id.slice(1)}</a></li>
                ))}
              </ul>
            </div>
            <div className="sw-footer-col">
              <h4>Genres</h4>
              <ul>
                {["Pop Music","Rock & Alternative","Hip Hop & Rap","Electronic & Dance","Jazz","Classical"].map(g => <li key={g}>{g}</li>)}
              </ul>
            </div>
            <div className="sw-footer-col">
              <h4>Connect</h4>
              <p><i className="fas fa-envelope" />info@soundwave.com</p>
              <p><i className="fas fa-phone" />+1 (555) 123-4567</p>
              <p><i className="fas fa-map-marker-alt" />Music City, USA</p>
            </div>
          </div>
          <div className="sw-footer-bottom">© 2026 SoundWave. All rights reserved. Music streaming for everyone.</div>
        </div>
      </footer>

      {/* MODALS */}
      {activePlayer && activePlayer.type === "song" && (
        <PlayerModal song={activePlayer.data} onClose={() => setActivePlayer(null)}
          favorites={favorites} onFavToggle={toggleFav} />
      )}
      {activePlayer && activePlayer.type === "playlist" && (
        <PlayerModal playlist={activePlayer.data} onClose={() => setActivePlayer(null)}
          favorites={favorites} onFavToggle={toggleFav} />
      )}
      {showFavs && (
        <FavoritesModal favorites={favorites} onClose={() => setShowFavs(false)}
          onPlay={playSong} onFavToggle={toggleFav} />
      )}

      {/* TOAST */}
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}