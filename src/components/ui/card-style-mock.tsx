import dayjs from 'dayjs'
import { LinearGradient } from 'expo-linear-gradient'
import { Pressable, StyleSheet, View } from 'react-native'

import { ThemedText } from '@/components/themed-text'
import { FARE_AMOUNT } from '@/constants/movements'
import { BodyFont, HeadingFont } from '@/constants/theme'
import { useCardContext } from '@/context/card-context'
import { useCardMutations } from '@/hooks/use-cards'
import { useTheme } from '@/hooks/use-theme'

const PREVIEW_AMOUNT = 100

export interface CardStyleMockProps {
  id: number
  backgroundColor?: string
  backgroundGradient?: boolean
  backgroundGradientColors?: readonly [string, string, ...string[]]
  textColor?: string
  itemWidth?: number
  setStyleSheetVisible?: (visible: boolean) => void
}
export const CardStyleMock = ({ id, itemWidth, setStyleSheetVisible, ...props }: CardStyleMockProps) => {
  const theme = useTheme()
  const { id: cardId } = useCardContext()
  const { updateCardStyle } = useCardMutations()

  const textColor = props.textColor ?? theme.primaryText
  const trips = Math.floor(PREVIEW_AMOUNT / FARE_AMOUNT)

  const handlePickNewStyle = () => {
    updateCardStyle(cardId, id)
    setStyleSheetVisible?.(false)
  }

  return (
    <Pressable
      style={[styles.card, { width: itemWidth, backgroundColor: props.backgroundColor ?? theme.secondary }]}
      onPress={handlePickNewStyle}
    >
      {props.backgroundGradient && (
        <LinearGradient
          colors={props.backgroundGradientColors ?? ['#c2410C', '#eab308']}
          style={{ position: 'absolute', inset: 0 }}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
      )}
      <View style={styles.topRow}>
        <View style={[styles.pill, { backgroundColor: `${textColor}24` }]}>
          <ThemedText style={[styles.pillText, { color: textColor }]}>
            {`Vence ${dayjs().format('DD/MM/YY')}`}
          </ThemedText>
        </View>
      </View>
      <View>
        <ThemedText style={[styles.saldoLabel, { color: textColor }]}>SALDO</ThemedText>
        <ThemedText style={[styles.amount, { color: textColor }]}>{`S/. ${PREVIEW_AMOUNT.toFixed(2)}`}</ThemedText>
        <ThemedText style={[styles.trips, { color: textColor }]}>
          {`≈ ${trips} viajes de S/. ${FARE_AMOUNT.toFixed(2)}`}
        </ThemedText>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    height: 200,
    borderRadius: 28,
    padding: 20,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  pillText: {
    fontFamily: BodyFont.medium,
    fontSize: 12,
  },
  saldoLabel: {
    fontFamily: BodyFont.medium,
    fontSize: 11,
    letterSpacing: 1,
    opacity: 0.6,
  },
  amount: {
    fontFamily: HeadingFont,
    fontSize: 40,
    lineHeight: 46,
    marginTop: 2,
  },
  trips: {
    fontFamily: BodyFont.medium,
    fontSize: 12.5,
    opacity: 0.66,
    marginTop: 6,
  },
})
