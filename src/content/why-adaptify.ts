/** Section 10 — Why Adaptify. Pemilik isi: Orang B. Sumber: Copy Deck "Why Adaptify", Handoff §10. */
import { todo } from "./todo";
import type { ValueItem } from "./types";

export const whyAdaptify = {
  title: todo("Headline Why Adaptify"),
  values: [
    { title: todo("Value 1 judul"), description: todo("Value 1 deskripsi"), icon: "user-focus" },
    { title: todo("Value 2 judul"), description: todo("Value 2 deskripsi"), icon: "target" },
    { title: todo("Value 3 judul"), description: todo("Value 3 deskripsi"), icon: "chat-insight" },
    { title: todo("Value 4 judul"), description: todo("Value 4 deskripsi"), icon: "link" },
  ] satisfies ValueItem[],
};
