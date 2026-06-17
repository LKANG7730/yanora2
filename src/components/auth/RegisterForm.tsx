'use client';

import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AuthLeftPanel } from './AuthLeftPanel';

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'mismatch',
  path: ['confirmPassword'],
});

type FormData = z.infer<typeof schema>;

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z"/>
      <circle cx="8" cy="8" r="2"/>
    </svg>
  ) : (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2 2l12 12M6.5 6.6A2 2 0 0010.4 10M4.3 4.4C2.6 5.5 1 8 1 8s2.5 5 7 5c1.4 0 2.6-.4 3.7-1M8 3c4.5 0 7 5 7 5s-.6 1.3-1.7 2.5"/>
    </svg>
  );
}

function FloatInput({ label, type, error, inputProps }: {
  label: string;
  type: string;
  error?: string;
  inputProps: React.InputHTMLAttributes<HTMLInputElement>;
}) {
  const [focused, setFocused] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const isPw = type === 'password';
  const val = String(inputProps.value ?? '');
  const active = focused || val.length > 0;
  const actualType = isPw ? (showPw ? 'text' : 'password') : type;

  return (
    <div style={{ position: 'relative', marginBottom: error ? 32 : 28 }}>
      <label style={{
        position: 'absolute', left: 0, top: active ? 0 : '50%',
        transform: active ? 'none' : 'translateY(-50%)',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: active ? '0.63rem' : '0.9rem',
        fontWeight: active ? 400 : 300,
        color: active ? (focused ? 'rgba(47,111,100,0.85)' : 'rgba(23,33,29,0.4)') : 'rgba(23,33,29,0.38)',
        letterSpacing: active ? '0.1em' : '0.01em',
        textTransform: active ? 'uppercase' : 'none',
        pointerEvents: 'none',
        transition: 'all 0.28s cubic-bezier(0.16,1,0.3,1)',
      }}>
        {label}
      </label>
      <input
        {...inputProps}
        type={actualType}
        onFocus={(e) => { setFocused(true); inputProps.onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); inputProps.onBlur?.(e); }}
        style={{
          width: '100%',
          padding: active ? '20px 0 8px' : '14px 0',
          paddingRight: isPw ? 32 : 0,
          background: 'transparent',
          border: 'none',
          borderBottom: `1px solid ${focused ? 'rgba(47,111,100,0.6)' : 'rgba(23,33,29,0.13)'}`,
          borderRadius: 0,
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.92rem',
          fontWeight: 300,
          color: '#17211D',
          transition: 'border-color 0.28s cubic-bezier(0.16,1,0.3,1)',
          boxSizing: 'border-box',
          outline: 'none',
          boxShadow: 'none',
        }}
      />
      {isPw && (
        <button type="button" onClick={() => setShowPw(!showPw)} style={{
          position: 'absolute', right: 0, bottom: 10,
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'rgba(23,33,29,0.32)', padding: 0, lineHeight: 1,
        }}>
          <EyeIcon open={showPw} />
        </button>
      )}
      {error && (
        <p style={{ position: 'absolute', bottom: -18, left: 0, fontFamily: "'DM Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.08em', color: '#c0392b', textTransform: 'uppercase', margin: 0 }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function RegisterForm() {
  const t = useTranslations('auth');
  const locale = useLocale();
  const router = useRouter();
  const [btnHov, setBtnHov] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const id = setTimeout(() => setMounted(true), 60); return () => clearTimeout(id); }, []);

  const { register, handleSubmit, watch, formState: { errors, isSubmitting }, setError } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: data.name, email: data.email, password: data.password }),
    });
    if (!res.ok) {
      setError('root', { message: t('registerError') });
    } else {
      router.push(`/${locale}/login?registered=1`);
    }
  }

  const nameVal = watch('name') ?? '';
  const emailVal = watch('email') ?? '';
  const passwordVal = watch('password') ?? '';
  const confirmVal = watch('confirmPassword') ?? '';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#F8F6F2', fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@300;400&display=swap');
        input::placeholder { color: transparent; }
        input:focus { outline: none; }
        @keyframes pulse { 0%,100%{opacity:.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.25)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        .au1{animation:fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s both}
        .au2{animation:fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s both}
        .au3{animation:fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.45s both}
        .au4{animation:fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.6s both}
      `}</style>

      <AuthLeftPanel locale={locale} />

      {/* Right panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(32px,6vw,64px) clamp(28px,5vw,56px)', minHeight: '100vh', overflowY: 'auto', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '40%', background: 'radial-gradient(ellipse 90% 50% at 50% -10%,rgba(47,111,100,0.07) 0%,transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ width: '100%', maxWidth: 400, opacity: mounted ? 1 : 0, transition: 'opacity 0.1s' }}>
          <div className="au1" style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#2F6F64', animation: 'pulse 2.5s ease-in-out infinite', flexShrink: 0 }} />
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.62rem', letterSpacing: '0.28em', color: 'rgba(23,33,29,0.32)', textTransform: 'uppercase' }}>Begin Your Journey</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#17211D', fontWeight: 400, margin: '0 0 10px 0', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Create Account
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'rgba(23,33,29,0.42)', fontWeight: 300, margin: 0, lineHeight: 1.6 }}>
              Your private facial intelligence profile awaits.
            </p>
          </div>

          <form className="au2" onSubmit={handleSubmit(onSubmit)}>
            <FloatInput label={t('name')} type="text" error={errors.name ? t('nameRequired') : undefined} inputProps={{ ...register('name'), value: nameVal }} />
            <FloatInput label={t('email')} type="email" error={errors.email ? t('emailInvalid') : undefined} inputProps={{ ...register('email'), value: emailVal }} />
            <FloatInput label={t('password')} type="password" error={errors.password ? t('passwordMin') : undefined} inputProps={{ ...register('password'), value: passwordVal }} />
            <FloatInput label={t('confirmPassword')} type="password" error={errors.confirmPassword ? t('passwordMismatch') : undefined} inputProps={{ ...register('confirmPassword'), value: confirmVal }} />

            {errors.root && <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.08em', color: '#c0392b', textTransform: 'uppercase', marginBottom: 16 }}>{errors.root.message}</p>}

            <button type="submit" disabled={isSubmitting} onMouseEnter={() => setBtnHov(true)} onMouseLeave={() => setBtnHov(false)}
              style={{ width: '100%', padding: '17px 28px', background: btnHov ? '#2F6F64' : '#17211D', color: '#F8F6F2', border: 'none', borderRadius: 3, fontFamily: "'DM Sans', sans-serif", fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.5s cubic-bezier(0.16,1,0.3,1)', marginTop: 8, marginBottom: 24, opacity: isSubmitting ? 0.6 : 1 }}>
              {isSubmitting ? '...' : t('register')}
            </button>
          </form>

          <p className="au3" style={{ textAlign: 'center', fontSize: '0.82rem', color: 'rgba(23,33,29,0.38)', fontWeight: 300, marginBottom: 48 }}>
            {t('hasAccount')}{' '}
            <Link href={`/${locale}/login`} style={{ color: '#17211D', fontWeight: 500, borderBottom: '1px solid rgba(23,33,29,0.25)', paddingBottom: 1, textDecoration: 'none' }}>{t('signIn')}</Link>
          </p>

          <div className="au4" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(23,33,29,0.07)' }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.58rem', letterSpacing: '0.22em', color: 'rgba(23,33,29,0.2)', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>Understand Before You Change</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(23,33,29,0.07)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
