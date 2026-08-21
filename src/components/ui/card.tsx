import dayjs from 'dayjs'
import { useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'

import { DatePicker } from '@/components/date-picker'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { ChangeCardStyle } from '@/components/ui/change-card-style'
import { cardStyles } from '@/constants/card-styles'
import { FARE_AMOUNT } from '@/constants/movements'
import { BodyFont, HeadingFont } from '@/constants/theme'
import { useCardMutations } from '@/hooks/use-cards'
import { useTheme } from '@/hooks/use-theme'
import { LinearGradient } from 'expo-linear-gradient'

export interface CardItem {
  id: string
  date: string
  amount: number
  styleId: number
  itemWidth?: number
}
export const Card = ({ id, date, amount, itemWidth, styleId }: CardItem) => {
  const [visible, setVisible] = useState(false)
  const [styleVisible, setStyleVisible] = useState(false)
  const [dueDate, setDueDate] = useState<Date | null>(new Date(date))

  const theme = useTheme()
  const { updateCardDueDate } = useCardMutations()

  const cardStyle = cardStyles.find(style => style.id === styleId) ?? cardStyles[0]
  const textColor = cardStyle.textColor ?? theme.primaryText
  const trips = Math.floor(amount / FARE_AMOUNT)

  const onPickNewDate = (newDate: Date) => {
    const dueDate = newDate.toISOString()
    updateCardDueDate(id, dueDate)
  }

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => setStyleVisible(true))
    .runOnJS(true)

  return (
    <GestureDetector gesture={doubleTap}>
      <ThemedView
        style={[styles.card, { width: itemWidth, backgroundColor: cardStyle.backgroundColor ?? theme.secondary }]}
      >
        {cardStyle.backgroundGradient && (
          <LinearGradient
            colors={cardStyle.backgroundGradientColors ?? ['#DCE2BD', '#93C0A4']}
            style={{ position: 'absolute', inset: 0 }}
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
          />
        )}
        <View style={styles.topRow}>
          <Pressable
            style={[styles.pill, { backgroundColor: `${textColor}24` }]}
            onPress={() => setVisible(true)}
          >
            <ThemedText style={[styles.pillText, { color: textColor }]}>
              {`Vence ${dayjs(date).format('DD/MM/YY')}`}
            </ThemedText>
          </Pressable>
        </View>
        <View>
          <ThemedText style={[styles.saldoLabel, { color: textColor }]}>SALDO</ThemedText>
          <ThemedText style={[styles.amount, { color: textColor }]}>{`S/. ${amount.toFixed(2)}`}</ThemedText>
          {trips > 0 && (
            <ThemedText style={[styles.trips, { color: textColor }]}>
              {`≈ ${trips} ${trips === 1 ? 'viaje' : 'viajes'} de S/. ${FARE_AMOUNT.toFixed(2)}`}
            </ThemedText>
          )}
        </View>
        <DatePicker
          visible={visible}
          setVisible={setVisible}
          value={new Date(date)}
          onChange={setDueDate}
          onSave={onPickNewDate}
        />
        <ChangeCardStyle visible={styleVisible} setStyleSheetVisible={setStyleVisible} />
      </ThemedView>
    </GestureDetector>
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
