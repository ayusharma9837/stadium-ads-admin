import React, { useState, useEffect } from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
import AdsList from './pages/AdsList';
import CreateAd from './pages/CreateAd';
import EditAd from './pages/EditAd';

const navItems = [
  { to: '/', label: 'Dashboard', icon: '◈' },
  { to: '/ads', label: 'All Ads', icon: '▤' },
  { to: '/ads/new', label: 'New Ad', icon: '+' },
];

function getPageTitle(pathname) {
  if (pathname === '/') return 'Dashboard';
  if (pathname === '/ads') return 'All Advertisements';
  if (pathname === '/ads/new') return 'Create New Ad';
  if (pathname.includes('/edit')) return 'Edit Advertisement';
  return '';
}

export default function App() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen flex">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0c1a0c',
            color: '#d4f5d4',
            border: '1px solid rgba(29, 173, 29, 0.3)',
            fontFamily: 'Outfit',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#1dad1d', secondary: '#0c1a0c' } },
          error: { iconTheme: { primary: '#e02020', secondary: '#0c1a0c' } },
        }}
      />

      {/* ── Mobile overlay ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`
          fixed h-full z-40 flex flex-col w-72
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:z-10
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        style={{
          background: 'linear-gradient(180deg, #061006 0%, #040c04 100%)',
          borderRight: '1px solid rgba(29, 173, 29, 0.12)',
        }}
      >
        {/* Close button — mobile only */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg"
          style={{ background: 'rgba(29,173,29,0.08)', color: 'var(--actua-green)', border: 'none', cursor: 'pointer', fontSize: '18px' }}
        >
          ✕
        </button>

        {/* Logo area */}
        <div className="p-5 pb-4" style={{ borderBottom: '1px solid rgba(29, 173, 29, 0.12)' }}>
          <img
            src="/as-mainmenu-logo.png"
            alt="Actua Soccer"
            className="w-40 lg:w-48 mx-auto drop-shadow-lg"
            style={{ filter: 'drop-shadow(0 2px 12px rgba(29, 173, 29, 0.25))' }}
          />
          <div className="mt-3 text-center">
            <span
              className="heading-actua text-xs tracking-widest px-3 py-1 rounded inline-block"
              style={{
                background: 'linear-gradient(135deg, var(--actua-yellow) 0%, var(--actua-yellow-dim) 100%)',
                color: '#111',
                fontSize: '10px',
              }}
            >
              Ad Manager
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 mt-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all duration-200 ${
                  isActive ? 'font-semibold' : 'hover:bg-[rgba(29,173,29,0.06)]'
                }`
              }
              style={({ isActive }) =>
                isActive
                  ? {
                      background: 'linear-gradient(90deg, rgba(29,173,29,0.12) 0%, transparent 100%)',
                      color: '#3ce03c',
                      borderLeft: '3px solid var(--actua-yellow)',
                      paddingLeft: '13px',
                    }
                  : { color: '#5a8a5a' }
              }
            >
              <span className="text-base w-5 text-center opacity-70">{item.icon}</span>
              <span style={{ fontFamily: 'Barlow Condensed', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '13px', fontWeight: 600 }}>
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Footer info — hidden on very small sidebar views */}
        <div className="p-4 mx-3 mb-3 rounded-lg hidden sm:block" style={{ background: 'rgba(29,173,29,0.04)', border: '1px solid rgba(29,173,29,0.08)' }}>
          <div className="text-[10px] uppercase tracking-widest font-semibold mb-1" style={{ color: 'var(--actua-text-muted)', fontFamily: 'Barlow Condensed' }}>
            Unity Endpoint
          </div>
          <code className="text-[11px] break-all" style={{ color: 'var(--actua-green)', fontFamily: 'JetBrains Mono' }}>
            GET /api/ads/active
          </code>
        </div>
      </aside>

      {/* ── Main content area ── */}
      <main className="flex-1 lg:ml-72 relative min-h-screen w-full">
        {/* Background image — hidden on mobile for performance */}
        <div
          className="fixed top-0 right-0 bottom-0 pointer-events-none scanlines hidden md:block"
          style={{
            width: '50vw',
            backgroundImage: 'url(/actua-sports-background.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.06,
            maskImage: 'linear-gradient(to left, rgba(0,0,0,0.5) 0%, transparent 80%)',
            WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.5) 0%, transparent 80%)',
          }}
        />

        {/* Top bar */}
        <div
          className="sticky top-0 z-20 backdrop-blur-md"
          style={{
            background: 'rgba(7, 18, 7, 0.85)',
            borderBottom: '1px solid rgba(29, 173, 29, 0.1)',
          }}
        >
          <div className="h-[2px]" style={{ background: 'linear-gradient(90deg, var(--actua-green), var(--actua-yellow), var(--actua-red), var(--actua-yellow), var(--actua-green))' }} />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Hamburger — mobile only */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden flex flex-col gap-1 p-1.5"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                aria-label="Open menu"
              >
                <span className="block w-5 h-[2px] rounded" style={{ background: 'var(--actua-green)' }} />
                <span className="block w-5 h-[2px] rounded" style={{ background: 'var(--actua-green)' }} />
                <span className="block w-3.5 h-[2px] rounded" style={{ background: 'var(--actua-yellow)' }} />
              </button>

              {/* Mobile logo — small, inline */}
              <img
                src="/as-mainmenu-logo.png"
                alt="Actua Soccer"
                className="h-6 lg:hidden"
              />

              <span className="heading-actua text-base sm:text-lg hidden sm:inline" style={{ color: 'var(--actua-text-dim)' }}>
                {getPageTitle(location.pathname)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--actua-green)' }} />
              <span className="text-[10px] sm:text-xs hidden sm:inline" style={{ color: 'var(--actua-text-muted)', fontFamily: 'JetBrains Mono' }}>
                System Online
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/ads" element={<AdsList />} />
            <Route path="/ads/new" element={<CreateAd />} />
            <Route path="/ads/:id/edit" element={<EditAd />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
