import React, { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import { api } from '../utils/api';

export default function AdForm({ initialData, onSubmit, submitLabel = 'Create Ad' }) {
  const [form, setForm] = useState({
    title: initialData?.title || '',
    advertiser_name: initialData?.advertiser_name || '',
    image_url: initialData?.image_url || '',
    start_date: initialData?.start_date
      ? new Date(initialData.start_date).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0],
    end_date: initialData?.end_date
      ? new Date(initialData.end_date).toISOString().split('T')[0]
      : '',
    priority: initialData?.priority || 5,
    is_active: initialData?.is_active !== undefined ? initialData.is_active : true,
  });
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleUpload = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const result = await api.uploadBanner(file);
      setForm((f) => ({ ...f, image_url: result.url }));
      toast.success('Banner uploaded');
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleUpload(file);
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    if (!form.image_url) { toast.error('Upload a banner image first'); return; }
    if (!form.end_date) { toast.error('Set an end date'); return; }
    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        priority: parseInt(form.priority),
        start_date: new Date(form.start_date).toISOString(),
        end_date: new Date(form.end_date + 'T23:59:59').toISOString(),
      });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const labelStyle = {
    fontFamily: 'Barlow Condensed',
    fontWeight: 700,
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: 'var(--actua-text-muted)',
    marginBottom: '8px',
    display: 'block',
  };

  return (
    <div>
      {/* On mobile: upload first (above the fold), then form. On desktop: form left, upload right */}
      <div className="flex flex-col-reverse lg:grid lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Form fields */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-5 animate-fade-in">
          <div className="card-actua p-4 sm:p-6 space-y-4 sm:space-y-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px]"
              style={{ background: 'linear-gradient(90deg, var(--actua-green), var(--actua-yellow))' }}
            />

            <div>
              <label style={labelStyle}>Ad Title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Nike Summer Campaign"
                required
                className="input-actua"
              />
            </div>

            <div>
              <label style={labelStyle}>Advertiser Name</label>
              <input
                name="advertiser_name"
                value={form.advertiser_name}
                onChange={handleChange}
                placeholder="e.g. Nike Inc."
                required
                className="input-actua"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label style={labelStyle}>Start Date</label>
                <input
                  type="date"
                  name="start_date"
                  value={form.start_date}
                  onChange={handleChange}
                  required
                  className="input-actua"
                  style={{ colorScheme: 'dark' }}
                />
              </div>
              <div>
                <label style={labelStyle}>End Date</label>
                <input
                  type="date"
                  name="end_date"
                  value={form.end_date}
                  onChange={handleChange}
                  required
                  className="input-actua"
                  style={{ colorScheme: 'dark' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label style={labelStyle}>Priority (1-10)</label>
                <input
                  type="range"
                  name="priority"
                  min="1"
                  max="10"
                  value={form.priority}
                  onChange={handleChange}
                  className="w-full"
                  style={{ accentColor: 'var(--actua-yellow)' }}
                />
                <div className="flex justify-between mt-1" style={{ fontFamily: 'JetBrains Mono', fontSize: '10px' }}>
                  <span style={{ color: 'var(--actua-text-muted)' }}>Low</span>
                  <span className="heading-actua text-sm" style={{ color: 'var(--actua-yellow)' }}>{form.priority}</span>
                  <span style={{ color: 'var(--actua-text-muted)' }}>High</span>
                </div>
              </div>
              <div className="flex items-center sm:pt-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={form.is_active}
                    onChange={handleChange}
                    className="w-4 h-4 rounded"
                    style={{ accentColor: 'var(--actua-green)' }}
                  />
                  <span className="text-sm" style={{ color: 'var(--actua-text-dim)' }}>Active on creation</span>
                </label>
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={submitting || uploading}
            className="btn-actua w-full py-3 sm:py-3.5 text-sm"
          >
            {submitting ? 'Saving...' : submitLabel}
          </button>
        </div>

        {/* Image upload + preview */}
        <div className="space-y-3 sm:space-y-4 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            className="rounded-xl p-6 sm:p-8 text-center cursor-pointer transition-all"
            style={{
              background: dragOver ? 'rgba(255,224,20,0.04)' : 'var(--actua-surface)',
              border: `2px dashed ${dragOver ? 'var(--actua-yellow)' : 'rgba(29,173,29,0.15)'}`,
            }}
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => handleUpload(e.target.files?.[0])}
              className="hidden"
            />
            {uploading ? (
              <div className="py-2 sm:py-4">
                <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-3"
                  style={{ borderColor: 'var(--actua-yellow)', borderTopColor: 'transparent' }}
                />
                <p className="text-sm" style={{ color: 'var(--actua-yellow)' }}>Uploading...</p>
              </div>
            ) : (
              <>
                <div className="text-2xl sm:text-3xl mb-2 sm:mb-3" style={{ color: 'var(--actua-text-muted)' }}>⬆</div>
                <p className="text-sm font-semibold" style={{ color: 'var(--actua-green)' }}>
                  {window.innerWidth < 640 ? 'Tap to upload banner' : 'Drop banner image here'}
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--actua-text-muted)' }}>
                  PNG, JPG, WEBP · Max 5MB
                </p>
                <p className="text-[10px] mt-2 hidden sm:block" style={{ color: 'var(--actua-text-muted)', fontFamily: 'JetBrains Mono' }}>
                  Recommended: 1024×256px
                </p>
              </>
            )}
          </div>

          {form.image_url && (
            <div className="card-actua p-3 sm:p-4">
              <p style={{ ...labelStyle, marginBottom: '8px' }}>Preview</p>
              <img
                src={form.image_url}
                alt="Banner preview"
                className="w-full rounded-lg"
                style={{ border: '1px solid var(--actua-border)' }}
              />
              <p className="text-[10px] mt-2 truncate" style={{ color: 'var(--actua-text-muted)', fontFamily: 'JetBrains Mono' }}>
                {form.image_url}
              </p>
            </div>
          )}

          <div className="card-actua p-3 sm:p-4 relative overflow-hidden">
            <p style={{ ...labelStyle, marginBottom: '8px' }}>Billboard Preview</p>
            <div className="relative rounded-lg overflow-hidden" style={{ aspectRatio: '4/1', background: '#050a05' }}>
              {form.image_url ? (
                <img src={form.image_url} alt="Billboard" className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <span className="text-[10px] sm:text-xs" style={{ color: 'var(--actua-text-muted)', fontFamily: 'JetBrains Mono' }}>
                    No image uploaded
                  </span>
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 h-1"
                style={{ background: 'linear-gradient(90deg, var(--actua-green), var(--actua-yellow), var(--actua-green))', opacity: 0.5 }}
              />
            </div>
            <p className="text-[10px] mt-2 text-center" style={{ color: 'var(--actua-text-muted)' }}>
              Simulated LED board ratio (4:1)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
