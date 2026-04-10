import React from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../utils/api';
import AdForm from '../components/AdForm';

export default function CreateAd() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await api.createAd(data);
    toast.success('Ad created successfully');
    navigate('/ads');
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="heading-actua text-3xl" style={{ color: 'var(--actua-text)' }}>
          Create New Ad
        </h2>
        <p className="text-sm mt-1" style={{ color: 'var(--actua-text-dim)' }}>
          Upload a banner and set the campaign period
        </p>
      </div>
      <AdForm onSubmit={handleSubmit} submitLabel="Create Ad" />
    </div>
  );
}
