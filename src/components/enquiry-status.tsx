"use client";

import { useSearchParams } from "next/navigation";

/**
 * Confirmation / error banner for the enquiry forms.
 *
 * The form posts to /api/enquiries, which redirects back with `?enquiry=<ref>`
 * only after the row is stored. Nothing here can claim a submission that the
 * server did not accept.
 */

const ERROR_COPY: Record<string, string> = {
  invalid: "Some information is missing or not valid. Please check the form.",
  throttled: "Too many submissions from this connection. Please try again later.",
  rejected: "The submission was rejected.",
  server: "Something went wrong while storing your request. Please try again, or call us.",
};

export function EnquiryStatus({ locale }: { locale: "en" | "fr" }) {
  const params = useSearchParams();
  const reference = params.get("enquiry");
  const error = params.get("enquiryError");

  if (reference) {
    return (
      <div
        role="status"
        className="mb-6 border border-success/40 bg-surface-raised p-5 text-[0.9375rem]"
      >
        <p className="font-display font-semibold text-content">
          {locale === "fr" ? "Votre demande a été enregistrée." : "Your request has been received."}
        </p>
        <p className="mt-1 text-content-muted">
          {locale === "fr" ? "Référence : " : "Reference: "}
          <strong className="font-semibold text-content">{reference}</strong>
        </p>
        <p className="mt-2 text-[0.8125rem] text-content-muted">
          {locale === "fr"
            ? "Aucun e-mail automatique n'est envoyé depuis ce site. Nous vous répondons directement à l'adresse indiquée."
            : "No automatic email is sent from this site. We will reply directly to the address you gave."}
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <p
        role="alert"
        className="mb-6 border border-danger/40 bg-danger/5 px-4 py-3 text-[0.875rem] text-danger"
      >
        {ERROR_COPY[error] ?? ERROR_COPY.server}
      </p>
    );
  }

  return null;
}
