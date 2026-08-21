import { useRef, useState } from 'react'
import { FlatList, LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native'

import { ThemedView } from '@/components/themed-view'
import { AddCard } from '@/components/ui/add-card'
import { Card, CardItem } from '@/components/ui/card'

const ITEM_SPACING = 8
const SIDE_PADDING = 16
const ACTIVATION_THRESHOLD = 0.55

interface CardCarouselProps {
  data: CardItem[]
  onActiveIndexChange?: (index: number) => void
}
export const CardCarousel = ({ data, onActiveIndexChange }: CardCarouselProps) => {
  const [containerWidth, setContainerWidth] = useState(0)

  const listRef = useRef<FlatList>(null)
  const lastReportedIndex = useRef(0)

  const onLayout = (e: LayoutChangeEvent) => {
    setContainerWidth(e.nativeEvent.layout.width)
  }

  const itemWidth = containerWidth - SIDE_PADDING * 2
  const step = itemWidth + ITEM_SPACING

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (step <= 0) return

    const offsetX = e.nativeEvent.contentOffset.x
    const baseIndex = Math.floor(offsetX / step)
    const progress = (offsetX - baseIndex * step) / step

    // Si superó el 55% hacia la siguiente, ya cuenta como activa esa; si no, sigue siendo la actual
    const candidateIndex = progress >= ACTIVATION_THRESHOLD ? baseIndex + 1 : baseIndex
    const clampedIndex = Math.min(Math.max(candidateIndex, 0), data.length)

    if (clampedIndex !== lastReportedIndex.current) {
      lastReportedIndex.current = clampedIndex
      onActiveIndexChange?.(clampedIndex)
    }
  }

  return (
    <ThemedView onLayout={onLayout}>
      {containerWidth > 0 && (
        <FlatList
          ref={listRef}
          data={data}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={itemWidth + ITEM_SPACING}
          decelerationRate="fast"
          disableIntervalMomentum
          snapToAlignment="start"
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{ paddingHorizontal: SIDE_PADDING, gap: ITEM_SPACING }}
          keyExtractor={(item: CardItem) => item.id}
          renderItem={({ item }: { item: CardItem }) => <Card {...item} itemWidth={itemWidth} />}
          ListFooterComponent={<AddCard width={itemWidth} />}
        />
      )}
    </ThemedView>
  )
}
