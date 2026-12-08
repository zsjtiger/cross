import { createClient } from "@/utils/supabase/client";
import type { Lang } from "@/components/layout/LanguageContext";

export type DemoRequestSource = "consult_modal" | "contact_page" | "auth_register";

export interface DemoRequestInput {
  name: string;
  company: string;
  contact: string;
  topic: string;
  notes?: string;
  source: DemoRequestSource;
  language: Lang;
}

export type SubmitDemoResult =
  | { ok: true }
  | { ok: false; message: string };

export async function submitDemoRequest(
  input: DemoRequestInput
): Promise<SubmitDemoResult> {
  try {
    const supabase = createClient();
    const pagePath =
      typeof window !== "undefined" ? window.location.pathname : "";

    const { error } = await supabase.from("demo_requests").insert({
      name: input.name.trim(),
      company: input.company.trim(),
      contact: input.contact.trim(),
      topic: input.topic.trim(),
      notes: (input.notes ?? "").trim(),
      source: input.source,
      page_path: pagePath,
      language: input.language,
    });

    if (error) {
      return { ok: false, message: error.message };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to submit demo request.",
    };
  }
}
