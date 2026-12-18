import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SignIn1 } from '@/components/ui/modern-stunning-sign-in';
import { cinematicNavigate } from '../utils/cinematicScroll';

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <SignIn1
      onSuccess={() => cinematicNavigate(navigate, '/')}
      onBackToStore={() => cinematicNavigate(navigate, '/')}
    />
  );
}
