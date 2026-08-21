import Entypo from '@react-native-vector-icons/entypo'
import { useEffect, useState } from 'react'
import { Animated, Easing, Pressable, StyleSheet, View, useAnimatedValue } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { BottomModal } from '@/components/bottom-modal'
import { ThemedText } from '@/components/themed-text'
import { ThemedTextInput } from '@/components/themed-text-input'
import { ThemedView } from '@/components/themed-view'
import { QuickMovement } from '@/components/ui/quick-movement'
import { quickMovements } from '@/constants/movements'
import { BodyFont, HeadingFont } from '@/constants/theme'
import { useCardContext } from '@/context/card-context'
import { useCardMutations } from '@/hooks/use-cards'
import { useCreateMovement } from '@/hooks/use-movements'
import { useTheme } from '@/hooks/use-theme'

const TYPE_BUTTON_WIDTH = 62
const TYPE_BUTTON_GAP = 10

export const AddMovementButton = () => {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState('')
  const [type, setType] = useState<'expense' | 'income'>('expense')

  const { bottom } = useSafeAreaInsets()
  const theme = useTheme()
  const { createMovement } = useCreateMovement()
  const { adjustCardAmount } = useCardMutations()
  const { id } = useCardContext()

  const sliderOffset = TYPE_BUTTON_WIDTH + TYPE_BUTTON_GAP
  const sliderTranslate = useAnimatedValue(type === 'income' ? sliderOffset : 0)

  useEffect(() => {
    Animated.timing(sliderTranslate, {
      toValue: type === 'income' ? sliderOffset : 0,
      duration: 200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start()
  }, [type])

  const onPick = (quickAmount: number, quickType: 'expense' | 'income') => {
    setAmount(quickAmount.toFixed(2))
    setType(quickType)
  }

  const onSave = () => {
    if (!amount) {
      return
    }

    createMovement({
      cardId: id,
      amount: parseFloat(amount.replace(',', '.')), // just in case, replace comma with dot
      type,
    })

    adjustCardAmount(id, parseFloat(amount.replace(',', '.')), type)

    setAmount('')
    setType('expense')

    setOpen(false)
  }

  const activeTone =
    type === 'income' ? { bg: theme.primary, fg: theme.primaryText } : { bg: theme.secondary, fg: theme.secondaryText }
  const saveLabel = type === 'income' ? 'Guardar recarga' : 'Guardar gasto'

  return (
    <>
      <Pressable
        style={[styles.fab, { bottom: bottom + 16, backgroundColor: theme.secondary }, open && styles.fabHidden]}
        pointerEvents={open ? 'none' : 'auto'}
        onPress={() => setOpen(true)}
      >
        <Entypo name="plus" size={20} color={theme.secondaryText} />
        <ThemedText style={styles.fabLabel} themeColor="secondaryText">
          Anotar
        </ThemedText>
      </Pressable>
      <BottomModal open={open} setOpen={setOpen}>
        <ThemedView type="transparent" style={styles.sheet}>
          <ThemedText style={styles.title}>Nuevo movimiento</ThemedText>

          <View style={styles.quickMovements}>
            {quickMovements.map(item => (
              <QuickMovement
                key={`${item.type}-${item.amount}`}
                amount={item.amount}
                type={item.type}
                selected={amount === item.amount.toFixed(2) && type === item.type}
                onPress={() => onPick(item.amount, item.type)}
              />
            ))}
          </View>

          <ThemedView type="transparent" style={styles.form}>
            <ThemedTextInput
              containerStyle={styles.amountField}
              style={styles.amountInput}
              placeholder="Cantidad"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />
            <View style={styles.typeToggle}>
              <Animated.View
                style={[
                  styles.typeSlider,
                  {
                    width: TYPE_BUTTON_WIDTH,
                    backgroundColor: type === 'income' ? theme.primary : theme.secondary,
                    transform: [{ translateX: sliderTranslate }],
                  },
                ]}
              />
              <Pressable style={styles.typeButton} onPress={() => setType('expense')}>
                <Entypo
                  name="chevron-down"
                  size={22}
                  color={type === 'expense' ? theme.secondaryText : theme.textSecondary}
                />
              </Pressable>
              <Pressable style={styles.typeButton} onPress={() => setType('income')}>
                <Entypo
                  name="chevron-up"
                  size={22}
                  color={type === 'income' ? theme.primaryText : theme.textSecondary}
                />
              </Pressable>
            </View>
          </ThemedView>

          <ThemedView type="transparent" style={styles.actionButtons}>
            <Pressable style={styles.cancelButton} onPress={() => setOpen(false)}>
              <ThemedText themeColor="textSecondary" style={styles.textButton}>
                Cancelar
              </ThemedText>
            </Pressable>
            <Pressable style={[styles.saveButton, { backgroundColor: activeTone.bg }]} onPress={onSave}>
              <ThemedText style={[styles.textButton, { color: activeTone.fg }]}>{saveLabel}</ThemedText>
            </Pressable>
          </ThemedView>
        </ThemedView>
      </BottomModal>
    </>
  )
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 16,
    height: 56,
    paddingHorizontal: 24,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  fabHidden: {
    opacity: 0,
  },
  fabLabel: {
    fontFamily: BodyFont.semiBold,
    fontSize: 15,
  },
  sheet: {
    gap: 22,
  },
  title: {
    fontFamily: HeadingFont,
    fontSize: 22,
    lineHeight: 27,
  },
  quickMovements: {
    flexDirection: 'row',
    gap: 9,
  },
  form: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'stretch',
  },
  amountField: {
    flex: 1,
  },
  amountInput: {
    fontFamily: BodyFont.semiBold,
  },
  typeToggle: {
    flexDirection: 'row',
    gap: TYPE_BUTTON_GAP,
  },
  typeSlider: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 26,
  },
  typeButton: {
    width: TYPE_BUTTON_WIDTH,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelButton: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textButton: {
    fontFamily: BodyFont.semiBold,
    fontSize: 15,
  },
})
