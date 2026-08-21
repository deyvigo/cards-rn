import { eq, sql } from 'drizzle-orm'
import { useLiveQuery } from 'drizzle-orm/expo-sqlite'
import { randomUUID } from 'expo-crypto'

import { db } from '@/db/client'
import { cards, NewCardModel } from '@/db/schema'

export const useCards = () => {
  const { data, error, updatedAt } = useLiveQuery(db.select().from(cards))

  return {
    cards: data ?? [],
    error,
    updatedAt,
  }
}

export const useCardMutations = () => {
  const createCard = async (card: Omit<NewCardModel, 'id' | 'createdAt'>) => {
    const newCard: NewCardModel = {
      id: randomUUID(),
      ...card,
    }
    await db.insert(cards).values(newCard)
    return newCard
  }

  const adjustCardAmount = async (id: string, amount: number, type: 'income' | 'expense') => {
    const delta = type === 'income' ? amount : -amount
    await db
      .update(cards)
      .set({ amount: sql`${cards.amount} + ${delta}` })
      .where(eq(cards.id, id))
  }

  const updateCardDueDate = async (id: string, dueDate: string) => {
    await db.update(cards).set({ dueDate: dueDate }).where(eq(cards.id, id))
  }

  const updateCardStyle = async (id: string, styleId: number) => {
    await db.update(cards).set({ styleId: styleId }).where(eq(cards.id, id))
  }

  return {
    createCard,
    adjustCardAmount,
    updateCardDueDate,
    updateCardStyle,
  }
}
