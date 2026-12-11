import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";
import { consultationSource, trackOfficeCall } from "@/lib/consultationTracking";

export default function ConsultationTracking() {
  const { search } = useLocation();

  useEffect(() => {
    consultationSource();
  }, [search]);

  useEffect(() => {
    const previewNotice = () => toast.info("Preview only. No call was placed.");
    document.addEventListener("click", trackOfficeCall);
    window.addEventListener("preview-office-call", previewNotice);
    return () => {
      document.removeEventListener("click", trackOfficeCall);
      window.removeEventListener("preview-office-call", previewNotice);
    };
  }, []);

  return null;
}
