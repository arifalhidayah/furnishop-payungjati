"use client";
import { useState } from "react";
import { MessageCircle, Building2, User, MapPin, Cloud } from "lucide-react";
import { siteSettings } from "@/lib/settings";
import { buildCustomWALink } from "@/lib/whatsapp";
import toast from "react-hot-toast";

interface InquiryItem {
  id: string;
  customer: string;
  type: "Proyek Kafe / B2B" | "Residensial";
  product: string;
  qty: number;
  city: string;
  fabric: string;
  date: string;
  status: "Baru" | "Follow-up" | "Deal";
}

const INITIAL_INQUIRIES: InquiryItem[] = [
  {
    id: "INQ-104",
    customer: "Kopi Senja Rooftop",
    type: "Proyek Kafe / B2B",
    product: "Set Meja Magic Payung Kafe 2",
    qty: 12,
    city: "Bandung",
    fabric: "Hijau Daun + Sablon Logo",
    date: "Hari ini, 10:15",
    status: "Baru",
  },
  {
    id: "INQ-103",
    customer: "Villa Seminyak Palm",
    type: "Proyek Kafe / B2B",
    product: "Kursi Selonjor Santai Sunbed Tepi Kolam",
    qty: 8,
    city: "Badung, Bali",
    fabric: "Putih Kanvas + Busa Waterproof",
    date: "Kemarin, 16:40",
    status: "Follow-up",
  },
  {
    id: "INQ-102",
    customer: "Bapak Hendra Wijaya",
    type: "Residensial",
    product: "Ayunan Jati Cat Putih Taman Shabby Chic",
    qty: 1,
    city: "Jakarta Selatan",
    fabric: "Duco Putih / Kanvas Putih",
    date: "2 hari lalu",
    status: "Deal",
  },
  {
    id: "INQ-101",
    customer: "Resto Taman Sari",
    type: "Proyek Kafe / B2B",
    product: "Set Payung Kafe Kursi Stacking",
    qty: 10,
    city: "Surabaya",
    fabric: "Cream Natural + Sablon Logo",
    date: "3 hari lalu",
    status: "Deal",
  },
];

export default function AdminOrders() {
  const [inquiries, setInquiries] = useState<InquiryItem[]>(INITIAL_INQUIRIES);

  const cycleStatus = (id: string) => {
    const order: InquiryItem["status"][] = ["Baru", "Follow-up", "Deal"];
    setInquiries((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = order[(order.indexOf(item.status) + 1) % order.length];
        toast.success(`Status ${item.id} diubah ke "${next}"`);
        return { ...item, status: next };
      })
    );
  };

  return (
    <div className="admin-page-container mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#163826] sm:text-3xl">Log Inquiry WhatsApp</h1>
          <p className="mt-1 text-sm text-[#5C665E]">
            Pantau permintaan penawaran proyek kafe, villa, dan pesanan satuan dari tombol WhatsApp.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-semibold text-[#163826]">
          <Cloud className="h-4 w-4 text-[#A66E38]" />
          <span>Siap tersinkron ke tabel D1 `wa_inquiries`</span>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs">
          <div className="text-xs font-bold uppercase tracking-wider text-[#5C665E]">
            Total Inquiry Tercatat
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#163826]">{inquiries.length}</div>
        </div>
        <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs">
          <div className="text-xs font-bold uppercase tracking-wider text-[#5C665E]">
            Permintaan Proyek B2B
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#A66E38]">
            {inquiries.filter((i) => i.type === "Proyek Kafe / B2B").length}
          </div>
        </div>
        <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs">
          <div className="text-xs font-bold uppercase tracking-wider text-[#5C665E]">
            Status Deal / Closing
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#146C35]">
            {inquiries.filter((i) => i.status === "Deal").length}
          </div>
        </div>
      </div>

      {/* Inquiry Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5DDD0] bg-[#FAF7F2] text-[11px] font-bold uppercase tracking-wider text-[#5C665E]">
                <th className="px-5 py-3.5">Pelanggan / Proyek</th>
                <th className="px-4 py-3.5">Produk &amp; Catatan</th>
                <th className="px-4 py-3.5">Qty &amp; Kota</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Tindak Lanjut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EAE0]">
              {inquiries.map((item) => {
                const statusClass =
                  item.status === "Deal"
                    ? "bg-[#1FAF53]/12 text-[#146C35]"
                    : item.status === "Follow-up"
                      ? "bg-[#A66E38]/15 text-[#875628]"
                      : "bg-blue-50 text-blue-700";

                const waFollowUp = buildCustomWALink(
                  siteSettings.waNumber,
                  `Halo ${item.customer}, menindaklanjuti inquiry ${item.product} (${item.qty} set) tujuan ${item.city}.`
                );

                return (
                  <tr key={item.id} className="hover:bg-[#FAF7F2]/60">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#163826]">
                          {item.type === "Proyek Kafe / B2B" ? (
                            <Building2 className="h-4 w-4" />
                          ) : (
                            <User className="h-4 w-4" />
                          )}
                        </span>
                        <div>
                          <div className="font-bold text-[#163826]">{item.customer}</div>
                          <div className="text-[11px] text-[#5C665E]">
                            {item.id} • {item.date}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-semibold text-[#181C19]">{item.product}</div>
                      <div className="mt-0.5 text-xs text-[#5C665E]">{item.fabric}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-bold text-[#163826]">{item.qty} set</div>
                      <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#5C665E]">
                        <MapPin className="h-3 w-3 text-[#A66E38]" />
                        {item.city}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => cycleStatus(item.id)}
                        title="Klik untuk ganti status"
                        className={`rounded-full px-3 py-1 text-xs font-bold transition ${statusClass}`}
                      >
                        {item.status}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <a
                        href={waFollowUp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#1FAF53]/30 bg-[#1FAF53]/10 px-3 py-2 text-xs font-bold text-[#146C35] transition hover:bg-[#1FAF53] hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Follow-up WA</span>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
