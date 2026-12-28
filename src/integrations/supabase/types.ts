export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activation_cycles: {
        Row: {
          completed_at: string | null
          confirmed_next_steps_count: number | null
          created_at: string
          created_tasks_count: number | null
          cycle_type: string
          dumped_items_count: number | null
          id: string
          mental_load_after: number | null
          mental_load_before: number | null
          mental_load_delta: number | null
          next_steps_count: number | null
          reviewed_items_count: number | null
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          confirmed_next_steps_count?: number | null
          created_at?: string
          created_tasks_count?: number | null
          cycle_type?: string
          dumped_items_count?: number | null
          id?: string
          mental_load_after?: number | null
          mental_load_before?: number | null
          mental_load_delta?: number | null
          next_steps_count?: number | null
          reviewed_items_count?: number | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          confirmed_next_steps_count?: number | null
          created_at?: string
          created_tasks_count?: number | null
          cycle_type?: string
          dumped_items_count?: number | null
          id?: string
          mental_load_after?: number | null
          mental_load_before?: number | null
          mental_load_delta?: number | null
          next_steps_count?: number | null
          reviewed_items_count?: number | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      activity_log: {
        Row: {
          action: string
          created_at: string
          id: string
          new_value: Json | null
          old_value: Json | null
          task_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          new_value?: Json | null
          old_value?: Json | null
          task_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          new_value?: Json | null
          old_value?: Json | null
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      analytics_events: {
        Row: {
          created_at: string
          event_name: string
          event_properties: NonNullable<Json>
          experiment_key: string | null
          experiment_variant: string | null
          id: string
          persona_segment: string | null
          route: string | null
          session_id: string | null
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          event_properties?: NonNullable<Json>
          experiment_key?: string | null
          experiment_variant?: string | null
          id?: string
          persona_segment?: string | null
          route?: string | null
          session_id?: string | null
          source?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_name?: string
          event_properties?: NonNullable<Json>
          experiment_key?: string | null
          experiment_variant?: string | null
          id?: string
          persona_segment?: string | null
          route?: string | null
          session_id?: string | null
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      areas: {
        Row: {
          archived_at: string | null
          color: string | null
          created_at: string
          display_order: number
          icon: string | null
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          color?: string | null
          created_at?: string
          display_order?: number
          icon?: string | null
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          archived_at?: string | null
          color?: string | null
          created_at?: string
          display_order?: number
          icon?: string | null
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "areas_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attachments: {
        Row: {
          created_at: string
          filename: string
          id: string
          mime_type: string | null
          size_bytes: number | null
          storage_path: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filename: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path: string
          task_id: string
        }
        Update: {
          created_at?: string
          filename?: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attachments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      capture_sessions: {
        Row: {
          created_at: string
          id: string
          source: Database["public"]["Enums"]["capture_source"]
          transcription: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          source: Database["public"]["Enums"]["capture_source"]
          transcription?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          source?: Database["public"]["Enums"]["capture_source"]
          transcription?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "capture_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dimensions: {
        Row: {
          archived_at: string | null
          area_id: string
          created_at: string
          display_order: number
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          area_id: string
          created_at?: string
          display_order?: number
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          area_id?: string
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dimensions_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
        ]
      }
      experiment_assignments: {
        Row: {
          assigned_at: string
          experiment_key: string
          id: string
          user_id: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          experiment_key: string
          id?: string
          user_id: string
          variant: string
        }
        Update: {
          assigned_at?: string
          experiment_key?: string
          id?: string
          user_id?: string
          variant?: string
        }
        Relationships: []
      }
      external_research_notes: {
        Row: {
          answer_text: string | null
          created_at: string
          decision: string | null
          evidence_type: string | null
          hypothesis_area: string | null
          id: string
          notes: string | null
          participant_label: string | null
          participant_segment: string | null
          question_key: string | null
          research_method: string
          researcher_user_id: string
          signal_strength: string | null
        }
        ComputedFields: never
        Insert: {
          answer_text?: string | null
          created_at?: string
          decision?: string | null
          evidence_type?: string | null
          hypothesis_area?: string | null
          id?: string
          notes?: string | null
          participant_label?: string | null
          participant_segment?: string | null
          question_key?: string | null
          research_method: string
          researcher_user_id?: string
          signal_strength?: string | null
        }
        Update: {
          answer_text?: string | null
          created_at?: string
          decision?: string | null
          evidence_type?: string | null
          hypothesis_area?: string | null
          id?: string
          notes?: string | null
          participant_label?: string | null
          participant_segment?: string | null
          question_key?: string | null
          research_method?: string
          researcher_user_id?: string
          signal_strength?: string | null
        }
        Relationships: []
      }
      finance_categories: {
        Row: {
          archived_at: string | null
          color: string | null
          created_at: string
          display_order: number
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          color?: string | null
          created_at?: string
          display_order?: number
          id?: string
          name: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          archived_at?: string | null
          color?: string | null
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      finance_movements: {
        Row: {
          amount: number
          category_id: string | null
          created_at: string
          id: string
          income_source_id: string | null
          kind: string
          note: string | null
          occurred_on: string
          payment_method: string | null
          recurring_charge_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category_id?: string | null
          created_at?: string
          id?: string
          income_source_id?: string | null
          kind: string
          note?: string | null
          occurred_on?: string
          payment_method?: string | null
          recurring_charge_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          amount?: number
          category_id?: string | null
          created_at?: string
          id?: string
          income_source_id?: string | null
          kind?: string
          note?: string | null
          occurred_on?: string
          payment_method?: string | null
          recurring_charge_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_movements_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "finance_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_movements_income_source_id_fkey"
            columns: ["income_source_id"]
            isOneToOne: false
            referencedRelation: "income_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_movements_recurring_charge_id_fkey"
            columns: ["recurring_charge_id"]
            isOneToOne: false
            referencedRelation: "recurring_charges"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_plan: {
        Row: {
          amount: number
          category_id: string | null
          created_at: string
          id: string
          income_source_id: string | null
          kind: string
          month: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category_id?: string | null
          created_at?: string
          id?: string
          income_source_id?: string | null
          kind: string
          month: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          amount?: number
          category_id?: string | null
          created_at?: string
          id?: string
          income_source_id?: string | null
          kind?: string
          month?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_plan_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "finance_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_plan_income_source_id_fkey"
            columns: ["income_source_id"]
            isOneToOne: false
            referencedRelation: "income_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_settings: {
        Row: {
          created_at: string
          currency: string
          onboarded_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          onboarded_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          currency?: string
          onboarded_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      goals: {
        Row: {
          archived_at: string | null
          created_at: string
          display_order: number
          id: string
          name: string
          objective_id: string
          progress_mode: Database["public"]["Enums"]["progress_mode"]
          progress_pct: number
          target_date: string | null
          updated_at: string
          vision_image_url: string | null
          vision_text: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          display_order?: number
          id?: string
          name: string
          objective_id: string
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          progress_pct?: number
          target_date?: string | null
          updated_at?: string
          vision_image_url?: string | null
          vision_text?: string | null
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          objective_id?: string
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          progress_pct?: number
          target_date?: string | null
          updated_at?: string
          vision_image_url?: string | null
          vision_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "goals_objective_id_fkey"
            columns: ["objective_id"]
            isOneToOne: false
            referencedRelation: "objectives"
            referencedColumns: ["id"]
          },
        ]
      }
      google_calendar_accounts: {
        Row: {
          created_at: string
          google_email: string | null
          refresh_token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          google_email?: string | null
          refresh_token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          google_email?: string | null
          refresh_token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_calendar_accounts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      google_calendar_links: {
        Row: {
          channel_expires_at: string | null
          channel_id: string | null
          channel_resource_id: string | null
          created_at: string
          google_calendar_id: string
          id: string
          last_error: string | null
          last_synced_at: string | null
          subproject_id: string
          sync_enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel_expires_at?: string | null
          channel_id?: string | null
          channel_resource_id?: string | null
          created_at?: string
          google_calendar_id: string
          id?: string
          last_error?: string | null
          last_synced_at?: string | null
          subproject_id: string
          sync_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Update: {
          channel_expires_at?: string | null
          channel_id?: string | null
          channel_resource_id?: string | null
          created_at?: string
          google_calendar_id?: string
          id?: string
          last_error?: string | null
          last_synced_at?: string | null
          subproject_id?: string
          sync_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_calendar_links_subproject_id_fkey"
            columns: ["subproject_id"]
            isOneToOne: false
            referencedRelation: "subprojects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "google_calendar_links_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      google_event_map: {
        Row: {
          created_at: string
          google_calendar_id: string
          google_etag: string | null
          google_event_id: string
          id: string
          last_seen_at: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          google_calendar_id: string
          google_etag?: string | null
          google_event_id: string
          id?: string
          last_seen_at?: string
          task_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          google_calendar_id?: string
          google_etag?: string | null
          google_event_id?: string
          id?: string
          last_seen_at?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_event_map_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: true
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "google_event_map_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      habit_logs: {
        Row: {
          created_at: string
          done: boolean
          habit_id: string
          id: string
          log_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done?: boolean
          habit_id: string
          id?: string
          log_date: string
        }
        Update: {
          created_at?: string
          done?: boolean
          habit_id?: string
          id?: string
          log_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "habit_logs_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
        ]
      }
      habits: {
        Row: {
          archived_at: string | null
          area_id: string
          created_at: string
          desired_future_text: string | null
          dimension_id: string | null
          frequency_rule: NonNullable<Json>
          id: string
          name: string
          reason_text: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          area_id: string
          created_at?: string
          desired_future_text?: string | null
          dimension_id?: string | null
          frequency_rule?: NonNullable<Json>
          id?: string
          name: string
          reason_text?: string | null
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          area_id?: string
          created_at?: string
          desired_future_text?: string | null
          dimension_id?: string | null
          frequency_rule?: NonNullable<Json>
          id?: string
          name?: string
          reason_text?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "habits_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "habits_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "dimensions"
            referencedColumns: ["id"]
          },
        ]
      }
      in_app_survey_responses: {
        Row: {
          answer_number: number | null
          answer_text: string | null
          answer_value: string | null
          context: NonNullable<Json>
          created_at: string
          id: string
          question_key: string
          route: string | null
          survey_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer_number?: number | null
          answer_text?: string | null
          answer_value?: string | null
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          question_key: string
          route?: string | null
          survey_key: string
          user_id: string
        }
        Update: {
          answer_number?: number | null
          answer_text?: string | null
          answer_value?: string | null
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          question_key?: string
          route?: string | null
          survey_key?: string
          user_id?: string
        }
        Relationships: []
      }
      income_sources: {
        Row: {
          archived_at: string | null
          created_at: string
          expected_amount: number | null
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          expected_amount?: number | null
          id?: string
          name: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          expected_amount?: number | null
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      internal_config: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      notification_deliveries: {
        Row: {
          activity_id: string | null
          attempt: number
          created_at: string
          dedupe_key: string
          error_summary: string | null
          id: string
          logical_date: string | null
          notification_type: string
          sent_at: string
          status: string
          subscription_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id?: string | null
          attempt?: number
          created_at?: string
          dedupe_key: string
          error_summary?: string | null
          id?: string
          logical_date?: string | null
          notification_type: string
          sent_at?: string
          status?: string
          subscription_id?: string | null
          user_id: string
        }
        Update: {
          activity_id?: string | null
          attempt?: number
          created_at?: string
          dedupe_key?: string
          error_summary?: string | null
          id?: string
          logical_date?: string | null
          notification_type?: string
          sent_at?: string
          status?: string
          subscription_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_deliveries_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "push_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          created_at: string
          daily_summary_enabled: boolean
          daily_summary_hour: number
          daily_summary_minute: number
          event_reminders_enabled: boolean
          midday_summary_enabled: boolean
          midday_summary_hour: number
          midday_summary_minute: number
          morning_summary_enabled: boolean
          morning_summary_hour: number
          morning_summary_minute: number
          notifications_enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_summary_enabled?: boolean
          daily_summary_hour?: number
          daily_summary_minute?: number
          event_reminders_enabled?: boolean
          midday_summary_enabled?: boolean
          midday_summary_hour?: number
          midday_summary_minute?: number
          morning_summary_enabled?: boolean
          morning_summary_hour?: number
          morning_summary_minute?: number
          notifications_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          daily_summary_enabled?: boolean
          daily_summary_hour?: number
          daily_summary_minute?: number
          event_reminders_enabled?: boolean
          midday_summary_enabled?: boolean
          midday_summary_hour?: number
          midday_summary_minute?: number
          morning_summary_enabled?: boolean
          morning_summary_hour?: number
          morning_summary_minute?: number
          notifications_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      objectives: {
        Row: {
          archived_at: string | null
          area_id: string
          created_at: string
          dimension_id: string | null
          display_order: number
          id: string
          name: string
          progress_mode: Database["public"]["Enums"]["progress_mode"]
          progress_pct: number
          target_date: string | null
          updated_at: string
          vision_image_url: string | null
          vision_text: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          area_id: string
          created_at?: string
          dimension_id?: string | null
          display_order?: number
          id?: string
          name: string
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          progress_pct?: number
          target_date?: string | null
          updated_at?: string
          vision_image_url?: string | null
          vision_text?: string | null
        }
        Update: {
          archived_at?: string | null
          area_id?: string
          created_at?: string
          dimension_id?: string | null
          display_order?: number
          id?: string
          name?: string
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          progress_pct?: number
          target_date?: string | null
          updated_at?: string
          vision_image_url?: string | null
          vision_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "objectives_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "objectives_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "dimensions"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          apellidos: string | null
          avatar_url: string | null
          created_at: string
          date_format: string
          email: string | null
          id: string
          locale: string
          nombre: string | null
          timezone: string
          updated_at: string
          week_starts_on: number
        }
        ComputedFields: never
        Insert: {
          apellidos?: string | null
          avatar_url?: string | null
          created_at?: string
          date_format?: string
          email?: string | null
          id: string
          locale?: string
          nombre?: string | null
          timezone?: string
          updated_at?: string
          week_starts_on?: number
        }
        Update: {
          apellidos?: string | null
          avatar_url?: string | null
          created_at?: string
          date_format?: string
          email?: string | null
          id?: string
          locale?: string
          nombre?: string | null
          timezone?: string
          updated_at?: string
          week_starts_on?: number
        }
        Relationships: []
      }
      projects: {
        Row: {
          archived_at: string | null
          area_id: string
          color: string | null
          created_at: string
          description: string | null
          dimension_id: string | null
          display_order: number
          id: string
          name: string
          progress_mode: Database["public"]["Enums"]["progress_mode"]
          progress_pct: number
          target_date: string | null
          updated_at: string
          vision_image_url: string | null
          vision_text: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          area_id: string
          color?: string | null
          created_at?: string
          description?: string | null
          dimension_id?: string | null
          display_order?: number
          id?: string
          name: string
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          progress_pct?: number
          target_date?: string | null
          updated_at?: string
          vision_image_url?: string | null
          vision_text?: string | null
        }
        Update: {
          archived_at?: string | null
          area_id?: string
          color?: string | null
          created_at?: string
          description?: string | null
          dimension_id?: string | null
          display_order?: number
          id?: string
          name?: string
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          progress_pct?: number
          target_date?: string | null
          updated_at?: string
          vision_image_url?: string | null
          vision_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "dimensions"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth_key: string
          created_at: string
          deactivated_at: string | null
          device_id: string | null
          endpoint: string
          id: string
          is_active: boolean
          last_seen_at: string
          p256dh: string
          platform: string | null
          timezone: string | null
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          created_at?: string
          deactivated_at?: string | null
          device_id?: string | null
          endpoint: string
          id?: string
          is_active?: boolean
          last_seen_at?: string
          p256dh: string
          platform?: string | null
          timezone?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth_key?: string
          created_at?: string
          deactivated_at?: string | null
          device_id?: string | null
          endpoint?: string
          id?: string
          is_active?: boolean
          last_seen_at?: string
          p256dh?: string
          platform?: string | null
          timezone?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      recurring_charges: {
        Row: {
          amount: number
          archived_at: string | null
          category_id: string | null
          created_at: string
          day_of_month: number
          id: string
          name: string
          payment_method: string
          start_date: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          archived_at?: string | null
          category_id?: string | null
          created_at?: string
          day_of_month: number
          id?: string
          name: string
          payment_method?: string
          start_date?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          amount?: number
          archived_at?: string | null
          category_id?: string | null
          created_at?: string
          day_of_month?: number
          id?: string
          name?: string
          payment_method?: string
          start_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recurring_charges_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "finance_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      routines: {
        Row: {
          archived_at: string | null
          area_id: string
          created_at: string
          description: string | null
          dimension_id: string | null
          duration_min: number | null
          frequency: string
          goal_id: string | null
          id: string
          interval_count: number
          month_day: number | null
          name: string
          objective_id: string | null
          priority: Database["public"]["Enums"]["task_priority"]
          start_date: string
          start_time: string | null
          tag_ids: string[]
          updated_at: string
          weekdays: number[]
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          area_id: string
          created_at?: string
          description?: string | null
          dimension_id?: string | null
          duration_min?: number | null
          frequency?: string
          goal_id?: string | null
          id?: string
          interval_count?: number
          month_day?: number | null
          name: string
          objective_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          start_date?: string
          start_time?: string | null
          tag_ids?: string[]
          updated_at?: string
          weekdays?: number[]
        }
        Update: {
          archived_at?: string | null
          area_id?: string
          created_at?: string
          description?: string | null
          dimension_id?: string | null
          duration_min?: number | null
          frequency?: string
          goal_id?: string | null
          id?: string
          interval_count?: number
          month_day?: number | null
          name?: string
          objective_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          start_date?: string
          start_time?: string | null
          tag_ids?: string[]
          updated_at?: string
          weekdays?: number[]
        }
        Relationships: [
          {
            foreignKeyName: "routines_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "routines_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "routines_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "routines_objective_id_fkey"
            columns: ["objective_id"]
            isOneToOne: false
            referencedRelation: "objectives"
            referencedColumns: ["id"]
          },
        ]
      }
      subprojects: {
        Row: {
          archived_at: string | null
          created_at: string
          display_order: number
          id: string
          name: string
          progress_mode: Database["public"]["Enums"]["progress_mode"]
          progress_pct: number
          project_id: string
          target_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          display_order?: number
          id?: string
          name: string
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          progress_pct?: number
          project_id: string
          target_date?: string | null
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          progress_pct?: number
          project_id?: string
          target_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subprojects_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tags: {
        Row: {
          archived_at: string | null
          created_at: string
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          id?: string
          name: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      task_reminders: {
        Row: {
          created_at: string
          id: string
          remind_at: string
          sent_at: string | null
          task_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          remind_at: string
          sent_at?: string | null
          task_id: string
        }
        Update: {
          created_at?: string
          id?: string
          remind_at?: string
          sent_at?: string | null
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_reminders_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_tags: {
        Row: {
          created_at: string
          tag_id: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          tag_id: string
          task_id: string
        }
        Update: {
          created_at?: string
          tag_id?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_tags_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          activity_type: Database["public"]["Enums"]["activity_type"]
          actual_duration_min: number | null
          archived_at: string | null
          area_id: string
          blocked_reason: string | null
          capture_session_id: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          dimension_id: string | null
          ends_at: string | null
          estimated_duration_min: number | null
          goal_id: string | null
          habit_id: string | null
          id: string
          is_all_day: boolean
          priority: Database["public"]["Enums"]["task_priority"]
          routine_id: string | null
          source: Database["public"]["Enums"]["task_source"]
          starts_at: string | null
          status: Database["public"]["Enums"]["task_status"]
          subproject_id: string | null
          timezone: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_type?: Database["public"]["Enums"]["activity_type"]
          actual_duration_min?: number | null
          archived_at?: string | null
          area_id: string
          blocked_reason?: string | null
          capture_session_id?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          dimension_id?: string | null
          ends_at?: string | null
          estimated_duration_min?: number | null
          goal_id?: string | null
          habit_id?: string | null
          id?: string
          is_all_day?: boolean
          priority?: Database["public"]["Enums"]["task_priority"]
          routine_id?: string | null
          source?: Database["public"]["Enums"]["task_source"]
          starts_at?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          subproject_id?: string | null
          timezone?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          activity_type?: Database["public"]["Enums"]["activity_type"]
          actual_duration_min?: number | null
          archived_at?: string | null
          area_id?: string
          blocked_reason?: string | null
          capture_session_id?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          dimension_id?: string | null
          ends_at?: string | null
          estimated_duration_min?: number | null
          goal_id?: string | null
          habit_id?: string | null
          id?: string
          is_all_day?: boolean
          priority?: Database["public"]["Enums"]["task_priority"]
          routine_id?: string | null
          source?: Database["public"]["Enums"]["task_source"]
          starts_at?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          subproject_id?: string | null
          timezone?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_capture_session_id_fkey"
            columns: ["capture_session_id"]
            isOneToOne: false
            referencedRelation: "capture_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_dimension_id_fkey"
            columns: ["dimension_id"]
            isOneToOne: false
            referencedRelation: "dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_routine_id_fkey"
            columns: ["routine_id"]
            isOneToOne: false
            referencedRelation: "routines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_subproject_id_fkey"
            columns: ["subproject_id"]
            isOneToOne: false
            referencedRelation: "subprojects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_research_profiles: {
        Row: {
          acquisition_source: string | null
          created_at: string
          current_tool: string | null
          main_pain: string | null
          notes: string | null
          persona_segment: string | null
          test_group: string | null
          updated_at: string
          user_id: string
          willingness_to_pay: string | null
        }
        ComputedFields: never
        Insert: {
          acquisition_source?: string | null
          created_at?: string
          current_tool?: string | null
          main_pain?: string | null
          notes?: string | null
          persona_segment?: string | null
          test_group?: string | null
          updated_at?: string
          user_id: string
          willingness_to_pay?: string | null
        }
        Update: {
          acquisition_source?: string | null
          created_at?: string
          current_tool?: string | null
          main_pain?: string | null
          notes?: string | null
          persona_segment?: string | null
          test_group?: string | null
          updated_at?: string
          user_id?: string
          willingness_to_pay?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      recalc_goal_progress: { Args: { p_goal_id: string }; Returns: undefined }
      recalc_objective_progress: {
        Args: { p_objective_id: string }
        Returns: undefined
      }
      recalc_project_progress: {
        Args: { p_project_id: string }
        Returns: undefined
      }
      recalc_stage_progress: {
        Args: { p_stage_id: string }
        Returns: undefined
      }
    }
    Enums: {
      activity_type: "task" | "event"
      capture_source: "text" | "voice"
      progress_mode: "auto" | "manual"
      task_priority: "high" | "medium" | "low"
      task_source: "text" | "voice" | "manual" | "import" | "api"
      task_status: "pending" | "completed" | "waiting" | "not_done"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      activity_type: ["task", "event"],
      capture_source: ["text", "voice"],
      progress_mode: ["auto", "manual"],
      task_priority: ["high", "medium", "low"],
      task_source: ["text", "voice", "manual", "import", "api"],
      task_status: ["pending", "completed", "waiting", "not_done"],
    },
  },
} as const
