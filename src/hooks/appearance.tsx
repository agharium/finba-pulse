import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { Appearance, useColorScheme } from 'react-native';

export type AppearancePreference = 'system' | 'light' | 'dark';

const storageKey = '@finba-pulse/appearance';
const AppearanceContext = createContext<{
  preference: AppearancePreference;
  scheme: 'light' | 'dark';
  select: (preference: AppearancePreference) => void;
} | null>(null);

function applyNativeAppearance(preference: AppearancePreference) {
  Appearance.setColorScheme(preference === 'system' ? 'auto' : preference);
}

export function AppearanceProvider({ children }: PropsWithChildren) {
  const [preference, setPreference] = useState<AppearancePreference | null>(null);
  const nativeScheme = useColorScheme();

  useEffect(() => {
    let active = true;
    async function restore() {
      const saved = await AsyncStorage.getItem(storageKey).catch(() => null);
      if (!active) return;
      const initial = saved === 'light' || saved === 'dark' ? saved : 'system';
      applyNativeAppearance(initial);
      setPreference(initial);
    }
    void restore();
    return () => {
      active = false;
    };
  }, []);

  function select(next: AppearancePreference) {
    applyNativeAppearance(next);
    setPreference(next);
    AsyncStorage.setItem(storageKey, next).catch(() => {
      console.warn('Não foi possível salvar a preferência de aparência.');
    });
  }

  if (!preference) return null;
  const scheme =
    preference === 'system' ? (nativeScheme === 'dark' ? 'dark' : 'light') : preference;
  return (
    <AppearanceContext.Provider value={{ preference, scheme, select }}>
      {children}
    </AppearanceContext.Provider>
  );
}

export function useAppearance() {
  const appearance = useContext(AppearanceContext);
  if (!appearance) throw new Error('useAppearance requires AppearanceProvider');
  return appearance;
}
