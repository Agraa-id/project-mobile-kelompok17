import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

export default function useAppLifecycle(onResume) {
  const [isAppActive, setIsAppActive] = useState(
    AppState.currentState !== 'background' && AppState.currentState !== 'inactive',
  );
  const [resumeNotice, setResumeNotice] = useState(false);
  const resumeNoticeTimeout = useRef(null);

  useEffect(() => {
    let previousState = AppState.currentState || 'active';
    const subscription = AppState.addEventListener('change', (nextState) => {
      const resumed = nextState === 'active' && previousState !== 'active';
      previousState = nextState;
      setIsAppActive(nextState === 'active');

      if (resumed) {
        onResume();
        setResumeNotice(true);
        clearTimeout(resumeNoticeTimeout.current);
        resumeNoticeTimeout.current = setTimeout(() => setResumeNotice(false), 5000);
      }
    });

    return () => {
      subscription.remove();
      clearTimeout(resumeNoticeTimeout.current);
    };
  }, [onResume]);

  return {
    isAppActive,
    resumeNotice,
    dismissResumeNotice: () => setResumeNotice(false),
  };
}
