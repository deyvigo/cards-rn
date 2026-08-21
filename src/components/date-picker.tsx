import Entypo from '@react-native-vector-icons/entypo'
import dayjs, { Dayjs } from 'dayjs'
import 'dayjs/locale/es'
import { useState } from 'react'
import { Modal, Pressable, StyleSheet, View } from 'react-native'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { BodyFont, HeadingFont } from '@/constants/theme'
import { useTheme } from '@/hooks/use-theme'

dayjs.locale('es')

const TODAY = dayjs()
const WEEKDAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']

interface DatePickerProps {
  value: Date | null
  onChange: (date: Date) => void
  visible: boolean
  setVisible: (x: boolean) => void
  onSave?: (date: Date) => void
}
export const DatePicker = ({ value, onChange, visible, setVisible, onSave }: DatePickerProps) => {
  const theme = useTheme()

  const [selected, setSelected] = useState<Dayjs>(() => (value ? dayjs(value) : TODAY))
  const [viewMonth, setViewMonth] = useState<Dayjs>(() => (value ? dayjs(value) : TODAY))

  // Reset the picker to the current `value` each time it opens (adjusting state
  // during render, not in an effect, so it takes effect before the first paint).
  const [wasVisible, setWasVisible] = useState(visible)
  if (visible !== wasVisible) {
    setWasVisible(visible)
    if (visible) {
      const base = value ? dayjs(value) : TODAY
      setSelected(base)
      setViewMonth(base)
    }
  }

  const onConfirm = () => {
    const date = selected.toDate()
    onChange(date)
    onSave?.(date)
    setVisible(false)
  }

  const startOfMonth = viewMonth.startOf('month')
  const leadingBlanks = (startOfMonth.day() + 6) % 7
  const cells: (Dayjs | null)[] = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: viewMonth.daysInMonth() }, (_, i) => startOfMonth.add(i, 'day')),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const monthLabel = viewMonth.format('MMMM YYYY')

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={() => setVisible(false)} />
        <ThemedView type="backgroundElement" style={styles.card}>
          <View style={styles.header}>
            <Pressable style={styles.navButton} onPress={() => setViewMonth(m => m.subtract(1, 'month'))}>
              <Entypo name="chevron-left" size={18} color={theme.textSecondary} />
            </Pressable>
            <ThemedText style={styles.monthLabel}>{monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)}</ThemedText>
            <Pressable style={styles.navButton} onPress={() => setViewMonth(m => m.add(1, 'month'))}>
              <Entypo name="chevron-right" size={18} color={theme.textSecondary} />
            </Pressable>
          </View>

          <View style={styles.weekRow}>
            {WEEKDAYS.map(day => (
              <ThemedText key={day} themeColor="textSecondary" style={styles.weekDay}>
                {day}
              </ThemedText>
            ))}
          </View>

          <View style={styles.grid}>
            {cells.map((cell, index) => {
              if (!cell) {
                return <View key={index} style={styles.dayCell} />
              }

              const isSelected = cell.isSame(selected, 'day')
              const isToday = cell.isSame(TODAY, 'day')
              const isDisabled = cell.isBefore(TODAY, 'day')

              return (
                <Pressable key={index} style={styles.dayCell} disabled={isDisabled} onPress={() => setSelected(cell)}>
                  <View
                    style={[
                      styles.dayCircle,
                      isSelected && { backgroundColor: theme.primary },
                      !isSelected && isToday && { borderWidth: 1, borderColor: theme.primary },
                    ]}
                  >
                    <ThemedText
                      style={[
                        styles.dayLabel,
                        { color: isSelected ? theme.primaryText : theme.text },
                        isDisabled && styles.dayLabelDisabled,
                      ]}
                    >
                      {cell.date()}
                    </ThemedText>
                  </View>
                </Pressable>
              )
            })}
          </View>

          <View style={styles.actionButtons}>
            <Pressable style={styles.cancelButton} onPress={() => setVisible(false)}>
              <ThemedText themeColor="textSecondary" style={styles.textButton}>
                Cancelar
              </ThemedText>
            </Pressable>
            <Pressable style={[styles.saveButton, { backgroundColor: theme.primary }]} onPress={onConfirm}>
              <ThemedText style={styles.textButton} themeColor="primaryText">
                Guardar
              </ThemedText>
            </Pressable>
          </View>
        </ThemedView>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.55)',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 28,
    padding: 22,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navButton: {
    width: 32,
    height: 32,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthLabel: {
    flex: 1,
    textAlign: 'center',
    fontFamily: HeadingFont,
    fontSize: 18,
    lineHeight: 22,
  },
  weekRow: {
    flexDirection: 'row',
  },
  weekDay: {
    flexBasis: '14.28%',
    textAlign: 'center',
    fontFamily: BodyFont.semiBold,
    fontSize: 11,
    opacity: 0.6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    flexBasis: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircle: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayLabel: {
    fontFamily: BodyFont.medium,
    fontSize: 14,
  },
  dayLabelDisabled: {
    opacity: 0.3,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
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
