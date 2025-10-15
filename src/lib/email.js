// src/lib/email.js
import emailjs from "@emailjs/browser";

/* EmailJS IDs (same as in your original file) */
export const EMAILJS = {
  serviceId: "service_hwb70tt",
  publicKey: "kMCpke5UBSiVCIYFj",
  contactTemplateId: "template_4xjn62z",
};

emailjs.init(EMAILJS.publicKey);

export function sendEmail(params) {
  return emailjs.send(EMAILJS.serviceId, EMAILJS.contactTemplateId, params);
}
