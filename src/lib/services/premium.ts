import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export const AI_FREE_DAILY_LIMIT = 5;
export const FAMILY_MAX_MEMBERS = 6;

export type PlanId = "free" | "premium" | "family";
export type BillingCycle = "monthly" | "yearly";

export interface PlanPricing {
  monthly: number;
  yearly: number; // total per year
}

export const PLAN_PRICING: Record<Exclude<PlanId, "free">, PlanPricing> = {
  premium: { monthly: 8.99, yearly: 71.99 }, // ~33% off
  family: { monthly: 16.99, yearly: 135.99 },
};

/**
 * Lifetime overrides — specific accounts granted a permanent plan,
 * independent of any subscription record. Emails are matched case-insensitively.
 */
const LIFETIME_OVERRIDES: Record<string, Exclude<PlanId, "free">> = {
  "farhaan112266@gmail.com": "family",
};

/** Reactive subscription wrapper. */
export function useCurrentPlan(): {
  plan: PlanId;
  status: "active" | "canceled" | "past_due" | "trialing";
  renewalDate: string | null;
  loading: boolean;
} {
  const { user } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["subscription", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const overridePlan = user?.email
    ? LIFETIME_OVERRIDES[user.email.toLowerCase()]
    : undefined;

  if (overridePlan) {
    return {
      plan: overridePlan,
      status: "active",
      renewalDate: null, // lifetime — never renews
      loading: false,
    };
  }

  return {
    plan: ((data?.plan_type as PlanId) ?? "free"),
    status: ((data?.status as "active" | "canceled" | "past_due" | "trialing") ?? "active"),
    renewalDate: data?.renewal_date ?? null,
    loading: isLoading,
  };
}


export function useIsPremium(): boolean {
  const { plan } = useCurrentPlan();
  return plan === "premium" || plan === "family";
}

/** Count of AI questions asked today by the user — drives free-tier meter. */
export function useAiUsageToday() {
  const { user } = useAuth();
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  return useQuery({
    queryKey: ["ai_usage_today", user?.id, startOfDay.toISOString().slice(0, 10)],
    enabled: !!user,
    queryFn: async () => {
      const { count, error } = await supabase
        .from("ai_questions")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user!.id)
        .gte("created_at", startOfDay.toISOString());
      if (error) throw error;
      return count ?? 0;
    },
  });
}

/**
 * Placeholder upgrade — in production this would create a Stripe/Paddle checkout
 * session via a server function. For now it upserts the subscription locally so
 * the UX flows end-to-end. Replace with real provider integration when ready.
 */
export function useUpdatePlan() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { plan: PlanId; cycle?: BillingCycle }) => {
      const renewal =
        input.plan === "free"
          ? null
          : new Date(
              Date.now() +
                (input.cycle === "yearly" ? 365 : 30) * 24 * 60 * 60 * 1000,
            ).toISOString();
      const { data, error } = await supabase
        .from("subscriptions")
        .upsert(
          {
            user_id: user!.id,
            plan_type: input.plan,
            status: input.plan === "free" ? "canceled" : "active",
            renewal_date: renewal,
          },
          { onConflict: "user_id" },
        )
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["subscription"] });
    },
  });
}

/** Mock billing history — replace with real provider data when wired. */
export interface BillingRecord {
  id: string;
  date: string;
  amount: number;
  description: string;
  status: "paid" | "pending" | "refunded";
}

export function useBillingHistory(): BillingRecord[] {
  const { plan, renewalDate } = useCurrentPlan();
  if (plan === "free") return [];
  const base = renewalDate ? new Date(renewalDate) : new Date();
  const amount = PLAN_PRICING[plan as "premium" | "family"].monthly;
  return Array.from({ length: 3 }).map((_, i) => {
    const d = new Date(base);
    d.setMonth(d.getMonth() - (i + 1));
    return {
      id: `inv_${d.getTime()}`,
      date: d.toISOString(),
      amount,
      description: `${plan === "family" ? "Family" : "Premium"} — Monthly`,
      status: "paid" as const,
    };
  });
}
