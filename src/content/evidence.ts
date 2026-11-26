/**
 * Section 11 — "Mengapa Ini Penting" (external evidence).
 * Pemilik isi: Orang B. Sumber: Handoff §11 dan §43.
 *
 * PENTING: angka hanya dari sumber eksternal yang sudah diverifikasi. Baca caveat di Handoff §11
 * sebelum mengubah wording. Tidak ada testimonial atau metrik internal (Handoff §12, §26).
 */
import { todo } from "./todo";
import type { EvidenceItem } from "./types";

export const evidenceSection = {
  title: todo("Judul section evidence"),
  closingStatement: todo("Closing evidence copy (Handoff §11.4)"),
  followUp: todo("Follow-up closing evidence (Handoff §11.4)"),
};

export const evidence: EvidenceItem[] = [
  {
    id: "numeracy",
    value: todo("Angka evidence 1"),
    description: todo("Deskripsi evidence 1"),
    source: { label: todo("Label sumber 1"), url: todo("URL sumber 1"), verifiedAt: "" },
  },
  {
    id: "learning-loss",
    value: todo("Angka evidence 2"),
    description: todo("Deskripsi evidence 2"),
    source: { label: todo("Label sumber 2"), url: todo("URL sumber 2"), verifiedAt: "" },
  },
  {
    id: "parent-involvement",
    value: todo("Angka/judul evidence 3"),
    description: todo("Deskripsi evidence 3"),
    source: { label: todo("Label sumber 3"), url: todo("URL sumber 3"), verifiedAt: "" },
  },
];
