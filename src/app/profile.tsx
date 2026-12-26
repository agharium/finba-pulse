import Constants from 'expo-constants';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Radius, Spacing } from '@/constants/theme';
import { useAppearance } from '@/hooks/appearance';
import { useTheme } from '@/hooks/use-theme';

const options = [
  {
    value: 'system',
    title: 'Sistema',
    description: 'Seguir o tema do dispositivo.',
    icon: { ios: 'circle.lefthalf.filled', android: 'contrast' },
  },
  {
    value: 'light',
    title: 'Claro',
    description: 'Sempre utilizar o tema claro.',
    icon: { ios: 'sun.max', android: 'light_mode' },
  },
  {
    value: 'dark',
    title: 'Escuro',
    description: 'Sempre utilizar o tema escuro.',
    icon: { ios: 'moon', android: 'dark_mode' },
  },
] as const;

export default function ProfileScreen() {
  const colors = useTheme();
  const { preference, select } = useAppearance();
  const insets = useSafeAreaInsets();
  const version = Constants.expoConfig?.version;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        backgroundColor: colors.background,
        marginTop: Platform.OS === 'android' ? insets.top : 0,
      }}
      contentContainerStyle={styles.content}>
      <ThemedText type="title" accessibilityRole="header">
        Perfil
      </ThemedText>
      <View style={styles.section}>
        <ThemedText type="subtitle" accessibilityRole="header">
          Aparência
        </ThemedText>
        <ThemedView type="backgroundElement" style={styles.card} accessibilityRole="radiogroup">
          {options.map(({ value, title, description, icon }, index) => {
            const checked = preference === value;
            return (
              <Pressable
                key={value}
                accessibilityRole="radio"
                accessibilityState={{ checked }}
                accessibilityLabel={title + '. ' + description}
                onPress={() => select(value)}
                style={({ pressed }) => [
                  styles.row,
                  index > 0 && {
                    borderTopWidth: StyleSheet.hairlineWidth,
                    borderColor: colors.border,
                  },
                  pressed && { backgroundColor: colors.backgroundSelected },
                ]}>
                <SymbolView
                  name={icon}
                  size={24}
                  tintColor={checked ? colors.primary : colors.textSecondary}
                />
                <View style={styles.copy}>
                  <ThemedText style={styles.title} themeColor={checked ? 'primary' : 'text'}>
                    {title}
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {description}
                  </ThemedText>
                </View>
                {checked && (
                  <SymbolView
                    name={{ ios: 'checkmark.circle.fill', android: 'check_circle' }}
                    size={24}
                    tintColor={colors.primary}
                  />
                )}
              </Pressable>
            );
          })}
        </ThemedView>
      </View>
      {version && (
        <ThemedText type="small" themeColor="textSecondary">
          Finba Pulse · Versão {version}
        </ThemedText>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.three, paddingVertical: Spacing.four, gap: Spacing.four },
  section: { gap: Spacing.two },
  card: { borderRadius: Radius.lg, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, padding: Spacing.three },
  copy: { flex: 1, gap: Spacing.one },
  title: { fontWeight: 600 },
});
