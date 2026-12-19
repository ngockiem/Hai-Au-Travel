"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Calendar, MapPin, Search, Users } from "lucide-react";
import CustomSelect from "@/components/CustomSelect";

const MONTH_OPTIONS = [
  { value: "", label: "Chọn ngày dự kiến" },
  { value: "2026-12", label: "Tháng 12 / 2026" },
  { value: "2027-01", label: "Tháng 01 / 2027" },
  { value: "2027-02", label: "Tháng 02 / 2027" },
];

const GUEST_OPTIONS = [
  { value: "2 người lớn", label: "2 người lớn" },
  { value: "Gia đình (4 người)", label: "Gia đình (4 người)" },
  { value: "Nhóm bạn (6+ người)", label: "Nhóm bạn (6+ người)" },
  { value: "1 khách", label: "1 khách" },
];

export default function HeroSearchForm() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [month, setMonth] = useState("");
  const [guests, setGuests] = useState("2 người lớn");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("q", destination.trim());
    if (month) params.set("month", month);
    if (guests) params.set("guests", guests);
    const qs = params.toString();
    router.push(qs ? `/tour?${qs}` : "/tour");
  };

  return (
    <form
      role="search"
      aria-label="Tìm kiếm tour du lịch"
      onSubmit={handleSubmit}
      className="w-full bg-surface rounded-lg shadow-lg p-2.5 md:p-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto] items-stretch lg:items-center gap-2 lg:gap-0"
    >
      <div className="flex items-center gap-3 px-4 py-2.5 border-b lg:border-b-0 lg:border-r border-outline">
        <MapPin className="w-[21px] h-[21px] text-ocean-blue shrink-0" aria-hidden="true" />
        <div className="flex flex-col flex-1 min-w-0">
          <label
            htmlFor="hero-dest"
            className="font-label text-label-sm text-on-surface-muted"
          >
            Điểm đến
          </label>
          <input
            id="hero-dest"
            name="q"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Đà Nẵng, Phú Quốc, Nhật Bản..."
            className="w-full border-0 p-0 text-body-md text-on-surface placeholder:text-on-surface-muted/70 focus:outline-none focus:ring-0 bg-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 px-4 py-2 border-b lg:border-b-0 lg:border-r border-outline">
        <Calendar className="w-[20px] h-[20px] text-ocean-blue shrink-0" aria-hidden="true" />
        <div className="flex flex-col flex-1 min-w-0">
          <span className="font-label text-label-sm text-on-surface-muted">
            Ngày khởi hành
          </span>
          <CustomSelect
            options={MONTH_OPTIONS}
            value={month}
            onChange={setMonth}
            ariaLabel="Chọn tháng khởi hành dự kiến"
            triggerClassName="border-0 p-0 py-0.5 rounded-none shadow-none bg-transparent hover:border-transparent focus-visible:ring-0 text-body-md"
            menuClassName="min-w-[200px]"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 px-4 py-2">
        <Users className="w-[20px] h-[20px] text-ocean-blue shrink-0" aria-hidden="true" />
        <div className="flex flex-col flex-1 min-w-0">
          <span className="font-label text-label-sm text-on-surface-muted">
            Số lượng khách
          </span>
          <CustomSelect
            options={GUEST_OPTIONS}
            value={guests}
            onChange={setGuests}
            ariaLabel="Chọn số lượng khách"
            triggerClassName="border-0 p-0 py-0.5 rounded-none shadow-none bg-transparent hover:border-transparent focus-visible:ring-0 text-body-md"
            menuClassName="min-w-[200px]"
          />
        </div>
      </div>

      <button
        type="submit"
        className="md:col-span-2 lg:col-span-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-lg hover:brightness-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy transition-all cursor-pointer"
      >
        <Search className="w-5 h-5" aria-hidden="true" />
        <span>Tìm tour</span>
      </button>
    </form>
  );
}
