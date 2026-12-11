const sourceLabels: Record<string, string> = {
  google_search: "Google Search",
  google_maps: "Google Maps",
  chatgpt: "ChatGPT",
  gemini: "Gemini",
  claude: "Claude",
  instagram: "Instagram",
  other_referral: "Other online referral",
};

export function acquisitionSourceLabel(source: unknown): string {
  return typeof source === "string" && Object.hasOwn(sourceLabels, source)
    ? sourceLabels[source]
    : "Direct or unknown";
}

export async function recordConsultationForm(office: "hamilton" | "virtual", source: unknown) {
  const origin = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!origin || !key) return;

  try {
    const response = await fetch(`${origin}/rest/v1/rpc/record_consultation_form`, {
      method: "POST",
      signal: AbortSignal.timeout(2500),
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        office_name: office,
        source_name: typeof source === "string" ? source.slice(0, 24) : null,
      }),
    });
    if (!response.ok) console.error("Consultation counter could not be updated", response.status);
  } catch {
    console.error("Consultation counter unavailable");
  }
}
