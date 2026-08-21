import { desc, eq } from 'drizzle-orm'
import { useLiveQuery } from 'drizzle-orm/expo-sqlite'
import { randomUUID } from 'expo-crypto'

import { db } from '@/db/client'
import { movements, NewMovementModel } from '@/db/schema'

export const useMovementsByCardId = (id: string) => {
  const { data, error, updatedAt } = useLiveQuery(
    db.select().from(movements).where(eq(movements.cardId, id)).orderBy(desc(movements.createdAt)),
    [id],
  )

  return {
    movements: data ?? [],
    error,
    updatedAt,
  }
}

export const useCreateMovement = () => {
  const createMovement = async (movement: Omit<NewMovementModel, 'id' | 'createdAt'>) => {
    const newMovement: NewMovementModel = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      ...movement,
    }
    await db.insert(movements).values(newMovement)
    return newMovement
  }

  return {
    createMovement,
  }
}
