import { useState } from 'react'
import { StyleSheet } from 'react-native'

import { BottomModal } from '@/components/bottom-modal'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { CardStyleCarousel } from '@/components/ui/card-style-carousel'
import { cardStyles } from '@/constants/card-styles'
import { HeadingFont } from '@/constants/theme'

interface ChangeCardStyleProps {
  visible: boolean
  setStyleSheetVisible: (x: boolean) => void
}
export const ChangeCardStyle = ({ visible, setStyleSheetVisible }: ChangeCardStyleProps) => {
  const [, setActiveThemeIndex] = useState(0)
  return (
    <BottomModal open={visible} setOpen={setStyleSheetVisible}>
      <ThemedView type="transparent" style={styles.sheet}>
        <ThemedText style={styles.title}>Elige un estilo</ThemedText>
        <CardStyleCarousel
          data={cardStyles}
          onActiveIndexChange={setActiveThemeIndex}
          setStyleSheetVisible={setStyleSheetVisible}
        />
      </ThemedView>
    </BottomModal>
  )
}

const styles = StyleSheet.create({
  sheet: {
    gap: 16,
  },
  title: {
    fontFamily: HeadingFont,
    fontSize: 22,
    lineHeight: 27,
    paddingHorizontal: 16,
  },
})
