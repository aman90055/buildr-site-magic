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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      contact_messages: {
        Row: {
          attempts: number
          created_at: string
          delivery_status: string
          email: string
          id: string
          last_attempt_at: string | null
          message: string
          name: string
          next_retry_at: string | null
          provider_error: Json | null
          sent_at: string | null
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          delivery_status?: string
          email: string
          id?: string
          last_attempt_at?: string | null
          message: string
          name: string
          next_retry_at?: string | null
          provider_error?: Json | null
          sent_at?: string | null
          subject: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          delivery_status?: string
          email?: string
          id?: string
          last_attempt_at?: string | null
          message?: string
          name?: string
          next_retry_at?: string | null
          provider_error?: Json | null
          sent_at?: string | null
          subject?: string
          updated_at?: string
        }
        Relationships: []
      }
      daily_checkins: {
        Row: {
          checkin_date: string
          created_at: string
          credits_earned: number
          id: string
          streak_day: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checkin_date?: string
          created_at?: string
          credits_earned?: number
          id?: string
          streak_day?: number
          user_id: string
        }
        Update: {
          checkin_date?: string
          created_at?: string
          credits_earned?: number
          id?: string
          streak_day?: number
          user_id?: string
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          currency: string
          expense_date: string | null
          file_name: string | null
          id: string
          notes: string | null
          updated_at: string
          user_id: string
          vendor: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          currency?: string
          expense_date?: string | null
          file_name?: string | null
          id?: string
          notes?: string | null
          updated_at?: string
          user_id: string
          vendor: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          currency?: string
          expense_date?: string | null
          file_name?: string | null
          id?: string
          notes?: string | null
          updated_at?: string
          user_id?: string
          vendor?: string
        }
        Relationships: []
      }
      homepage_settings: {
        Row: {
          content: NonNullable<Json>
          id: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          id?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content?: NonNullable<Json>
          id?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          email: string
          id: string
          is_active: boolean
          source: string | null
          subscribed_at: string
          unsubscribed_at: string | null
        }
        ComputedFields: never
        Insert: {
          email: string
          id?: string
          is_active?: boolean
          source?: string | null
          subscribed_at?: string
          unsubscribed_at?: string | null
        }
        Update: {
          email?: string
          id?: string
          is_active?: boolean
          source?: string | null
          subscribed_at?: string
          unsubscribed_at?: string | null
        }
        Relationships: []
      }
      payment_verifications: {
        Row: {
          amount: number
          created_at: string
          email: string
          id: string
          name: string
          notes: string | null
          plan: string
          status: string
          utr_number: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          email: string
          id?: string
          name: string
          notes?: string | null
          plan: string
          status?: string
          utr_number: string
          verified_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          email?: string
          id?: string
          name?: string
          notes?: string | null
          plan?: string
          status?: string
          utr_number?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      pdf_jobs: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          input_files: NonNullable<Json>
          job_type: string
          output_file: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          input_files?: NonNullable<Json>
          job_type: string
          output_file?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          input_files?: NonNullable<Json>
          job_type?: string
          output_file?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      premium_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          email: string | null
          id: string
          notes: string | null
          plan: string | null
          previous_plan: string | null
          rule: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          notes?: string | null
          plan?: string | null
          previous_plan?: string | null
          rule: string
          user_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          notes?: string | null
          plan?: string | null
          previous_plan?: string | null
          rule?: string
          user_id?: string | null
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          created_at: string
          function_name: string
          id: string
          identifier: string
          request_count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          function_name: string
          id?: string
          identifier: string
          request_count?: number
          window_start?: string
        }
        Update: {
          created_at?: string
          function_name?: string
          id?: string
          identifier?: string
          request_count?: number
          window_start?: string
        }
        Relationships: []
      }
      referral_rewards: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: string
          redeemed: boolean
          referral_id: string | null
          reward_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          redeemed?: boolean
          referral_id?: string | null
          reward_type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          redeemed?: boolean
          referral_id?: string | null
          reward_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_rewards_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "referrals"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          referral_code: string
          referred_email: string | null
          referred_user_id: string | null
          referrer_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          referral_code: string
          referred_email?: string | null
          referred_user_id?: string | null
          referrer_id: string
          status?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          referral_code?: string
          referred_email?: string | null
          referred_user_id?: string | null
          referrer_id?: string
          status?: string
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          created_at: string
          id: string
          message: NonNullable<Json>
          message_id: string
          role: string
          thread_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: NonNullable<Json>
          message_id: string
          role: string
          thread_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: NonNullable<Json>
          message_id?: string
          role?: string
          thread_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "support_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      support_threads: {
        Row: {
          created_at: string
          handoff_at: string | null
          handoff_reason: string | null
          id: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          handoff_at?: string | null
          handoff_reason?: string | null
          id?: string
          status?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          handoff_at?: string | null
          handoff_reason?: string | null
          id?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tool_icons: {
        Row: {
          created_at: string
          icon_data_url: string
          tool_slug: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon_data_url: string
          tool_slug: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          icon_data_url?: string
          tool_slug?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      tool_reviews: {
        Row: {
          comment: string | null
          created_at: string
          display_name: string
          id: string
          rating: number
          tool_slug: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          display_name?: string
          id?: string
          rating: number
          tool_slug: string
          updated_at?: string
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          display_name?: string
          id?: string
          rating?: number
          tool_slug?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_premium_status: {
        Row: {
          activated_at: string
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          payment_verification_id: string | null
          plan: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          payment_verification_id?: string | null
          plan: string
          updated_at?: string
          user_id: string
        }
        Update: {
          activated_at?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          payment_verification_id?: string | null
          plan?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_premium_status_payment_verification_id_fkey"
            columns: ["payment_verification_id"]
            isOneToOne: false
            referencedRelation: "payment_verifications"
            referencedColumns: ["id"]
          },
        ]
      }
      user_referral_stats: {
        Row: {
          created_at: string
          discount_percent: number
          id: string
          referral_code: string
          successful_referrals: number
          total_credits: number
          total_points: number
          total_referrals: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discount_percent?: number
          id?: string
          referral_code: string
          successful_referrals?: number
          total_credits?: number
          total_points?: number
          total_referrals?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          discount_percent?: number
          id?: string
          referral_code?: string
          successful_referrals?: number
          total_credits?: number
          total_points?: number
          total_referrals?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_grant_premium_by_email: {
        Args: { _email: string; _notes?: string; _plan?: string }
        Returns: Json
      }
      admin_list_premium: {
        Args: Record<PropertyKey, never>
        Returns: {
          activated_at: string
          email: string
          expires_at: string
          is_active: boolean
          plan: string
          updated_at: string
          user_id: string
        }[]
      }
      admin_owner_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          is_active: boolean
          last_action: string
          last_action_at: string
          last_notes: string
          plan: string
          updated_at: string
          user_id: string
        }[]
      }
      admin_revoke_premium_by_email: {
        Args: { _email: string; _notes?: string }
        Returns: Json
      }
      claim_daily_checkin: { Args: Record<PropertyKey, never>; Returns: Json }
      ensure_referral_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          discount_percent: number
          id: string
          referral_code: string
          successful_referrals: number
          total_credits: number
          total_points: number
          total_referrals: number
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "user_referral_stats"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      premium_plan_rank: { Args: { _plan: string }; Returns: number }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
