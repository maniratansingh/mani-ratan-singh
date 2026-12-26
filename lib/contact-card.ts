import { siteContent } from "@/config/content";
import { siteConfig } from "@/config/site";

/** Build a tiny vCard so a visitor can save Mani's contact in one tap. */
export function saveContactCard() {
  const email = siteContent.connect.email;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Singh;Mani Ratan;;;",
    "FN:Mani Ratan Singh",
    `EMAIL;TYPE=INTERNET:${email}`,
    `URL:${siteConfig.url}`,
    `URL:${siteConfig.links.techLab}`,
    `URL:${siteConfig.links.github}`,
    "ADR;TYPE=HOME:;;Ayodhya;Uttar Pradesh;;India",
    `NOTE:${siteConfig.motto}`,
    "END:VCARD",
  ];

  const blob = new Blob([`${lines.join("\r\n")}\r\n`], {
    type: "text/vcard;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Mani-Ratan-Singh.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
