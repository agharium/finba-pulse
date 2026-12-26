import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const actions = [
  { label: 'Nova movimentação', icon: { ios: 'plus', android: 'add' } },
  { label: 'Escanear recibo', icon: { ios: 'doc.viewfinder', android: 'document_scanner' } },
  { label: 'Registrar por voz', icon: { ios: 'mic', android: 'mic' } },
] as const;

export function QuickActions() {
  const colors = useTheme();

  return (
    <View style={styles.group}>
      <View style={styles.heading}>
        <ThemedText type="subtitle" accessibilityRole="header">
          Ações rápidas
        </ThemedText>
        <ThemedText type="small" themeColor="pending">
          Em breve
        </ThemedText>
      </View>
      {actions.map(({ label, icon }, index) => {
        const primary = index === 0;
        return (
          <Pressable
            key={label}
            disabled
            accessibilityRole="button"
            accessibilityState={{ disabled: true }}
            accessibilityLabel={label + ', em breve'}
            style={[
              styles.button,
              primary
                ? { width: '100%', backgroundColor: colors.backgroundSelected }
                : { flexGrow: 1, flexBasis: 148, backgroundColor: colors.backgroundElement },
            ]}>
            <SymbolView
              name={icon}
              size={20}
              tintColor={primary ? colors.primary : colors.textSecondary}
            />
            <ThemedText
              type={primary ? 'default' : 'small'}
              style={styles.label}
              themeColor={primary ? 'primary' : 'text'}>
              {label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  heading: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: Spacing.one,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    padding: Spacing.two,
    minHeight: 52,
    borderRadius: Radius.md,
  },
  label: { flexShrink: 1, textAlign: 'center', fontWeight: 600 },
});
