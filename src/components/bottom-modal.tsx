import { ReactNode, useEffect, useId, useRef, useState } from 'react'
import { Animated, Dimensions, Easing, Keyboard, KeyboardEvent, Platform, Pressable, StyleSheet } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { ThemedView } from '@/components/themed-view'
import { usePortal } from '@/context/portal-context'

interface BottomModalProps {
  open: boolean
  setOpen: (x: boolean) => void
  children?: ReactNode
}

const SCREEN_HEIGHT = Dimensions.get('window').height

export const BottomModal = ({ open, setOpen, children }: BottomModalProps) => {
  const [modalVisible, setModalVisible] = useState(open)

  const id = useId()
  const { mount, unmount } = usePortal()
  const { bottom } = useSafeAreaInsets()

  const overlayOpacity = useRef(new Animated.Value(0)).current
  const sheetTranslateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current
  const keyboardOffset = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide'

    const animateKeyboard = (toValue: number, duration?: number) => {
      Animated.timing(keyboardOffset, {
        toValue,
        duration: duration ?? 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start()
    }

    const showSub = Keyboard.addListener(showEvent, (e: KeyboardEvent) => {
      animateKeyboard(-e.endCoordinates.height, Platform.OS === 'ios' ? e.duration : undefined)
    })
    const hideSub = Keyboard.addListener(hideEvent, (e: KeyboardEvent) => {
      animateKeyboard(0, Platform.OS === 'ios' ? e.duration : undefined)
    })

    return () => {
      showSub.remove()
      hideSub.remove()
    }
  }, [])

  useEffect(() => {
    if (open) {
      setModalVisible(true)
      Animated.parallel([
        Animated.timing(overlayOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
        Animated.timing(sheetTranslateY, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.exp),
          useNativeDriver: true,
        }),
      ]).start()
    } else {
      Animated.parallel([
        Animated.timing(overlayOpacity, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(sheetTranslateY, { toValue: SCREEN_HEIGHT, duration: 500, useNativeDriver: true }),
      ]).start(({ finished }) => {
        if (finished) setModalVisible(false)
      })
    }
  }, [open])

  useEffect(() => {
    if (!modalVisible) {
      unmount(id)
      return
    }

    mount(
      id,
      <>
        <Pressable style={styles.overlayContainer} onPress={() => setOpen(false)}>
          <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]} />
        </Pressable>
        <Animated.View
          style={[
            styles.sheetContainer,
            { transform: [{ translateY: Animated.add(sheetTranslateY, keyboardOffset) }] },
          ]}
          pointerEvents="box-none"
        >
          <ThemedView type="backgroundElement" style={[styles.sheet, { paddingBottom: 24 + bottom }]}>
            {children}
          </ThemedView>
        </Animated.View>
      </>,
    )
  }, [modalVisible, children, bottom])

  useEffect(() => () => unmount(id), [])

  return null
}

const styles = StyleSheet.create({
  overlayContainer: {
    ...StyleSheet.absoluteFill,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheetContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: '70%',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 24,
  },
})
