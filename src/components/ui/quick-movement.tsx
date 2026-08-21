import Entypo from '@react-native-vector-icons/entypo'
import { Pressable, StyleSheet } from 'react-native'

import { ThemedText } from '@/components/themed-text'
import { QuickMovementModel } from '@/constants/movements'
import { BodyFont } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'

type QuickMovementProps = QuickMovementModel & {
  selected: boolean
  onPress: () => void
}
export const QuickMovement = ({ amount, type, selected, onPress }: QuickMovementProps) => {
  const theme = useTheme()

  const tone = type === 'income' ? { bg: theme.primary, fg: theme.primaryText } : { bg: theme.secondary, fg: theme.secondaryText }
  const bg = selected ? tone.bg : 'transparent'
  const fg = selected ? tone.fg : theme.text
  const borderColor = selected ? 'transparent' : theme.divider

  return (
    <Pressable style={[styles.container, { backgroundColor: bg, borderColor }]} onPress={onPress}>
      <ThemedText style={[styles.label, { color: fg }]}>{`S/. ${amount.toFixed(2)}`}</ThemedText>
      <Entypo name={type === 'expense' ? 'chevron-down' : 'chevron-up'} size={16} color={fg} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 16,
    borderRadius: 999,
    borderWidth: 1,
  },
  label: {
    fontFamily: BodyFont.semiBold,
    fontSize: 15,
  },
})
