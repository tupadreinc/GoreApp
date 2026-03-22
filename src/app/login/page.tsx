'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { supabase } from '@/utils/supabase';
import { User, Lock } from 'lucide-react';
import styles from './page.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    // Mock bypass for testing the UI
    if (email === 'admin@gorelosrios.cl' && password === 'admin123') {
      router.push('/');
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else {
      router.push('/');
    }
  };

  return (
    <div className={styles.loginContainer}>
      {/* Mock Logo Container */}
      <div className={styles.logoContainer}>
        <Image 
          src="/logo.png" 
          alt="Gobierno Regional de Los Ríos" 
          width={200}
          height={125}
          style={{ width: '100%', maxWidth: '200px', height: 'auto', objectFit: 'contain' }} 
          priority
        />
      </div>

      <div className={styles.loginCard}>
        <form onSubmit={handleLogin}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Correo o Usuario</label>
            <div className={styles.inputWrapper}>
              <User size={18} className={styles.inputIcon} />
              <input
                type="email"
                required
                className={styles.input}
                placeholder="Ingresa tus credenciales"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Contraseña</label>
            <div className={styles.inputWrapper}>
              <Lock size={18} className={styles.inputIcon} />
              <input
                type="password"
                required
                className={styles.input}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <a href="#" className={styles.forgotPassword}>¿Olvidaste tu contraseña?</a>

          {errorMsg && (
            <div style={{ color: '#ef4444', fontSize: '0.875rem', marginBottom: '1rem', textAlign: 'center' }}>
              {errorMsg === 'Invalid login credentials' ? 'Credenciales inválidas' : errorMsg}
            </div>
          )}

          <button type="submit" className={styles.submitButton} disabled={loading}>
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className={styles.divider}></div>
        
        <p className={styles.legalText}>
          Este es un sistema gubernamental restringido. El acceso no autorizado está prohibido y sujeto a las regulaciones locales.
        </p>
      </div>

      <div className={styles.footer}>
        <a href="#">Estado del Sistema</a>
        <span className={styles.footerSeparator}>|</span>
        <a href="#">Mesa de Ayuda</a>
      </div>
    </div>
  );
}
