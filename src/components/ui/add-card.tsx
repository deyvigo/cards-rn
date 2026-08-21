import Entypo from '@react-native-vector-icons/entypo'
import dayjs from 'dayjs'
import { useState } from 'react'
import { Pressable, StyleSheet } from 'react-native'

import { BottomModal } from '@/components/bottom-modal'
import { DatePicker } from '@/components/date-picker'
import { ThemedText } from '@/components/themed-text'
import { ThemedTextInput } from '@/components/themed-text-input'
import { ThemedView } from '@/components/themed-view'
import { BodyFont, HeadingFont } from '@/constants/theme'
import { useCardMutations } from '@/hooks/use-cards'
import { useTheme } from '@/hooks/use-theme'

interface AddCardProps {
  width: number
}
export const AddCard = ({ width }: AddCardProps) => {
  const [open, setOpen] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [dueDate, setDueDate] = useState<Date | null>(null)

  const { createCard } = useCardMutations()

  const onSave = () => {
    if (!name || !amount || !dueDate) {
      return
    }

    createCard({
      name,
      description,
      amount: parseFloat(amount.replace(',', '.')), // just in case, replace comma with dot
      dueDate: dueDate.toISOString(),
    })

    setName('')
    setDescription('')
    setAmount('')
    setDueDate(null)

    setOpen(false)
  }

  const formattedDate = dueDate ? dayjs(dueDate).format('DD/MM/YYYY') : ''

  const theme = useTheme()
  return (
    <Pressable style={[styles.addCard, { backgroundColor: theme.primary, width: width }]} onPress={() => setOpen(true)}>
      <Entypo name="plus" size={72} color={theme.primaryText} />
      <BottomModal open={open} setOpen={setOpen}>
        <ThemedView type="transparent" style={styles.sheet}>
          <ThemedText style={styles.title}>Nueva tarjeta</ThemedText>

          <ThemedTextInput placeholder="Nombre" value={name} onChangeText={setName} />
          <ThemedTextInput placeholder="Descripción" value={description} onChangeText={setDescription} />
          <ThemedTextInput placeholder="Monto inicial" keyboardType="numeric" value={amount} onChangeText={setAmount} />
          <ThemedView type="transparent">
            <ThemedTextInput
              placeholder="Fecha de vencimiento"
              editable={false}
              value={formattedDate}
              pointerEvents="none"
            />
            <Pressable style={styles.calendarIconContainer} onPress={() => setShowDatePicker(true)}>
              <Entypo name="calendar" size={22} color={theme.textSecondary} />
            </Pressable>
            <DatePicker visible={showDatePicker} setVisible={setShowDatePicker} value={dueDate} onChange={setDueDate} />
          </ThemedView>

          <ThemedView type="transparent" style={styles.actionButtons}>
            <Pressable style={styles.cancelButton} onPress={() => setOpen(false)}>
              <ThemedText themeColor="textSecondary" style={styles.textButton}>
                Cancelar
              </ThemedText>
            </Pressable>
            <Pressable style={[styles.saveButton, { backgroundColor: theme.primary }]} onPress={onSave}>
              <ThemedText style={styles.textButton} themeColor="primaryText">
                Guardar
              </ThemedText>
            </Pressable>
          </ThemedView>
        </ThemedView>
      </BottomModal>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  addCard: {
    height: 200,
    borderRadius: 28,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheet: {
    gap: 12,
  },
  title: {
    fontFamily: HeadingFont,
    fontSize: 22,
    lineHeight: 27,
    marginBottom: 6,
  },
  calendarIconContainer: {
    position: 'absolute',
    right: 20,
    top: '50%',
    transform: [{ translateY: '-50%' }],
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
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
