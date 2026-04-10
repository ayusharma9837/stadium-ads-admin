import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format, isPast, isFuture } from 'date-fns';
import toast from 'react-hot-toast';
import { api } from '../utils/api';

function StatusBadge({ ad }) {
  const start = new Date(ad.start_date);
  const end = new Date(ad.end_date);

  if (!ad.is_active) {
    return (
      <span className="heading-actua text-[10px] px-2.5 py-1 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: '#666' }}>
        Paused
      </span>
    );
  }
  if (isPast(end)) {
    return (
      <span className="heading-actua text-[10px] px-2.5 py-1 rounded" style={{ background: 'rgba(224, 32, 32, 0.1)', color: 'var(--actua-red)' }}>
        Expired
      </span>
    );
  }
  if (isFuture(start)) {
    return (
      <span className="heading-actua text-[10px] px-2.5 py-1 rounded" style={{ background: 'rgba(255, 224, 20, 0.08)', color: 'var(--actua-yellow)' }}>
        Scheduled
      </span>
    );
  }
  return (
    <span className="heading-actua text-[10px] px-2.5 py-1 rounded" style={{ background: 'rgba(29, 173, 29, 0.1)', color: 'var(--actua-green-bright)' }}>
      ● Live
    </span>
  );
}

/* ── Mobile card view for a single ad ── */
function AdCard({ ad, onToggle, onDelete }) {
  return (
    <div
      className="card-actua p-4 relative overflow-hidden animate-fade-in"
    >
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: ad.is_active && !isPast(new Date(ad.end_date)) ? 'var(--actua-green)' : 'rgba(255,255,255,0.05)' }}
      />

      {/* Banner + status row */}
      <div className="flex gap-3 mb-3">
        <img
          src={ad.image_url}
          alt={ad.title}
          className="w-24 h-16 object-cover rounded flex-shrink-0"
          style={{ border: '1px solid var(--actua-border)' }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="font-semibold text-sm truncate" style={{ color: 'var(--actua-text)' }}>{ad.title}</p>
            <StatusBadge ad={ad} />
          </div>
          <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--actua-text-muted)' }}>{ad.advertiser_name}</p>
        </div>
      </div>

      {/* Info row */}
      <div className="flex items-center gap-4 text-[11px] mb-3" style={{ fontFamily: 'JetBrains Mono' }}>
        <div style={{ color: 'var(--actua-text-dim)' }}>
          {format(new Date(ad.start_date), 'dd MMM')} → {format(new Date(ad.end_date), 'dd MMM yyyy')}
        </div>
        <div className="flex items-center gap-1">
          <span style={{ color: 'var(--actua-text-muted)' }}>Pri:</span>
          <span className="heading-actua" style={{ color: 'var(--actua-yellow-dim)' }}>{ad.priority}</span>
        </div>
        <div style={{ color: 'var(--actua-green)' }}>
          {(ad.impressions || 0).toLocaleString()} views
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => onToggle(ad.id)}
          className="heading-actua flex-1 py-2 rounded text-[10px]"
          style={{
            background: ad.is_active ? 'rgba(255,224,20,0.08)' : 'rgba(29,173,29,0.08)',
            color: ad.is_active ? 'var(--actua-yellow)' : 'var(--actua-green)',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {ad.is_active ? 'Pause' : 'Activate'}
        </button>
        <Link
          to={`/ads/${ad.id}/edit`}
          className="heading-actua flex-1 py-2 rounded text-[10px] no-underline text-center"
          style={{ background: 'rgba(29,173,29,0.06)', color: 'var(--actua-text-dim)' }}
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(ad.id, ad.title)}
          className="heading-actua flex-1 py-2 rounded text-[10px]"
          style={{ background: 'rgba(224,32,32,0.06)', color: 'var(--actua-red)', border: 'none', cursor: 'pointer' }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default function AdsList() {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);

  const fetchAds = async (p = 1) => {
    setLoading(true);
    try {
      const data = await api.getAds(p);
      setAds(data.ads || []);
      setTotal(data.total || 0);
      setPage(p);
    } catch {
      toast.error('Failed to load ads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAds(); }, []);

  const handleToggle = async (id) => {
    try {
      await api.toggleAd(id);
      fetchAds(page);
      toast.success('Ad toggled');
    } catch {
      toast.error('Failed to toggle');
    }
  };

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await api.deleteAd(id);
      fetchAds(page);
      toast.success('Ad deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const Pagination = () => (
    total > 20 && (
      <div className="flex items-center justify-center gap-4 p-4" style={{ borderTop: '1px solid var(--actua-border)' }}>
        <button
          onClick={() => fetchAds(page - 1)}
          disabled={page <= 1}
          className="heading-actua text-xs disabled:opacity-30"
          style={{ color: 'var(--actua-green)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          ← Prev
        </button>
        <span className="text-xs" style={{ color: 'var(--actua-text-muted)', fontFamily: 'JetBrains Mono' }}>
          Page {page} / {Math.ceil(total / 20)}
        </span>
        <button
          onClick={() => fetchAds(page + 1)}
          disabled={page >= Math.ceil(total / 20)}
          className="heading-actua text-xs disabled:opacity-30"
          style={{ color: 'var(--actua-green)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Next →
        </button>
      </div>
    )
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="heading-actua text-2xl sm:text-3xl" style={{ color: 'var(--actua-text)' }}>
            All Ads
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--actua-text-dim)' }}>
            {total} total advertisement{total !== 1 ? 's' : ''}
          </p>
        </div>
        <Link to="/ads/new" className="btn-actua px-5 py-2.5 sm:px-6 sm:py-3 text-sm no-underline text-center">
          + New Ad
        </Link>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
            style={{ borderColor: 'var(--actua-green)', borderTopColor: 'transparent' }}
          />
        </div>
      ) : ads.length === 0 ? (
        <div className="text-center py-20" style={{ color: 'var(--actua-text-muted)' }}>
          <p className="heading-actua text-xl mb-3">No Ads Yet</p>
          <Link to="/ads/new" className="text-sm underline" style={{ color: 'var(--actua-green)' }}>
            Create your first ad
          </Link>
        </div>
      ) : (
        <>
          {/* ── MOBILE: Card layout ── */}
          <div className="space-y-3 lg:hidden">
            {ads.map((ad) => (
              <AdCard
                key={ad.id}
                ad={ad}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))}
            <Pagination />
          </div>

          {/* ── DESKTOP: Table layout ── */}
          <div className="card-actua overflow-hidden relative hidden lg:block">
            <div className="absolute top-0 left-0 right-0 h-[2px]"
              style={{ background: 'linear-gradient(90deg, var(--actua-yellow), var(--actua-green))' }}
            />

            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--actua-border)' }}>
                  {['Banner', 'Details', 'Status', 'Period', 'Priority', 'Impressions', 'Actions'].map((h, i) => (
                    <th
                      key={h}
                      className="heading-actua text-[10px] tracking-widest p-4"
                      style={{
                        color: 'var(--actua-text-muted)',
                        textAlign: i >= 4 ? (i === 6 ? 'right' : 'center') : 'left',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ads.map((ad, idx) => (
                  <tr
                    key={ad.id}
                    className="animate-fade-in"
                    style={{
                      borderBottom: '1px solid rgba(29,173,29,0.06)',
                      animationDelay: `${idx * 50}ms`,
                    }}
                  >
                    <td className="p-4">
                      <img
                        src={ad.image_url}
                        alt={ad.title}
                        className="w-28 h-10 object-cover rounded"
                        style={{ border: '1px solid var(--actua-border)' }}
                      />
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-sm" style={{ color: 'var(--actua-text)' }}>{ad.title}</p>
                      <p className="text-xs" style={{ color: 'var(--actua-text-muted)' }}>{ad.advertiser_name}</p>
                    </td>
                    <td className="p-4">
                      <StatusBadge ad={ad} />
                    </td>
                    <td className="p-4" style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: 'var(--actua-text-dim)' }}>
                      <div>{format(new Date(ad.start_date), 'dd MMM yyyy')}</div>
                      <div style={{ color: 'var(--actua-text-muted)' }}>→</div>
                      <div>{format(new Date(ad.end_date), 'dd MMM yyyy')}</div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="heading-actua text-base" style={{ color: 'var(--actua-yellow-dim)' }}>
                        {ad.priority}
                      </span>
                    </td>
                    <td className="p-4 text-center" style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: 'var(--actua-green)' }}>
                      {(ad.impressions || 0).toLocaleString()}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleToggle(ad.id)}
                          className="heading-actua px-3 py-1.5 rounded text-[10px] transition-colors"
                          style={{
                            background: ad.is_active ? 'rgba(255,224,20,0.08)' : 'rgba(29,173,29,0.08)',
                            color: ad.is_active ? 'var(--actua-yellow)' : 'var(--actua-green)',
                            border: 'none', cursor: 'pointer',
                          }}
                        >
                          {ad.is_active ? 'Pause' : 'Activate'}
                        </button>
                        <Link
                          to={`/ads/${ad.id}/edit`}
                          className="heading-actua px-3 py-1.5 rounded text-[10px] no-underline"
                          style={{ background: 'rgba(29,173,29,0.06)', color: 'var(--actua-text-dim)' }}
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(ad.id, ad.title)}
                          className="heading-actua px-3 py-1.5 rounded text-[10px] transition-colors"
                          style={{ background: 'rgba(224,32,32,0.06)', color: 'var(--actua-red)', border: 'none', cursor: 'pointer' }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pagination />
          </div>
        </>
      )}
    </div>
  );
}
