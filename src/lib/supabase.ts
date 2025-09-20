import { supabase as sb } from "@/integrations/supabase/client";

// Loosen types for legacy imports to prevent TS conflicts with evolving DB schema
export const supabase: unknown = sb;
export type { Database } from "@/integrations/supabase/types";
