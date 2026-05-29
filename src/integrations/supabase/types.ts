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
      achievements: {
        Row: {
          badge_icon: string | null
          category: string | null
          created_at: string
          description: string | null
          id: string
          title: string
          xp_requirement: number | null
        }
        Insert: {
          badge_icon?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          title: string
          xp_requirement?: number | null
        }
        Update: {
          badge_icon?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          title?: string
          xp_requirement?: number | null
        }
        Relationships: []
      }
      ai_conversations: {
        Row: {
          bookmarked: boolean
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          bookmarked?: boolean
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          bookmarked?: boolean
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_questions: {
        Row: {
          answer: string | null
          created_at: string
          id: string
          question: string
          topic: string | null
          user_id: string
        }
        Insert: {
          answer?: string | null
          created_at?: string
          id?: string
          question: string
          topic?: string | null
          user_id: string
        }
        Update: {
          answer?: string | null
          created_at?: string
          id?: string
          question?: string
          topic?: string | null
          user_id?: string
        }
        Relationships: []
      }
      bookmarks: {
        Row: {
          bookmark_type: string
          created_at: string
          id: string
          meta: Json | null
          reference_id: string
          title: string | null
          user_id: string
        }
        Insert: {
          bookmark_type: string
          created_at?: string
          id?: string
          meta?: Json | null
          reference_id: string
          title?: string | null
          user_id: string
        }
        Update: {
          bookmark_type?: string
          created_at?: string
          id?: string
          meta?: Json | null
          reference_id?: string
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      challenges: {
        Row: {
          category: string
          created_at: string
          description: string | null
          duration_days: number
          icon: string
          id: string
          is_active: boolean
          order_index: number
          slug: string
          target_count: number
          title: string
          xp_reward: number
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          duration_days?: number
          icon?: string
          id?: string
          is_active?: boolean
          order_index?: number
          slug: string
          target_count?: number
          title: string
          xp_reward?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          duration_days?: number
          icon?: string
          id?: string
          is_active?: boolean
          order_index?: number
          slug?: string
          target_count?: number
          title?: string
          xp_reward?: number
        }
        Relationships: []
      }
      circle_members: {
        Row: {
          circle_id: string
          id: string
          joined_at: string
          role: string | null
          user_id: string
        }
        Insert: {
          circle_id: string
          id?: string
          joined_at?: string
          role?: string | null
          user_id: string
        }
        Update: {
          circle_id?: string
          id?: string
          joined_at?: string
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "circle_members_circle_id_fkey"
            columns: ["circle_id"]
            isOneToOne: false
            referencedRelation: "study_circles"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          content: string
          created_at: string
          id: string
          kind: string
          pinned: boolean
          reaction_count: number
          reply_count: number
          tags: string[]
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          kind?: string
          pinned?: boolean
          reaction_count?: number
          reply_count?: number
          tags?: string[]
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          kind?: string
          pinned?: boolean
          reaction_count?: number
          reply_count?: number
          tags?: string[]
          user_id?: string
        }
        Relationships: []
      }
      daily_habits: {
        Row: {
          asr: boolean | null
          created_at: string
          dhikr: boolean | null
          dhikr_count: number | null
          dhuhr: boolean | null
          fajr: boolean | null
          fasting: boolean | null
          habit_date: string
          id: string
          isha: boolean | null
          maghrib: boolean | null
          quran_minutes: number | null
          quran_reading: number | null
          salah_completed: number | null
          user_id: string
        }
        Insert: {
          asr?: boolean | null
          created_at?: string
          dhikr?: boolean | null
          dhikr_count?: number | null
          dhuhr?: boolean | null
          fajr?: boolean | null
          fasting?: boolean | null
          habit_date?: string
          id?: string
          isha?: boolean | null
          maghrib?: boolean | null
          quran_minutes?: number | null
          quran_reading?: number | null
          salah_completed?: number | null
          user_id: string
        }
        Update: {
          asr?: boolean | null
          created_at?: string
          dhikr?: boolean | null
          dhikr_count?: number | null
          dhuhr?: boolean | null
          fajr?: boolean | null
          fasting?: boolean | null
          habit_date?: string
          id?: string
          isha?: boolean | null
          maghrib?: boolean | null
          quran_minutes?: number | null
          quran_reading?: number | null
          salah_completed?: number | null
          user_id?: string
        }
        Relationships: []
      }
      follows: {
        Row: {
          created_at: string
          followee_id: string
          follower_id: string
          id: string
        }
        Insert: {
          created_at?: string
          followee_id: string
          follower_id: string
          id?: string
        }
        Update: {
          created_at?: string
          followee_id?: string
          follower_id?: string
          id?: string
        }
        Relationships: []
      }
      learning_paths: {
        Row: {
          category: string | null
          color: string | null
          cover_url: string | null
          created_at: string
          description: string | null
          difficulty: string | null
          difficulty_level: string | null
          estimated_duration: number | null
          icon: string | null
          id: string
          is_premium: boolean | null
          is_published: boolean | null
          order_index: number
          slug: string | null
          title: string
          total_lessons: number | null
        }
        Insert: {
          category?: string | null
          color?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          difficulty?: string | null
          difficulty_level?: string | null
          estimated_duration?: number | null
          icon?: string | null
          id?: string
          is_premium?: boolean | null
          is_published?: boolean | null
          order_index?: number
          slug?: string | null
          title: string
          total_lessons?: number | null
        }
        Update: {
          category?: string | null
          color?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          difficulty?: string | null
          difficulty_level?: string | null
          estimated_duration?: number | null
          icon?: string | null
          id?: string
          is_premium?: boolean | null
          is_published?: boolean | null
          order_index?: number
          slug?: string | null
          title?: string
          total_lessons?: number | null
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          completed: boolean
          completion_date: string | null
          created_at: string
          id: string
          lesson_id: string
          progress_percentage: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          completion_date?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          progress_percentage?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          completion_date?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          progress_percentage?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          audio_url: string | null
          body: string[]
          content: Json | null
          created_at: string
          description: string | null
          duration_seconds: number | null
          id: string
          is_premium: boolean | null
          learning_path_id: string
          order_index: number
          title: string
          xp: number
          xp_reward: number | null
        }
        Insert: {
          audio_url?: string | null
          body?: string[]
          content?: Json | null
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          id?: string
          is_premium?: boolean | null
          learning_path_id: string
          order_index?: number
          title: string
          xp?: number
          xp_reward?: number | null
        }
        Update: {
          audio_url?: string | null
          body?: string[]
          content?: Json | null
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          id?: string
          is_premium?: boolean | null
          learning_path_id?: string
          order_index?: number
          title?: string
          xp?: number
          xp_reward?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lessons_learning_path_id_fkey"
            columns: ["learning_path_id"]
            isOneToOne: false
            referencedRelation: "learning_paths"
            referencedColumns: ["id"]
          },
        ]
      }
      notes: {
        Row: {
          content: string
          created_at: string
          id: string
          lesson_id: string | null
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          lesson_id?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          lesson_id?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notes_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          ai: boolean
          community: boolean
          id: string
          lesson: boolean
          prayer: boolean
          streak: boolean
          user_id: string
        }
        Insert: {
          ai?: boolean
          community?: boolean
          id?: string
          lesson?: boolean
          prayer?: boolean
          streak?: boolean
          user_id: string
        }
        Update: {
          ai?: boolean
          community?: boolean
          id?: string
          lesson?: boolean
          prayer?: boolean
          streak?: boolean
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          kind: string | null
          link: string | null
          read: boolean
          title: string | null
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          kind?: string | null
          link?: string | null
          read?: boolean
          title?: string | null
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          kind?: string | null
          link?: string | null
          read?: boolean
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      post_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_reactions: {
        Row: {
          created_at: string
          id: string
          post_id: string
          reaction: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          reaction: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          reaction?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_saves: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_saves_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          community_visibility: string | null
          created_at: string
          current_level: number
          daily_commitment_minutes: number | null
          email: string | null
          full_name: string | null
          goals: string[] | null
          id: string
          last_active_date: string | null
          leaderboard_visibility: string | null
          learning_level: string | null
          longest_streak: number
          onboarding_completed: boolean | null
          onboarding_step: number | null
          preferred_language: string | null
          streak_count: number
          subscription_type: string | null
          updated_at: string
          username: string | null
          xp_points: number
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          community_visibility?: string | null
          created_at?: string
          current_level?: number
          daily_commitment_minutes?: number | null
          email?: string | null
          full_name?: string | null
          goals?: string[] | null
          id: string
          last_active_date?: string | null
          leaderboard_visibility?: string | null
          learning_level?: string | null
          longest_streak?: number
          onboarding_completed?: boolean | null
          onboarding_step?: number | null
          preferred_language?: string | null
          streak_count?: number
          subscription_type?: string | null
          updated_at?: string
          username?: string | null
          xp_points?: number
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          community_visibility?: string | null
          created_at?: string
          current_level?: number
          daily_commitment_minutes?: number | null
          email?: string | null
          full_name?: string | null
          goals?: string[] | null
          id?: string
          last_active_date?: string | null
          leaderboard_visibility?: string | null
          learning_level?: string | null
          longest_streak?: number
          onboarding_completed?: boolean | null
          onboarding_step?: number | null
          preferred_language?: string | null
          streak_count?: number
          subscription_type?: string | null
          updated_at?: string
          username?: string | null
          xp_points?: number
        }
        Relationships: []
      }
      study_circles: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          is_private: boolean
          member_count: number
          owner_id: string
          slug: string
          title: string
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          is_private?: boolean
          member_count?: number
          owner_id: string
          slug: string
          title: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          is_private?: boolean
          member_count?: number
          owner_id?: string
          slug?: string
          title?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          billing_cycle: string | null
          created_at: string
          id: string
          plan: string | null
          plan_type: string
          renewal_date: string | null
          status: string
          user_id: string
        }
        Insert: {
          billing_cycle?: string | null
          created_at?: string
          id?: string
          plan?: string | null
          plan_type?: string
          renewal_date?: string | null
          status?: string
          user_id: string
        }
        Update: {
          billing_cycle?: string | null
          created_at?: string
          id?: string
          plan?: string | null
          plan_type?: string
          renewal_date?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      user_achievements: {
        Row: {
          achievement_id: string
          created_at: string
          id: string
          unlocked_at: string | null
          user_id: string
        }
        Insert: {
          achievement_id: string
          created_at?: string
          id?: string
          unlocked_at?: string | null
          user_id: string
        }
        Update: {
          achievement_id?: string
          created_at?: string
          id?: string
          unlocked_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      user_challenges: {
        Row: {
          challenge_id: string
          completed: boolean
          completed_at: string | null
          id: string
          joined_at: string
          last_tick_date: string | null
          progress: number
          user_id: string
        }
        Insert: {
          challenge_id: string
          completed?: boolean
          completed_at?: string | null
          id?: string
          joined_at?: string
          last_tick_date?: string | null
          progress?: number
          user_id: string
        }
        Update: {
          challenge_id?: string
          completed?: boolean
          completed_at?: string | null
          id?: string
          joined_at?: string
          last_tick_date?: string | null
          progress?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_challenges_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_events: {
        Row: {
          created_at: string
          id: string
          kind: string
          payload: Json
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          kind: string
          payload?: Json
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          payload?: Json
          user_id?: string
        }
        Relationships: []
      }
      user_memory: {
        Row: {
          favorite_topics: string[]
          last_ayah: number | null
          last_surah_id: number | null
          learning_level: string
          playback_speed: number
          preferred_language: string
          preferred_reciter: string | null
          struggles: string[]
          summary: string
          tone: string
          updated_at: string
          user_id: string
        }
        Insert: {
          favorite_topics?: string[]
          last_ayah?: number | null
          last_surah_id?: number | null
          learning_level?: string
          playback_speed?: number
          preferred_language?: string
          preferred_reciter?: string | null
          struggles?: string[]
          summary?: string
          tone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          favorite_topics?: string[]
          last_ayah?: number | null
          last_surah_id?: number | null
          learning_level?: string
          playback_speed?: number
          preferred_language?: string
          preferred_reciter?: string | null
          struggles?: string[]
          summary?: string
          tone?: string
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
      get_leaderboard: {
        Args: { _limit?: number }
        Returns: {
          avatar: string
          current_level: number
          display_name: string
          is_self: boolean
          streak_count: number
          user_id: string
          xp_points: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "user" | "admin" | "scholar"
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
      app_role: ["user", "admin", "scholar"],
    },
  },
} as const
