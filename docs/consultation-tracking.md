# Consultation tracking

The website records weekly, Eastern-time totals for call taps and accepted consultation forms. It only stores the week, office, one fixed channel label, event, and count. Form success means the existing email provider accepted delivery. Phone tap counts are directional and can include uncompleted calls. No call recording, forwarding numbers, visitor IDs, or ad pixels are used.

For the preview, run Vite with `VITE_SITE_PREVIEW=true`. Call buttons and form submissions simulate the interaction locally. Use invented contact details. The preview does not update the counters or send email.

## Release after preview approval

1. Apply the migration to the existing Supabase project. Deploy both consultation mail functions with the shared tracking module, then publish the website. Leave `VITE_SITE_PREVIEW` unset for production.
2. Verify the production functions and read aggregate counts in the restricted Supabase SQL editor. Use the report below. Confirm receipt in the practice inbox with an authorized test message.
3. When the office confirms the Google Business Profile website link, use `https://drparmardds.com/locations/hamilton/?utm_source=google_maps` to distinguish Maps website traffic. Direct calls from the Maps profile never enter the website counters.

## Office reconciliation

Ask new callers “How did you first hear about us?” On form requests, use the discovery category in the internal notification when the patient has not provided a more reliable answer. Count actual inbound inquiries and newly booked consultations in the practice scheduling system. Keep patient-level records there. Export only weekly totals for reporting. Record a booking once, in the week it was made, with the same source as its inquiry. Use Direct or unknown when no source is available. Keep answered calls and call taps as separate columns, and include confirmed bookings made through either a call or a form.

The accompanying office CSV is a blank worksheet for entering aggregate answered calls and confirmed bookings. Website columns come from this query. Leave unavailable counts blank and enter zero for a verified zero.

```sql
select week_start, office, source,
  sum(total) filter (where event_type = 'call_tap') as website_call_taps,
  sum(total) filter (where event_type = 'form_received') as website_forms_received
from private.consultation_activity
group by week_start, office, source
order by week_start desc, office, source;
```
