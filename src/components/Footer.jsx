import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { cinematicNavigate } from '../utils/cinematicScroll';
import { CinematicFooter } from '@/components/ui/motion-footer';

export default function Footer() {
  const navigate = useNavigate();
  const { settings } = useStore();

  const rawPhone = (settings?.whatsappNumber || '923001234567').replace(/[^0-9]/g, '');
  const text = encodeURIComponent(
    'Hello VELOX Atelier, I would like personal styling & ordering assistance for the FW26 Collection.'
  );
  const whatsappUrl = rawPhone
    ? `https://wa.me/${rawPhone}?text=${text}`
    : `https://wa.me/?text=${text}`;

  return (
    <CinematicFooter
      whatsappUrl={whatsappUrl}
      onNavigate={(path) => cinematicNavigate(navigate, path)}
    />
  );
}
