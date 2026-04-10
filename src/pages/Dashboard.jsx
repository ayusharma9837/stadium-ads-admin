import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../utils/api';

function StatCard({ label, value, sub, accentColor }) {
  return (
    <div className="card-actua p-4 sm:p-5 relative overflow-hidden animate-fade-in">
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: accentColor || 'var(--actua-green)' }}
      />
      <p
        className="text-[10px] uppercase tracking-widest font-semibold mb-1 sm:mb-2"
        style={{ color: 'var(--actua-text-muted)', fontFamily: 'Barlow Condensed' }}
      >
        {label}
      </p>
      <p
        className="heading-actua text-2xl sm:text-3xl"
        style={{ color: accentColor || 'var(--actua-text)' }}
      >
        {value}
      </p>
      {sub && (
        <p className="text-[11px] mt-1" style={{ color: 'var(--actua-text-muted)' }}>
          {sub}
        </p>
      )}
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getStats()
      .then(setStats)
      .catch(() => setStats({ totalAds: 0, activeAds: 0, totalImpressions: 0, expiringSoon: 0 }))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div
          className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: 'var(--actua-green)', borderTopColor: 'transparent' }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="heading-actua text-2xl sm:text-3xl" style={{ color: 'var(--actua-text)' }}>
            Dashboard
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--actua-text-dim)' }}>
            Stadium advertisement overview
          </p>
        </div>
        <Link to="/ads/new" className="btn-actua px-5 py-2.5 sm:px-6 sm:py-3 text-sm no-underline text-center">
          + New Ad
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard label="Total Ads" value={stats.totalAds} />
        <StatCard label="Currently Active" value={stats.activeAds} accentColor="var(--actua-green-bright)" />
        <StatCard label="Total Impressions" value={stats.totalImpressions?.toLocaleString()} accentColor="var(--actua-yellow)" />
        <StatCard
          label="Expiring Soon"
          value={stats.expiringSoon}
          sub="Within 7 days"
          accentColor={stats.expiringSoon > 0 ? 'var(--actua-red)' : 'var(--actua-text-dim)'}
        />
      </div>

      {/* Quick Guide */}
      <div className="card-actua p-4 sm:p-6 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: 'linear-gradient(90deg, var(--actua-yellow), var(--actua-green))' }}
        />
        <h3 className="heading-actua text-base sm:text-lg mb-3 sm:mb-4" style={{ color: 'var(--actua-yellow)' }}>
          Quick Guide
        </h3>
        <div className="space-y-3">
          {[
            'Upload a banner image (PNG/JPG, recommended 1024×256 for LED boards)',
            'Set the advertiser name, start/end dates, and priority (1-10)',
            <>The Unity game fetches active ads via{' '}
              <code className="text-[11px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(29,173,29,0.08)', color: 'var(--actua-green)', fontFamily: 'JetBrains Mono' }}>
                GET /api/ads/active
              </code>
            </>,
            'Ads auto-expire when the end date passes — no manual removal needed',
          ].map((text, i) => (
            <div key={i} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm" style={{ color: 'var(--actua-text-dim)' }}>
              <span
                className="heading-actua text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded flex-shrink-0 mt-0.5"
                style={{ background: 'rgba(29,173,29,0.1)', color: 'var(--actua-green)', minWidth: '20px', textAlign: 'center' }}
              >
                {i + 1}
              </span>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
