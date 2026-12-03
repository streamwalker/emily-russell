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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      agreement_config: {
        Row: {
          broker_fee_pct: number | null
          client_user_id: string
          id: string
          term_end: string | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          broker_fee_pct?: number | null
          client_user_id: string
          id?: string
          term_end?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          broker_fee_pct?: number | null
          client_user_id?: string
          id?: string
          term_end?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          created_at: string | null
          duration_ms: number | null
          event_type: string
          id: string
          label: string | null
          page: string | null
          referrer: string | null
          session_id: string | null
          target: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string | null
          duration_ms?: number | null
          event_type: string
          id?: string
          label?: string | null
          page?: string | null
          referrer?: string | null
          session_id?: string | null
          target?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string | null
          duration_ms?: number | null
          event_type?: string
          id?: string
          label?: string | null
          page?: string | null
          referrer?: string | null
          session_id?: string | null
          target?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      client_dossiers: {
        Row: {
          created_at: string
          dossier_data: Json
          id: string
          prepared_date: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          dossier_data?: Json
          id?: string
          prepared_date?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          dossier_data?: Json
          id?: string
          prepared_date?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_dossiers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      cma_reports: {
        Row: {
          address: string
          comps_data: Json
          created_at: string
          created_by: string
          error: string | null
          executive_summary: string | null
          home_id: string | null
          id: string
          narrative: string | null
          notes: string | null
          pdf_path: string | null
          ppsf_high: number | null
          ppsf_low: number | null
          ppsf_recommended: number | null
          status: string
          subject_data: Json
          subject_sources: Json
          updated_at: string
          value_high: number | null
          value_low: number | null
          value_recommended: number | null
        }
        Insert: {
          address: string
          comps_data?: Json
          created_at?: string
          created_by: string
          error?: string | null
          executive_summary?: string | null
          home_id?: string | null
          id?: string
          narrative?: string | null
          notes?: string | null
          pdf_path?: string | null
          ppsf_high?: number | null
          ppsf_low?: number | null
          ppsf_recommended?: number | null
          status?: string
          subject_data?: Json
          subject_sources?: Json
          updated_at?: string
          value_high?: number | null
          value_low?: number | null
          value_recommended?: number | null
        }
        Update: {
          address?: string
          comps_data?: Json
          created_at?: string
          created_by?: string
          error?: string | null
          executive_summary?: string | null
          home_id?: string | null
          id?: string
          narrative?: string | null
          notes?: string | null
          pdf_path?: string | null
          ppsf_high?: number | null
          ppsf_low?: number | null
          ppsf_recommended?: number | null
          status?: string
          subject_data?: Json
          subject_sources?: Json
          updated_at?: string
          value_high?: number | null
          value_low?: number | null
          value_recommended?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cma_reports_home_id_fkey"
            columns: ["home_id"]
            isOneToOne: false
            referencedRelation: "homes"
            referencedColumns: ["id"]
          },
        ]
      }
      comment_replies: {
        Row: {
          admin_user_id: string
          created_at: string
          id: string
          interaction_id: string
          reply_text: string
          updated_at: string
        }
        Insert: {
          admin_user_id: string
          created_at?: string
          id?: string
          interaction_id: string
          reply_text: string
          updated_at?: string
        }
        Update: {
          admin_user_id?: string
          created_at?: string
          id?: string
          interaction_id?: string
          reply_text?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_replies_interaction_id_fkey"
            columns: ["interaction_id"]
            isOneToOne: false
            referencedRelation: "property_interactions"
            referencedColumns: ["id"]
          },
        ]
      }
      dossier_documents: {
        Row: {
          created_at: string
          dossier_id: string
          filename: string
          id: string
          page_count: number
          size_bytes: number
          storage_path: string
          uploaded_by: string
          user_id: string
        }
        Insert: {
          created_at?: string
          dossier_id: string
          filename: string
          id?: string
          page_count?: number
          size_bytes?: number
          storage_path: string
          uploaded_by: string
          user_id: string
        }
        Update: {
          created_at?: string
          dossier_id?: string
          filename?: string
          id?: string
          page_count?: number
          size_bytes?: number
          storage_path?: string
          uploaded_by?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dossier_documents_dossier_id_fkey"
            columns: ["dossier_id"]
            isOneToOne: false
            referencedRelation: "client_dossiers"
            referencedColumns: ["id"]
          },
        ]
      }
      dossier_templates: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          dossier_data: Json
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          dossier_data?: Json
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          dossier_data?: Json
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      dossier_views: {
        Row: {
          dossier_id: string
          last_viewed_at: string
          user_id: string
        }
        Insert: {
          dossier_id: string
          last_viewed_at?: string
          user_id: string
        }
        Update: {
          dossier_id?: string
          last_viewed_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      homes: {
        Row: {
          address: string
          address_key: string
          baths: number | null
          beds: number | null
          builder: string | null
          condition: string | null
          created_at: string
          created_by: string | null
          id: string
          last_autofill_at: string | null
          lot_size: string | null
          sources: Json
          sqft: number | null
          updated_at: string
          year_built: number | null
        }
        Insert: {
          address: string
          address_key: string
          baths?: number | null
          beds?: number | null
          builder?: string | null
          condition?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          last_autofill_at?: string | null
          lot_size?: string | null
          sources?: Json
          sqft?: number | null
          updated_at?: string
          year_built?: number | null
        }
        Update: {
          address?: string
          address_key?: string
          baths?: number | null
          beds?: number | null
          builder?: string | null
          condition?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          last_autofill_at?: string | null
          lot_size?: string | null
          sources?: Json
          sqft?: number | null
          updated_at?: string
          year_built?: number | null
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string | null
          metadata: Json | null
          name: string
          phone: string | null
          referrer: string | null
          source: string
          timeframe: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message?: string | null
          metadata?: Json | null
          name: string
          phone?: string | null
          referrer?: string | null
          source?: string
          timeframe?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          metadata?: Json | null
          name?: string
          phone?: string | null
          referrer?: string | null
          source?: string
          timeframe?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      property_interactions: {
        Row: {
          comments: string | null
          created_at: string | null
          dossier_id: string | null
          grade: string | null
          id: string
          is_favorite: boolean | null
          preferred_tour_date: string | null
          preferred_tour_time: string | null
          property_id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          comments?: string | null
          created_at?: string | null
          dossier_id?: string | null
          grade?: string | null
          id?: string
          is_favorite?: boolean | null
          preferred_tour_date?: string | null
          preferred_tour_time?: string | null
          property_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          comments?: string | null
          created_at?: string | null
          dossier_id?: string | null
          grade?: string | null
          id?: string
          is_favorite?: boolean | null
          preferred_tour_date?: string | null
          preferred_tour_time?: string | null
          property_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      property_media: {
        Row: {
          caption: string | null
          created_at: string
          dossier_id: string
          id: string
          kind: string
          mime_type: string
          property_id: string
          size_bytes: number
          storage_path: string
          uploaded_by: string
          uploader_role: string
          user_id: string
        }
        Insert: {
          caption?: string | null
          created_at?: string
          dossier_id: string
          id?: string
          kind: string
          mime_type: string
          property_id: string
          size_bytes?: number
          storage_path: string
          uploaded_by: string
          uploader_role: string
          user_id: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          dossier_id?: string
          id?: string
          kind?: string
          mime_type?: string
          property_id?: string
          size_bytes?: number
          storage_path?: string
          uploaded_by?: string
          uploader_role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_media_dossier_id_fkey"
            columns: ["dossier_id"]
            isOneToOne: false
            referencedRelation: "client_dossiers"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_estimates: {
        Row: {
          created_at: string
          down_pct: number
          hoa: number
          id: string
          insurance: number
          is_pinned: boolean
          last_saved_by_admin: boolean
          loan_term: number
          name: string
          offer_price: number
          property_id: string
          rate: number
          tax_rate: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          down_pct?: number
          hoa?: number
          id?: string
          insurance?: number
          is_pinned?: boolean
          last_saved_by_admin?: boolean
          loan_term?: number
          name?: string
          offer_price: number
          property_id: string
          rate?: number
          tax_rate?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          down_pct?: number
          hoa?: number
          id?: string
          insurance?: number
          is_pinned?: boolean
          last_saved_by_admin?: boolean
          loan_term?: number
          name?: string
          offer_price?: number
          property_id?: string
          rate?: number
          tax_rate?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      signed_agreements: {
        Row: {
          agreement_type: string
          broker_fee_pct: number | null
          client_address: string | null
          client_city_state_zip: string | null
          client_email: string | null
          client_name: string
          client_phone: string | null
          created_at: string | null
          form_data: Json | null
          id: string
          market_area: string | null
          signature_data: string | null
          signature_type: string | null
          signed_at: string
          term_end: string | null
          term_start: string | null
          user_id: string
        }
        Insert: {
          agreement_type?: string
          broker_fee_pct?: number | null
          client_address?: string | null
          client_city_state_zip?: string | null
          client_email?: string | null
          client_name: string
          client_phone?: string | null
          created_at?: string | null
          form_data?: Json | null
          id?: string
          market_area?: string | null
          signature_data?: string | null
          signature_type?: string | null
          signed_at?: string
          term_end?: string | null
          term_start?: string | null
          user_id: string
        }
        Update: {
          agreement_type?: string
          broker_fee_pct?: number | null
          client_address?: string | null
          client_city_state_zip?: string | null
          client_email?: string | null
          client_name?: string
          client_phone?: string | null
          created_at?: string | null
          form_data?: Json | null
          id?: string
          market_area?: string | null
          signature_data?: string | null
          signature_type?: string | null
          signed_at?: string
          term_end?: string | null
          term_start?: string | null
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      weekly_lead_activity: { Args: Record<string, never>; Returns: {kind: string; events: number}[] }

      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: { Args: never; Returns: undefined }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
