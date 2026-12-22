import { useCallback, useState } from 'react';
import { HeroScreen } from './components/HeroScreen';
import { IntroScreen } from './components/IntroScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { LoveSignupScreen } from './components/LoveSignupScreen';
import { MainWebsite } from './components/MainWebsite';
import type { ExperienceScreen } from './types/experience';

export function App() {
  const [screen, setScreen] = useState<ExperienceScreen>('intro');

  const goToHero = useCallback(() => {
    setScreen((prev) => (prev === 'intro' ? 'hero' : prev));
  }, []);

  const goToSignup = useCallback(() => {
    setScreen((prev) => (prev === 'hero' ? 'signup' : prev));
  }, []);

  const goToLoading = useCallback(() => {
    setScreen((prev) => (prev === 'signup' ? 'loading' : prev));
  }, []);

  const goToMain = useCallback(() => {
    setScreen((prev) => (prev === 'loading' ? 'main' : prev));
  }, []);

  const replayIntro = useCallback(() => {
    setScreen('intro');
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#050914] text-white">
      {screen === 'intro' && <IntroScreen onComplete={goToHero} />}
      {screen === 'hero' && <HeroScreen onBegin={goToSignup} />}
      {screen === 'signup' && <LoveSignupScreen onSuccess={goToLoading} />}
      {screen === 'loading' && <LoadingScreen onComplete={goToMain} />}
      {screen === 'main' && <MainWebsite onReplayIntro={replayIntro} />}
    </main>
  );
}

export default App;
