import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../utils/api';
import AdForm from '../components/AdForm';

export default function EditAd() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAd(id)
      .then(setAd)
      .catch(() => {
        toast.error('Ad not found');
        navigate('/ads');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data) => {
    await api.updateAd(id, data);
    toast.success('Ad updated successfully');
    navigate('/ads');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40">
        <div
          className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: 'var(--actua-green)', borderTopColor: 'transparent' }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="heading-actua text-3xl" style={{ color: 'var(--actua-text)' }}>
          Edit Ad
        </h2>
        <p className="text-sm mt-1" style={{ color: 'var(--actua-text-dim)' }}>
          Update campaign details for "<span style={{ color: 'var(--actua-yellow)' }}>{ad?.title}</span>"
        </p>
      </div>
      {ad && (
        <AdForm
          initialData={ad}
          onSubmit={handleSubmit}
          submitLabel="Save Changes"
        />
      )}
    </div>
  );
}
