import Entypo from '@react-native-vector-icons/entypo'
import dayjs from 'dayjs'
import { StyleSheet, View } from 'react-native'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { BodyFont } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'

interface MovementProps {
  date: string
  amount: number
  type: 'income' | 'expense'
  balance: number
}
export const Movement = ({ date, amount, type, balance }: MovementProps) => {
  const theme = useTheme()

  const tone = type === 'income' ? theme.primary : theme.secondary
  const amountColor = type === 'income' ? theme.primary : theme.text
  const dateLabel = `${dayjs(date).format('DD/MM · HH:mm')}${type === 'income' ? ' · Recarga' : ''}`

  return (
    <ThemedView type="backgroundElement" style={[styles.container, { borderColor: theme.divider }]}>
      <View style={[styles.iconWrapper, { backgroundColor: `${tone}26` }]}>
        <Entypo name={type === 'expense' ? 'chevron-down' : 'chevron-up'} size={17} color={tone} />
      </View>
      <View style={styles.main}>
        <ThemedText style={[styles.amount, { color: amountColor }]}>{`S/. ${amount.toFixed(2)}`}</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.date}>
          {dateLabel}
        </ThemedText>
      </View>
      <ThemedText themeColor="textSecondary" style={styles.balance}>{`S/. ${balance.toFixed(2)}`}</ThemedText>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 15,
    borderRadius: 22,
    borderWidth: 1,
  },
  iconWrapper: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  main: {
    flex: 1,
  },
  amount: {
    fontFamily: BodyFont.semiBold,
    fontSize: 16,
  },
  date: {
    fontFamily: BodyFont.medium,
    fontSize: 12.5,
    marginTop: 3,
  },
  balance: {
    fontFamily: BodyFont.medium,
    fontSize: 12.5,
  },
})
