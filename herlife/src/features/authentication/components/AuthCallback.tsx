import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/services/supabase/client';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

export function AuthCallback() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const completeAuthentication = async () => {
      const urlError =
        new URLSearchParams(window.location.search).get('error_description') ??
        new URLSearchParams(window.location.hash.slice(1)).get('error_description');

      if (urlError) {
        console.error('[HERLIFE OAuth Callback Error]:', urlError);
        setError(urlError);
        return;
      }

      const { data, error } = await supabase.auth.getSession();
      if (error) {
        console.error('[HERLIFE OAuth Callback Error]:', error);
        setError(error.message);
        return;
      }

      if (data.session) {
        const onboarded = localStorage.getItem('herlife_onboarded') === 'true';
        navigate(onboarded ? '/app' : '/onboarding', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    };

    completeAuthentication().catch((err) => {
      console.error('[HERLIFE OAuth Callback Error]:', err);
      setError(err instanceof Error ? err.message : String(err));
    });
  }, [navigate]);

  if (error) {
    return (
      <div className="min-h-dvh flex items-center justify-center px-6">
        <div className="max-w-sm text-center">
          <p className="text-emergency font-body mb-4">{error}</p>
          <button
            type="button"
            className="font-semibold underline"
            onClick={() => navigate('/', { replace: true })}
          >
            Return to welcome
          </button>
        </div>
      </div>
    );
  }

  return <LoadingScreen />;
}
