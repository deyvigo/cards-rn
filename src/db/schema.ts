import { relations } from 'drizzle-orm'
import { integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const cards = sqliteTable('cards', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  amount: real('amount').notNull().default(0),
  dueDate: text('dueDate').notNull(),
  styleId: integer('style_id').notNull().default(1),
  createdAt: text('created_at')
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
})

export const movements = sqliteTable('movements', {
  id: text('id').primaryKey(),
  amount: real('amount').notNull(),
  type: text('type').notNull(), // 'expense' | 'income'
  createdAt: text('created_at')
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
  cardId: text('card_id')
    .notNull()
    .references(() => cards.id, { onDelete: 'cascade' }),
})

export const cardRelations = relations(cards, ({ many }) => ({
  movements: many(movements),
}))

export const movementsRelations = relations(movements, ({ one }) => ({
  card: one(cards, {
    fields: [movements.cardId],
    references: [cards.id],
  }),
}))

export type CardModel = typeof cards.$inferSelect
export type NewCardModel = typeof cards.$inferInsert
export type MovementModel = typeof movements.$inferSelect
export type NewMovementModel = typeof movements.$inferInsert
