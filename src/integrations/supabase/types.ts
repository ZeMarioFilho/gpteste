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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      answers: {
        Row: {
          answered_at: string
          exam_id: string | null
          id: number
          is_correct: boolean
          mode: string
          question_id: string
          question_version: number
          selected: string
          student_id: string
        }
        Insert: {
          answered_at?: string
          exam_id?: string | null
          id?: never
          is_correct: boolean
          mode: string
          question_id: string
          question_version: number
          selected: string
          student_id: string
        }
        Update: {
          answered_at?: string
          exam_id?: string | null
          id?: never
          is_correct?: boolean
          mode?: string
          question_id?: string
          question_version?: number
          selected?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "answers_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "answers_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      consent_records: {
        Row: {
          granted: boolean
          id: number
          recorded_at: string
          student_id: string | null
          text_version: string
        }
        Insert: {
          granted: boolean
          id?: never
          recorded_at?: string
          student_id?: string | null
          text_version: string
        }
        Update: {
          granted?: boolean
          id?: never
          recorded_at?: string
          student_id?: string | null
          text_version?: string
        }
        Relationships: [
          {
            foreignKeyName: "consent_records_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_questions: {
        Row: {
          exam_id: string
          marked: boolean
          option_order: string[]
          position: number
          question_id: string
          question_version: number
          selected: string | null
        }
        Insert: {
          exam_id: string
          marked?: boolean
          option_order: string[]
          position: number
          question_id: string
          question_version: number
          selected?: string | null
        }
        Update: {
          exam_id?: string
          marked?: boolean
          option_order?: string[]
          position?: number
          question_id?: string
          question_version?: number
          selected?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "exam_questions_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      exams: {
        Row: {
          config: Json
          correct_count: number | null
          finished_at: string | null
          id: string
          score: number | null
          started_at: string
          student_id: string
          total: number
        }
        Insert: {
          config: Json
          correct_count?: number | null
          finished_at?: string | null
          id?: string
          score?: number | null
          started_at?: string
          student_id: string
          total: number
        }
        Update: {
          config?: Json
          correct_count?: number | null
          finished_at?: string | null
          id?: string
          score?: number | null
          started_at?: string
          student_id?: string
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "exams_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      question_versions: {
        Row: {
          alternativas: Json
          created_at: string
          enunciado: string
          question_id: string
          resposta_correta: string
          version: number
        }
        Insert: {
          alternativas: Json
          created_at?: string
          enunciado: string
          question_id: string
          resposta_correta: string
          version: number
        }
        Update: {
          alternativas?: Json
          created_at?: string
          enunciado?: string
          question_id?: string
          resposta_correta?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "question_versions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      question_views: {
        Row: {
          id: number
          mode: string
          question_id: string
          student_id: string
          viewed_at: string
        }
        Insert: {
          id?: never
          mode: string
          question_id: string
          student_id: string
          viewed_at?: string
        }
        Update: {
          id?: never
          mode?: string
          question_id?: string
          student_id?: string
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_views_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_views_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          alternativas: Json
          assunto: string
          capitulo: number
          created_at: string
          dificuldade: string
          enunciado: string
          id: string
          nivel_cognitivo: string
          observacoes: string | null
          pagina_ebook: number | null
          referencia_ebook: string
          resposta_correta: string
          secao: string
          status: string
          tags: string[]
          updated_at: string
          version: number
        }
        Insert: {
          alternativas: Json
          assunto: string
          capitulo: number
          created_at?: string
          dificuldade: string
          enunciado: string
          id: string
          nivel_cognitivo: string
          observacoes?: string | null
          pagina_ebook?: number | null
          referencia_ebook: string
          resposta_correta: string
          secao: string
          status: string
          tags?: string[]
          updated_at?: string
          version?: number
        }
        Update: {
          alternativas?: Json
          assunto?: string
          capitulo?: number
          created_at?: string
          dificuldade?: string
          enunciado?: string
          id?: string
          nivel_cognitivo?: string
          observacoes?: string | null
          pagina_ebook?: number | null
          referencia_ebook?: string
          resposta_correta?: string
          secao?: string
          status?: string
          tags?: string[]
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      review_marks: {
        Row: {
          created_at: string
          question_id: string
          student_id: string
        }
        Insert: {
          created_at?: string
          question_id: string
          student_id: string
        }
        Update: {
          created_at?: string
          question_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "review_marks_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "review_marks_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_cycles: {
        Row: {
          filter_key: string
          started_at: string
          student_id: string
        }
        Insert: {
          filter_key: string
          started_at?: string
          student_id: string
        }
        Update: {
          filter_key?: string
          started_at?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_cycles_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          consent_at: string | null
          consent_granted: boolean
          consent_version: string | null
          created_at: string
          display_name: string | null
          email: string | null
          id: string
        }
        Insert: {
          consent_at?: string | null
          consent_granted?: boolean
          consent_version?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
        }
        Update: {
          consent_at?: string | null
          consent_granted?: boolean
          consent_version?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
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
      draw_questions: {
        Args: {
          p_assunto: string
          p_capitulos: number[]
          p_dificuldade: string
          p_filter_key: string
          p_mode: string
          p_n: number
          p_student: string
        }
        Returns: {
          cycle_reset: boolean
          question_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      merge_students: {
        Args: { p_from: string; p_to: string }
        Returns: undefined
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
