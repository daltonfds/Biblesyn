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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      intellmen_admins: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      intellmen_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          entity: string
          entity_id: string | null
          id: number
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity: string
          entity_id?: string | null
          id?: never
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity?: string
          entity_id?: string | null
          id?: never
        }
        Relationships: []
      }
      intellmen_checkins: {
        Row: {
          checkin_date: string
          completed_at: string
          id: string
          kept_commitment: boolean
          mood: number | null
          note: string | null
          prayed: boolean
          purpose_id: string
          read_bible: boolean
          reflected: boolean
          shared_with_partner: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checkin_date?: string
          completed_at?: string
          id?: string
          kept_commitment?: boolean
          mood?: number | null
          note?: string | null
          prayed?: boolean
          purpose_id: string
          read_bible?: boolean
          reflected?: boolean
          shared_with_partner?: boolean
          user_id: string
        }
        Update: {
          checkin_date?: string
          completed_at?: string
          id?: string
          kept_commitment?: boolean
          mood?: number | null
          note?: string | null
          prayed?: boolean
          purpose_id?: string
          read_bible?: boolean
          reflected?: boolean
          shared_with_partner?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "intellmen_checkins_purpose_id_fkey"
            columns: ["purpose_id"]
            isOneToOne: false
            referencedRelation: "intellmen_purposes"
            referencedColumns: ["id"]
          },
        ]
      }
      intellmen_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          kind: string
          partnership_id: string
          read_at: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          kind: string
          partnership_id: string
          read_at?: string | null
          sender_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          kind?: string
          partnership_id?: string
          read_at?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "intellmen_messages_partnership_id_fkey"
            columns: ["partnership_id"]
            isOneToOne: false
            referencedRelation: "intellmen_partnerships"
            referencedColumns: ["id"]
          },
        ]
      }
      intellmen_notification_logs: {
        Row: {
          created_at: string
          error: string | null
          id: number
          notification_type: string
          reminder_id: string | null
          scheduled_for: string
          sent_at: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          id?: never
          notification_type: string
          reminder_id?: string | null
          scheduled_for: string
          sent_at?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: never
          notification_type?: string
          reminder_id?: string | null
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "intellmen_notification_logs_reminder_id_fkey"
            columns: ["reminder_id"]
            isOneToOne: false
            referencedRelation: "intellmen_reminders"
            referencedColumns: ["id"]
          },
        ]
      }
      intellmen_notification_prefs: {
        Row: {
          checkin_reminder: boolean
          daily_reminder: boolean
          invite_notifications: boolean
          pair_notifications: boolean
          prayer_reminder: boolean
          updated_at: string
          user_id: string
          weekly_reminder: boolean
          weekly_reminder_dow: number
        }
        ComputedFields: never
        Insert: {
          checkin_reminder?: boolean
          daily_reminder?: boolean
          invite_notifications?: boolean
          pair_notifications?: boolean
          prayer_reminder?: boolean
          updated_at?: string
          user_id: string
          weekly_reminder?: boolean
          weekly_reminder_dow?: number
        }
        Update: {
          checkin_reminder?: boolean
          daily_reminder?: boolean
          invite_notifications?: boolean
          pair_notifications?: boolean
          prayer_reminder?: boolean
          updated_at?: string
          user_id?: string
          weekly_reminder?: boolean
          weekly_reminder_dow?: number
        }
        Relationships: []
      }
      intellmen_partnerships: {
        Row: {
          activated_at: string | null
          completed_at: string | null
          created_at: string
          id: string
          invite_code: string
          member_a: string
          member_b: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          invite_code?: string
          member_a: string
          member_b?: string | null
          status?: string
        }
        Update: {
          activated_at?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          invite_code?: string
          member_a?: string
          member_b?: string | null
          status?: string
        }
        Relationships: []
      }
      intellmen_payments: {
        Row: {
          amount_cents: number
          created_at: string
          currency: string
          external_id: string
          id: string
          paid_at: string | null
          provider: string
          status: string
          subscription_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          currency?: string
          external_id: string
          id?: string
          paid_at?: string | null
          provider: string
          status: string
          subscription_id?: string | null
          user_id: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          currency?: string
          external_id?: string
          id?: string
          paid_at?: string | null
          provider?: string
          status?: string
          subscription_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "intellmen_payments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "intellmen_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      intellmen_plans: {
        Row: {
          active: boolean
          billing_interval: string
          code: string
          currency: string
          name: string
          price_cents: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          billing_interval?: string
          code: string
          currency?: string
          name: string
          price_cents: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          billing_interval?: string
          code?: string
          currency?: string
          name?: string
          price_cents?: number
          updated_at?: string
        }
        Relationships: []
      }
      intellmen_profiles: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          avatar_url: string | null
          created_at: string
          full_name: string
          joined_at: string
          membership_status: string
          preferred_reminder_time: string
          timezone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          avatar_url?: string | null
          created_at?: string
          full_name: string
          joined_at?: string
          membership_status?: string
          preferred_reminder_time?: string
          timezone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          avatar_url?: string | null
          created_at?: string
          full_name?: string
          joined_at?: string
          membership_status?: string
          preferred_reminder_time?: string
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      intellmen_purposes: {
        Row: {
          accepted_by_a: boolean
          accepted_by_b: boolean
          created_at: string
          created_by: string
          description: string
          duration_weeks: number
          ends_on: string | null
          id: string
          partnership_id: string
          starts_on: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          accepted_by_a?: boolean
          accepted_by_b?: boolean
          created_at?: string
          created_by: string
          description?: string
          duration_weeks?: number
          ends_on?: never
          id?: string
          partnership_id: string
          starts_on?: string
          status?: string
          title: string
        }
        Update: {
          accepted_by_a?: boolean
          accepted_by_b?: boolean
          created_at?: string
          created_by?: string
          description?: string
          duration_weeks?: number
          ends_on?: never
          id?: string
          partnership_id?: string
          starts_on?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "intellmen_purposes_partnership_id_fkey"
            columns: ["partnership_id"]
            isOneToOne: false
            referencedRelation: "intellmen_partnerships"
            referencedColumns: ["id"]
          },
        ]
      }
      intellmen_push_subscriptions: {
        Row: {
          auth_key: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth_key?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      intellmen_rate_limits: {
        Row: {
          action: string
          attempts: number
          user_id: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          action: string
          attempts?: number
          user_id: string
          window_started_at?: string
        }
        Update: {
          action?: string
          attempts?: number
          user_id?: string
          window_started_at?: string
        }
        Relationships: []
      }
      intellmen_reminders: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          max_repeats: number
          message: string | null
          partnership_id: string
          paused_on: string | null
          reminder_time: string
          repeat_every_minutes: number
          timezone: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          max_repeats?: number
          message?: string | null
          partnership_id: string
          paused_on?: string | null
          reminder_time: string
          repeat_every_minutes?: number
          timezone?: string
          user_id: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          max_repeats?: number
          message?: string | null
          partnership_id?: string
          paused_on?: string | null
          reminder_time?: string
          repeat_every_minutes?: number
          timezone?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "intellmen_reminders_partnership_id_fkey"
            columns: ["partnership_id"]
            isOneToOne: false
            referencedRelation: "intellmen_partnerships"
            referencedColumns: ["id"]
          },
        ]
      }
      intellmen_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      intellmen_subscriptions: {
        Row: {
          canceled_at: string | null
          created_at: string
          external_id: string | null
          id: string
          plan_code: string
          provider: string | null
          renews_at: string | null
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canceled_at?: string | null
          created_at?: string
          external_id?: string | null
          id?: string
          plan_code: string
          provider?: string | null
          renews_at?: string | null
          started_at?: string
          status: string
          updated_at?: string
          user_id: string
        }
        Update: {
          canceled_at?: string | null
          created_at?: string
          external_id?: string | null
          id?: string
          plan_code?: string
          provider?: string | null
          renews_at?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "intellmen_subscriptions_plan_code_fkey"
            columns: ["plan_code"]
            isOneToOne: false
            referencedRelation: "intellmen_plans"
            referencedColumns: ["code"]
          },
        ]
      }
      intellmen_week_notes: {
        Row: {
          id: string
          note: string
          purpose_id: string
          shared_with_partner: boolean
          updated_at: string
          user_id: string
          week_number: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          note: string
          purpose_id: string
          shared_with_partner?: boolean
          updated_at?: string
          user_id: string
          week_number: number
        }
        Update: {
          id?: string
          note?: string
          purpose_id?: string
          shared_with_partner?: boolean
          updated_at?: string
          user_id?: string
          week_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "intellmen_week_notes_purpose_id_fkey"
            columns: ["purpose_id"]
            isOneToOne: false
            referencedRelation: "intellmen_purposes"
            referencedColumns: ["id"]
          },
        ]
      }
      intellmen_weekly_checkins: {
        Row: {
          challenge: string | null
          completed_at: string
          id: string
          improve_area: string | null
          learned: string | null
          prayer_request: string | null
          purpose_id: string
          reflection: string | null
          shared_with_partner: boolean
          user_id: string
          week_number: number
        }
        ComputedFields: never
        Insert: {
          challenge?: string | null
          completed_at?: string
          id?: string
          improve_area?: string | null
          learned?: string | null
          prayer_request?: string | null
          purpose_id: string
          reflection?: string | null
          shared_with_partner?: boolean
          user_id: string
          week_number: number
        }
        Update: {
          challenge?: string | null
          completed_at?: string
          id?: string
          improve_area?: string | null
          learned?: string | null
          prayer_request?: string | null
          purpose_id?: string
          reflection?: string | null
          shared_with_partner?: boolean
          user_id?: string
          week_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "intellmen_weekly_checkins_purpose_id_fkey"
            columns: ["purpose_id"]
            isOneToOne: false
            referencedRelation: "intellmen_purposes"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      intellmen_accept_invite: {
        Args: { p_invite_code: string }
        Returns: string
      }
      intellmen_accept_purpose: {
        Args: { p_purpose_id: string }
        Returns: {
          accepted_by_a: boolean
          accepted_by_b: boolean
          created_at: string
          created_by: string
          description: string
          duration_weeks: number
          ends_on: string | null
          id: string
          partnership_id: string
          starts_on: string
          status: string
          title: string
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_purposes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      intellmen_admin_dashboard: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      intellmen_close_finished_programs: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      intellmen_due_reminders: {
        Args: { p_now?: string }
        Returns: {
          message: string
          reminder_id: string
          scheduled_for: string
          user_id: string
        }[]
      }
      intellmen_end_partnership: {
        Args: { p_partnership_id: string }
        Returns: boolean
      }
      intellmen_get_progress: { Args: { p_purpose_id: string }; Returns: Json }
      intellmen_has_premium: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      intellmen_mark_messages_read: {
        Args: { p_partnership_id: string }
        Returns: number
      }
      intellmen_preview_invite: {
        Args: { p_invite_code: string }
        Returns: Json
      }
      intellmen_request_membership: {
        Args: { p_full_name: string; p_timezone?: string }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          avatar_url: string | null
          created_at: string
          full_name: string
          joined_at: string
          membership_status: string
          preferred_reminder_time: string
          timezone: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      intellmen_review_member: {
        Args: { p_status: string; p_user_id: string }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          avatar_url: string | null
          created_at: string
          full_name: string
          joined_at: string
          membership_status: string
          preferred_reminder_time: string
          timezone: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      intellmen_send_message: {
        Args: { p_body: string; p_kind: string; p_partnership_id: string }
        Returns: {
          body: string
          created_at: string
          id: string
          kind: string
          partnership_id: string
          read_at: string | null
          sender_id: string
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_messages"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      intellmen_set_premium_price: {
        Args: { p_price_cents: number }
        Returns: {
          active: boolean
          billing_interval: string
          code: string
          currency: string
          name: string
          price_cents: number
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_plans"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      intellmen_set_setting: {
        Args: { p_key: string; p_value: Json }
        Returns: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_settings"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      intellmen_submit_checkin: {
        Args: {
          p_kept_commitment: boolean
          p_mood?: number
          p_note?: string
          p_prayed: boolean
          p_purpose_id: string
          p_read_bible: boolean
          p_reflected: boolean
          p_share?: boolean
        }
        Returns: {
          checkin_date: string
          completed_at: string
          id: string
          kept_commitment: boolean
          mood: number | null
          note: string | null
          prayed: boolean
          purpose_id: string
          read_bible: boolean
          reflected: boolean
          shared_with_partner: boolean
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_checkins"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      intellmen_submit_weekly_checkin: {
        Args: {
          p_challenge?: string
          p_improve_area?: string
          p_learned?: string
          p_prayer_request?: string
          p_purpose_id: string
          p_reflection?: string
          p_share?: boolean
          p_week_number: number
        }
        Returns: {
          challenge: string | null
          completed_at: string
          id: string
          improve_area: string | null
          learned: string | null
          prayer_request: string | null
          purpose_id: string
          reflection: string | null
          shared_with_partner: boolean
          user_id: string
          week_number: number
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_weekly_checkins"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      intellmen_update_purpose_proposal: {
        Args: {
          p_description: string
          p_purpose_id: string
          p_starts_on: string
          p_title: string
        }
        Returns: {
          accepted_by_a: boolean
          accepted_by_b: boolean
          created_at: string
          created_by: string
          description: string
          duration_weeks: number
          ends_on: string | null
          id: string
          partnership_id: string
          starts_on: string
          status: string
          title: string
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_purposes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      intellmen_upsert_week_note: {
        Args: {
          p_note: string
          p_purpose_id: string
          p_share?: boolean
          p_week_number: number
        }
        Returns: {
          id: string
          note: string
          purpose_id: string
          shared_with_partner: boolean
          updated_at: string
          user_id: string
          week_number: number
        }
        SetofOptions: {
          from: "*"
          to: "intellmen_week_notes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
