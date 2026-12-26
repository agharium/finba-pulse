import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText, type ThemedTextProps } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { DashboardData } from './mock';
import { QuickActions } from './quick-actions';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const monthName = new Intl.DateTimeFormat('pt-BR', { month: 'long' });
const dueDate = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
});

function Amount({
  value,
  visible,
  ...props
}: ThemedTextProps & { value: number; visible: boolean }) {
  return (
    <ThemedText
      {...props}
      style={styles.amount}
      numberOfLines={1}
      adjustsFontSizeToFit
      accessibilityLabel={visible ? undefined : 'Valor oculto'}>
      {visible ? currency.format(value) : '••••••'}
    </ThemedText>
  );
}

export function Dashboard({ data }: { data: DashboardData }) {
  const [visible, setVisible] = useState(true);
  const colors = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{
        backgroundColor: colors.background,
        marginTop: Platform.OS === 'android' ? insets.top : 0,
      }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[
        styles.page,
        Platform.OS === 'android' && {
          paddingTop: Spacing.two,
          paddingLeft: insets.left + Spacing.three,
          paddingRight: insets.right + Spacing.three,
        },
      ]}>
      <View style={styles.section}>
        <View style={styles.row}>
          <ThemedText type="subtitle" accessibilityLabel="Finba Pulse">
            finba
            <ThemedText type="subtitle" themeColor="primary">
              .pulse
            </ThemedText>
          </ThemedText>
          <Pressable
            disabled
            accessibilityRole="button"
            accessibilityState={{ disabled: true }}
            accessibilityLabel="Notificações, em breve"
            style={styles.touch}>
            <SymbolView
              name={{ ios: 'bell', android: 'notifications' }}
              size={24}
              tintColor={colors.textSecondary}
            />
          </Pressable>
        </View>
        <ThemedText type="title" accessibilityRole="header">
          Olá, {data.user.firstName}!
        </ThemedText>
        <ThemedView type="primary" style={styles.balance}>
          <View style={styles.row}>
            <ThemedText themeColor="onPrimary">Saldo realizado</ThemedText>
            <Pressable
              style={styles.touch}
              accessibilityRole="button"
              accessibilityLabel={visible ? 'Ocultar valores' : 'Mostrar valores'}
              onPress={() => setVisible((previous) => !previous)}>
              <SymbolView
                size={24}
                tintColor={colors.onPrimary}
                name={
                  visible
                    ? { ios: 'eye.slash', android: 'visibility_off' }
                    : { ios: 'eye', android: 'visibility' }
                }
              />
            </Pressable>
          </View>
          <Amount type="balance" themeColor="onPrimary" visible={visible} value={data.realized} />
          <ThemedView type="onPrimary" style={styles.divider} />
          <View style={styles.row}>
            <ThemedText type="small" themeColor="onPrimary">
              Saldo projetado
            </ThemedText>
            <Amount themeColor="onPrimary" visible={visible} value={data.projected} />
          </View>
        </ThemedView>
      </View>

      <View style={styles.section}>
        <ThemedText type="subtitle" accessibilityRole="header">
          Resumo de {monthName.format(data.month.date)}
        </ThemedText>
        <View style={styles.row}>
          {(['income', 'expense'] as const).map((kind) => {
            const income = kind === 'income';
            return (
              <ThemedView key={kind} type="backgroundElement" style={styles.summary}>
                <View style={styles.label}>
                  <SymbolView
                    size={20}
                    tintColor={colors[kind]}
                    name={
                      income
                        ? { ios: 'arrow.down.left', android: 'south_west' }
                        : { ios: 'arrow.up.right', android: 'north_east' }
                    }
                  />
                  <ThemedText type="small">{income ? 'Receitas' : 'Despesas'}</ThemedText>
                </View>
                <Amount
                  type="subtitle"
                  themeColor={kind}
                  visible={visible}
                  value={income ? data.month.income : data.month.expenses}
                />
              </ThemedView>
            );
          })}
        </View>
      </View>

      <QuickActions />

      <View style={styles.section}>
        <ThemedText type="subtitle" accessibilityRole="header">
          Próximos compromissos
        </ThemedText>
        <ThemedView type="backgroundElement" style={styles.list}>
          {data.commitments.length === 0 && (
            <ThemedText style={styles.empty}>Nenhum compromisso previsto.</ThemedText>
          )}
          {data.commitments.map((item, index) => (
            <View
              key={item.id}
              style={[
                styles.row,
                styles.item,
                index > 0 && {
                  borderTopWidth: StyleSheet.hairlineWidth,
                  borderColor: colors.border,
                },
              ]}>
              <View style={styles.details}>
                <ThemedText style={styles.description}>{item.description}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {dueDate.format(item.expectedDate)}
                </ThemedText>
              </View>
              <Amount visible={visible} value={item.amount} />
            </View>
          ))}
        </ThemedView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: Spacing.three, paddingBottom: Spacing.five, gap: Spacing.four },
  section: { gap: Spacing.two + Spacing.one },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  touch: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  balance: {
    borderRadius: Radius.xl,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.four,
  },
  amount: { fontWeight: 700, fontVariant: ['tabular-nums'], maxWidth: '100%' },
  divider: { height: 1, opacity: 0.25, marginVertical: Spacing.three },
  summary: {
    flexBasis: 150,
    flexGrow: 1,
    padding: Spacing.three,
    gap: Spacing.two,
    borderRadius: Radius.lg,
  },
  label: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: Spacing.one },
  list: { paddingHorizontal: Spacing.three, borderRadius: Radius.lg },
  item: { paddingVertical: Spacing.three },
  details: { flexGrow: 1, flexBasis: 144, gap: Spacing.one },
  description: { fontWeight: 600 },
  empty: { paddingVertical: Spacing.three },
});
