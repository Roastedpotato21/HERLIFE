import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { LunaMascot } from '@/components/mascot/LunaMascot';
import { GlassButton } from '@/components/glass/GlassButton';
import { GlassCard } from '@/components/glass/GlassCard';
import { authService } from '../services/supabaseAuth';
import { useAuth } from '../hooks/useAuth';

export function WelcomePage() {
  const navigate = useNavigate();
  const { setGuest } = useAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setError(null);
    setIsSigningIn(true);

    try {
      await authService.signInWithGoogle();
    } catch (err) {
      console.error('[HERLIFE Google Login Error]:', err);
      setError(err instanceof Error ? err.message : String(err));
      setIsSigningIn(false);
    }
  };

  const handleGuestMode = () => {
    setGuest();
    const onboarded = localStorage.getItem('herlife_onboarded') === 'true';
    navigate(onboarded ? '/app' : '/onboarding');
  };

  return (
    <div className="min-h-dvh bg-petal-white relative overflow-hidden flex flex-col">
      {/* Background decorative blobs */}
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F8A8CC, #D84080)' }}
      />
      <div
        className="absolute bottom-20 left-0 w-56 h-56 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FCD4E6, #B01050)' }}
      />
      <div
        className="absolute top-1/3 left-1/4 w-48 h-48 rounded-full opacity-10 blur-2xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #780830, #4B0F1E)' }}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative z-10">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2"
        >
          <span className="font-heading font-800 text-3xl text-gradient-peony tracking-tight">
            HERLIFE
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-sm font-body text-muted-mauve mb-10 text-center"
        >
          Everything that matters to her, in one little space.
        </motion.p>

        {/* Luna mascot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <LunaMascot expression="wave" size={200} showSparkles />
        </motion.div>

        {/* Welcome text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="text-center mb-10 max-w-xs"
        >
          <h1 className="font-heading font-700 text-2xl text-dark-peony mb-2">
            Hey there! 🌸
          </h1>
          <p className="font-body text-sm text-rose-berry leading-relaxed">
            Your personal space for health, safety, wellbeing, and everyday life. Let's get you set up.
          </p>
        </motion.div>

        {/* Auth buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="w-full max-w-sm flex flex-col gap-4"
        >
          {error && (
            <div className="text-center text-sm text-emergency bg-emergency/10 rounded-card-sm px-4 py-3 font-body">
              {error}
            </div>
          )}

          {/* Google Sign In */}
          <GlassButton
            type="button"
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleGoogleSignIn}
            isLoading={isSigningIn}
            leftIcon={
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="rgba(255,255,255,0.8)" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="rgba(255,255,255,0.6)" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="rgba(255,255,255,0.7)" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            }
          >
            Continue with Google
          </GlassButton>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-petal-blush/60" />
            <span className="text-xs text-muted-mauve font-body">or</span>
            <div className="flex-1 h-px bg-petal-blush/60" />
          </div>

          {/* Guest mode */}
          <GlassButton
            variant="secondary"
            size="lg"
            fullWidth
            onClick={handleGuestMode}
          >
            Explore as Guest
          </GlassButton>
        </motion.div>

        {/* Guest mode disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-6 max-w-sm"
        >
          <GlassCard padding="p-3" className="border-petal-blush/30">
            <p className="text-xs font-body text-muted-mauve text-center leading-relaxed">
              🔒 Guest data is stored locally on this device only and may be lost if browser data is cleared. Sign in to keep your data safe across devices.
            </p>
          </GlassCard>
        </motion.div>

        {/* Privacy note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-5 text-xs font-body text-muted-mauve text-center max-w-xs leading-relaxed"
        >
          Your health data is private and never shared without your explicit consent. HERLIFE is an informational companion, not a substitute for professional medical care.
        </motion.p>
      </div>
    </div>
  );
}
