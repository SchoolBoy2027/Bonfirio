/**
 * BonFirio model: Expense
 * PostgreSQL table: expenses
 *
 * SQL reference (run in Supabase SQL Editor, 
              not in React Native):
 *
 * CREATE TABLE expenses (
 *     expense_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 *     event_id BIGINT NOT NULL REFERENCES events(event_id),
 *     description VARCHAR(255) NOT NULL,
 *     amount NUMERIC(12,2) NOT NULL,
 *     paid_by UUID NOT NULL REFERENCES users(user_id),
 *     split_type VARCHAR(20) DEFAULT 'Equal',
 *     created_at TIMESTAMPTZ DEFAULT NOW(),
 *     CHECK (amount >= 0),
 *     CHECK (split_type IN ('Assigned', 
              'Equal', 
              'Custom'))
 * );
 *
 * Note: Database constraints, 
              authentication, 
              and RLS must be enforced server-side.
 */

export const ExpenseModel = {
  expense_id: {
              type: "number", 
              label: "Expense ID", 
              required: false, 
              editable: false, 
              rule: "integer" 
              },                        
  event_id: {
              type: "number", 
              label: "Event ID", 
              required: true, 
              editable: false, 
              rule: "integer" 
            },                        
  description: {
              type: "text", 
              label: "Description", 
              required: true, 
              editable: true, 
              maxLength: 255 
            },                        
  amount: {
          type: "number", 
          label: "Amount", 
          required: true, 
          editable: true, 
          rule: "money" 
          },                        
  paid_by: {
            type: "text", 
            label: "Paid By", 
            required: true, 
            editable: false, 
            rule: "uuid" 
          },                        
  created_at: {
              type: "datetime", 
              label: "Date", 
              required: true, 
              editable: false 
              },                        
};

export type ExpenseFormValues = Partial<Record<keyof typeof ExpenseModel, 
              string | number | boolean | null>>;
