const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  // Stats
  getStats: () => request('/api/stats'),

  // Ads
  getAds: (page = 1, limit = 20) =>
    request(`/api/ads?page=${page}&limit=${limit}`),

  getActiveAds: () => request('/api/ads/active'),

  getAd: (id) => request(`/api/ads/${id}`),

  createAd: (ad) =>
    request('/api/ads', {
      method: 'POST',
      body: JSON.stringify(ad),
    }),

  updateAd: (id, ad) =>
    request(`/api/ads/${id}`, {
      method: 'PUT',
      body: JSON.stringify(ad),
    }),

  deleteAd: (id) =>
    request(`/api/ads/${id}`, { method: 'DELETE' }),

  toggleAd: (id) =>
    request(`/api/ads/${id}/toggle`, { method: 'PATCH' }),

  // Upload
  uploadBanner: async (file) => {
    const formData = new FormData();
    formData.append('banner', file);
    const res = await fetch(`${API_BASE}/api/upload`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('Upload failed');
    return res.json();
  },
};
