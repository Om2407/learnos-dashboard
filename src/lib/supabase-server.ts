import { createClient } from "@supabase/supabase-js";
import { Course } from "@/types";

// Server-side only Supabase client (used in Server Components)
function createServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing Supabase environment variables. Check your .env.local file."
    );
  }

  return createClient(supabaseUrl, supabaseAnonKey);
}

export async function getCourses(): Promise<Course[]> {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Supabase fetch error:", error.message);
    throw new Error(`Failed to fetch courses: ${error.message}`);
  }

  return data ?? [];
}
