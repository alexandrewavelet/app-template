// Generated from the database schema. Do not edit by hand:
// regenerate with `npm run db:types` after each migration (requires `npx supabase link` to the DEV project).
// This initial version matches supabase/migrations/20261201000000_create_notes.sql.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      notes: {
        Row: {
          body: string
          created_at: string
          id: string
          owner_id: string
          title: string
        }
        Insert: {
          body?: string
          created_at?: string
          id?: string
          owner_id: string
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          owner_id?: string
          title?: string
        }
        Relationships: []
      }
    }
    Views: { [_ in never]: never }
    Functions: { [_ in never]: never }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
  }
}
