import dayjs from 'dayjs'
import { useMemo } from 'react'
import { SectionList, StyleSheet } from 'react-native'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { Movement } from '@/components/ui/movement'
import { BodyFont } from '@/constants/theme'
import { useCards } from '@/hooks/use-cards'
import { useMovementsByCardId } from '@/hooks/use-movements'

import { useCardContext } from '@/context/card-context'
import 'dayjs/locale/es'
dayjs.locale('es')

interface MovementItem {
  id: string
  amount: number
  date: string
  type: 'expense' | 'income'
  balance: number
}

interface MovementSection {
  title: string
  data: MovementItem[]
}

export const MovementCarousel = () => {
  const { id } = useCardContext()
  const { movements } = useMovementsByCardId(id)
  const { cards } = useCards()

  const cardBalance = cards.find(c => c.id === id)?.amount ?? 0

  const sections = useMemo<MovementSection[]>(() => {
    const groups = new Map<string, MovementItem[]>()

    // `movements` is ordered newest-first, matching the card's current balance;
    // walk it forward and undo each movement to get the balance it left behind.
    let runningBalance = cardBalance
    for (const m of movements) {
      const type = m.type as 'expense' | 'income'
      const key = dayjs(m.createdAt).format('MMMM YYYY')
      if (!groups.has(key)) {
        groups.set(key, [])
      }
      groups.get(key)?.push({ id: m.id, amount: m.amount, date: m.createdAt, type, balance: runningBalance })
      runningBalance = type === 'income' ? runningBalance - m.amount : runningBalance + m.amount
    }

    return Array.from(groups.entries()).map(([title, data]) => ({
      title: title.charAt(0).toUpperCase() + title.slice(1),
      data,
    }))
  }, [movements, cardBalance])

  return movements.length > 0 ? (
    <SectionList
      sections={sections}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
      keyExtractor={item => item.id}
      renderSectionHeader={({ section }) => <ThemedText style={styles.sectionTitle}>{section.title}</ThemedText>}
      renderItem={({ item }) => (
        <Movement date={item.date} amount={item.amount} type={item.type} balance={item.balance} />
      )}
      ListFooterComponent={<ThemedView type="transparent" style={styles.footer} />}
    />
  ) : (
    <ThemedText style={styles.alternativeText}>No hay movimientos todavía</ThemedText>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 9,
  },
  sectionTitle: {
    fontFamily: BodyFont.semiBold,
    fontSize: 12.5,
    marginBottom: 4,
    paddingLeft: 4,
    opacity: 0.45,
  },
  alternativeText: {
    fontFamily: BodyFont.regular,
    fontSize: 12,
    textAlign: 'center',
  },
  footer: {
    height: 10,
  },
})
