import { Colors } from '@/constants/theme';
import { useAppearance } from '@/hooks/appearance';

export function useTheme() {
  return Colors[useAppearance().scheme];
}
