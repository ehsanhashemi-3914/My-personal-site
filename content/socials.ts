export type SocialId = "github" | "instagram" | "telegram" | "email" | "phone";

export interface Social {
  id: SocialId;
  label: string;
  handle: string;
  url: string;
  /** Latin handles stay LTR even when the page is right-to-left. */
  ltr?: boolean;
}

export const socials: Social[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@seyed.ehsan.hashemi0",
    // Tracking parameters from the shared link intentionally stripped.
    url: "https://www.instagram.com/seyed.ehsan.hashemi0",
    ltr: true,
  },
  {
    id: "telegram",
    label: "Telegram",
    handle: "@ehsanhashemi110",
    url: "https://t.me/ehsanhashemi110",
    ltr: true,
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@ehsanhashemi-3914",
    url: "https://github.com/ehsanhashemi-3914",
    ltr: true,
  },
  {
    id: "email",
    label: "Email",
    handle: "seyedehsanhashemi.it@gmail.com",
    url: "mailto:seyedehsanhashemi.it@gmail.com",
    ltr: true,
  },
  {
    id: "phone",
    label: "Phone",
    handle: "0993 081 3843",
    url: "tel:+989930813843",
    ltr: true,
  },
];
