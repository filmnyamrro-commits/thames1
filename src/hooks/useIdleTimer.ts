import { useCallback, useEffect, useRef, useState } from 'react';

export const IDLE_TIMEOUT_MS = 10 * 60_000;

export function useIdleTimer(
  enabled: boolean,
  timeoutMs: number = IDLE_TIMEOUT_MS,
  onBecomeIdle?: () => void
) {
  const [isIdle, setIsIdle] = useState(false);
  const timerRef = useRef<number | null>(null);
  const isIdleRef = useRef(false);
  const onBecomeIdleRef = useRef(onBecomeIdle);

  useEffect(() => {
    onBecomeIdleRef.current = onBecomeIdle;
  }, [onBecomeIdle]);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleTimer = useCallback(() => {
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      isIdleRef.current = true;
      setIsIdle(true);
      onBecomeIdleRef.current?.();
    }, timeoutMs);
  }, [clearTimer, timeoutMs]);

  const dismissIdle = useCallback(() => {
    isIdleRef.current = false;
    setIsIdle(false);
    if (enabled) {
      scheduleTimer();
    }
  }, [enabled, scheduleTimer]);

  useEffect(() => {
    if (!enabled) {
      clearTimer();
      isIdleRef.current = false;
      setIsIdle(false);
      return;
    }

    scheduleTimer();

    const handlePassiveActivity = () => {
      // Passive mouse movement resets countdown before becoming idle,
      // but once the character asks "are you still here?", wait for an intentional tap/click/key.
      if (!isIdleRef.current) {
        scheduleTimer();
      }
    };

    const handleActiveActivity = () => {
      if (isIdleRef.current) {
        isIdleRef.current = false;
        setIsIdle(false);
      }
      scheduleTimer();
    };

    window.addEventListener('pointermove', handlePassiveActivity, { passive: true });
    window.addEventListener('pointerdown', handleActiveActivity, { passive: true });
    window.addEventListener('touchstart', handleActiveActivity, { passive: true });
    window.addEventListener('keydown', handleActiveActivity);
    window.addEventListener('wheel', handleActiveActivity, { passive: true });

    return () => {
      clearTimer();
      window.removeEventListener('pointermove', handlePassiveActivity);
      window.removeEventListener('pointerdown', handleActiveActivity);
      window.removeEventListener('touchstart', handleActiveActivity);
      window.removeEventListener('keydown', handleActiveActivity);
      window.removeEventListener('wheel', handleActiveActivity);
    };
  }, [enabled, scheduleTimer, clearTimer]);

  return { isIdle, dismissIdle };
}
