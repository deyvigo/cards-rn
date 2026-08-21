import { LinearGradient } from 'expo-linear-gradient'
import { useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { AddMovementButton } from '@/components/ui/add-movement-button'
import { CardItem } from '@/components/ui/card'
import { CardCarousel } from '@/components/ui/card-carousel'
import { MovementCarousel } from '@/components/ui/movement-carousel'
import { BodyFont, HeadingFont } from '@/constants/theme'
import { useCardContext } from '@/context/card-context'
import { useCards } from '@/hooks/use-cards'
import { useTheme } from '@/hooks/use-theme'

export default function HomeScreen() {
  const [activeIndex, setActiveIndex] = useState(0)

  const { top } = useSafeAreaInsets()
  const theme = useTheme()
  const { cards } = useCards()
  const { setId } = useCardContext()

  const cardItems: CardItem[] = cards.map(card => ({
    id: card.id,
    date: card.dueDate?.toString(),
    amount: card.amount,
    styleId: card.styleId,
  }))
  const title = activeIndex < cardItems.length ? cards[activeIndex].name : 'Agregar tarjeta'

  useEffect(() => {
    if (cardItems.length > 0 && activeIndex < cardItems.length) {
      setId(cardItems[activeIndex].id)
    }
  }, [cardItems.length])

  const handleActiveIndexChange = (index: number) => {
    setActiveIndex(index)
    if (index < cardItems.length) {
      setId(cards[index].id)
    }
  }

  return (
    <ThemedView style={[styles.container, { paddingTop: top + 16 }]}>
      <ThemedView style={styles.cardSection}>
        <ThemedView type="transparent" style={styles.headerRow}>
          <ThemedText style={styles.cardName}>{title}</ThemedText>
          {cardItems.length > 1 && (
            <View style={styles.dots}>
              {cardItems.map((item, index) => (
                <View
                  key={item.id}
                  style={[
                    styles.dot,
                    {
                      width: index === activeIndex ? 18 : 6,
                      backgroundColor: index === activeIndex ? theme.primary : `${theme.text}47`,
                    },
                  ]}
                />
              ))}
            </View>
          )}
        </ThemedView>
        <ThemedView type="transparent">
          <CardCarousel data={cardItems} onActiveIndexChange={handleActiveIndexChange} />
        </ThemedView>
      </ThemedView>
      <ThemedView style={styles.movementSection} type="transparent">
        <ThemedText style={styles.movementTitle}>Movimientos</ThemedText>
        {activeIndex >= cardItems.length ? (
          <ThemedText style={styles.movementAlternativeText}>Agrega una tarjeta para ver tus movimientos</ThemedText>
        ) : (
          <MovementCarousel />
        )}
        <LinearGradient
          style={styles.bottomBlur}
          colors={[`${theme.background}00`, theme.background]}
          pointerEvents="none"
        />
      </ThemedView>
      {activeIndex < cardItems.length && <AddMovementButton />}
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'column',
    gap: 12,
  },
  cardSection: {
    width: '100%',
    display: 'flex',
    paddingHorizontal: 16,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  cardName: {
    fontFamily: HeadingFont,
    fontSize: 27,
    lineHeight: 32,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    height: 6,
    borderRadius: 999,
  },
  movementSection: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 16,
    gap: 12,
  },
  movementTitle: {
    fontFamily: HeadingFont,
    fontSize: 21,
    lineHeight: 26,
  },
  movementAlternativeText: {
    fontFamily: BodyFont.regular,
    fontSize: 12,
    textAlign: 'center',
  },
  bottomBlur: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 100,
  },
})
