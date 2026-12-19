"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown, Mail, Phone } from "lucide-react";
import CustomSelect, { type CustomSelectOption } from "@/components/CustomSelect";
import { cn } from "@/lib/utils";

const CONSULT_TOPICS: CustomSelectOption[] = [
  { value: "tour-gia-dinh", label: "Tư vấn tour gia đình / nhóm nhỏ" },
  { value: "tour-doanh-nghiep", label: "Thiết kế tour đoàn công ty" },
  { value: "ho-tro-visa", label: "Hỗ trợ thủ tục visa du lịch" },
  { value: "khac", label: "Thay đổi / hỗ trợ đặt chỗ hiện có" },
];

const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "Đặt tour trước bao lâu để có giá tốt?",
    answer:
      "Với tour trong nước, bạn nên đặt trước 2–3 tuần; với tour nước ngoài như Nhật Bản hoặc Thái Lan vào mùa cao điểm, đặt trước 30–45 ngày giúp giữ vé máy bay giờ đẹp và nhận ưu đãi đặt sớm.",
  },
  {
    id: "faq-2",
    question: "Hải Âu Travel có thiết kế tour riêng cho gia đình không?",
    answer:
      "Có. Nhóm từ 4 khách trở lên có thể yêu cầu điều chỉnh ngày khởi hành, hạng phòng khách sạn và nhịp độ tham quan riêng phù hợp với người lớn tuổi và trẻ nhỏ.",
  },
];

export default function ContactClient() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(CONSULT_TOPICS[0].value);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(["faq-1", "faq-2"]);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
    setFullName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <>
      {/* PAGE INTRODUCTION (Full-width consistent with all screens) */}
      <section className="bg-surface-light border-b border-outline pt-7 pb-9 lg:pt-10 lg:pb-12">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-5">
          <nav
            aria-label="Đường dẫn"
            className="flex items-center gap-2 text-body-sm text-on-surface-muted"
          >
            <Link href="/" className="hover:text-ocean-blue transition-colors">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-deep-navy font-medium">Liên hệ</span>
          </nav>

          <header className="w-full flex flex-col gap-2.5">
            <h1 className="w-full font-display text-display-xl-mobile md:text-headline-lg lg:text-display-xl text-deep-navy">
              Liên hệ &amp; Tư vấn hành trình riêng
            </h1>
            <p className="w-full font-body text-body-md lg:text-body-lg text-on-surface-muted">
              Để lại thông tin chuyến đi hoặc gọi 1900 xxxxxx — chuyên viên Hải Âu
              phản hồi trong 15 phút.
            </p>
          </header>
        </div>
      </section>

      {/* CONSULTATION FORM (7 COLS) + OFFICES & DIRECT CONTACT (5 COLS) */}
      <section className="bg-surface py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Consultation Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <h2 className="font-headline text-headline-md text-deep-navy">
                Gửi yêu cầu tư vấn tour
              </h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                Phù hợp khi bạn cần thiết kế lịch trình riêng cho gia đình, nhóm
                bạn, đoàn công ty hoặc cần hỗ trợ thủ tục visa.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="c-name"
                    className="font-label text-label-md text-deep-navy"
                  >
                    Họ và tên
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn An"
                    className="w-full px-3.5 py-2.5 rounded border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted/70 focus:outline-none focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="c-phone"
                    className="font-label text-label-md text-deep-navy"
                  >
                    Số điện thoại
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0903 123 456"
                    className="w-full px-3.5 py-2.5 rounded border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted/70 focus:outline-none focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="c-email"
                    className="font-label text-label-md text-deep-navy"
                  >
                    Email (không bắt buộc)
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full px-3.5 py-2.5 rounded border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted/70 focus:outline-none focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-navy">
                    Nhu cầu tư vấn
                  </span>
                  <CustomSelect
                    options={CONSULT_TOPICS}
                    value={topic}
                    onChange={setTopic}
                    ariaLabel="Chọn nhu cầu tư vấn"
                    triggerClassName="rounded"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="c-note"
                  className="font-label text-label-md text-deep-navy"
                >
                  Điểm đến dự kiến &amp; ghi chú
                </label>
                <textarea
                  id="c-note"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ví dụ: Gia đình 5 người muốn đi Đà Nẵng – Hội An 4 ngày 3 đêm vào đầu tháng 1/2027..."
                  className="w-full px-3.5 py-2.5 rounded border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted/70 focus:outline-none focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="px-7 py-3 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-lg hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0 transition-[transform,filter] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy"
                >
                  Gửi yêu cầu tư vấn
                </button>
                <span className="font-body text-body-sm text-on-surface-muted">
                  Tư vấn hoàn toàn miễn phí, không ràng buộc đặt cọc.
                </span>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    role="status"
                    className="bg-soft-aqua text-on-soft-aqua rounded-md p-4 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="w-[22px] h-[22px] text-ocean-blue shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-label-lg text-deep-navy">
                        Đã tiếp nhận yêu cầu của bạn
                      </span>
                      <span className="font-body text-body-sm text-deep-navy">
                        Chuyên viên tư vấn Hải Âu Travel sẽ liên hệ qua số điện
                        thoại bạn đã cung cấp trong ít phút.
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

          {/* Right: Direct Contact & Office Locations */}
          <aside className="lg:col-span-5 flex flex-col gap-6 bg-surface-light rounded-md p-7 border border-outline">
            <div className="flex flex-col gap-4 pb-6 border-b border-outline">
              <h2 className="font-title text-title-lg text-deep-navy">
                Kênh hỗ trợ trực tiếp
              </h2>
              <div className="flex flex-col gap-3">
                <a
                  href="tel:1900xxxxxx"
                  className="flex items-center gap-3 text-deep-navy hover:text-ocean-blue transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface border border-outline text-ocean-blue shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-label-sm text-on-surface-muted">
                      Tổng đài tư vấn 24/7
                    </span>
                    <span className="font-title text-title-md tabular-nums">
                      1900 xxxxxx
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:lienhe@nklamweb.com"
                  className="flex items-center gap-3 text-deep-navy hover:text-ocean-blue transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface border border-outline text-ocean-blue shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-label-sm text-on-surface-muted">
                      Email hỗ trợ &amp; đoàn doanh nghiệp
                    </span>
                    <span className="font-title text-title-md break-all">
                      lienhe@nklamweb.com
                    </span>
                  </div>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <h3 className="font-title text-title-md text-deep-navy">
                Hệ thống văn phòng
              </h3>

              <div className="flex flex-col gap-1">
                <span className="text-label-md font-label text-deep-navy font-semibold">
                  Trụ sở TP. Hồ Chí Minh
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  128 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. HCM
                </span>
                <span className="text-body-sm text-ocean-blue tabular-nums">
                  08:00 – 18:30 (Thứ 2 – Thứ 7)
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-label-md font-label text-deep-navy font-semibold">
                  Chi nhánh Hà Nội
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  42 Tràng Tiền, Quận Hoàn Kiếm, Hà Nội
                </span>
                <span className="text-body-sm text-ocean-blue tabular-nums">
                  08:00 – 18:30 (Thứ 2 – Thứ 7)
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* QUICK FAQ */}
      <section
        id="cau-hoi"
        className="bg-surface-light border-t border-outline py-12 lg:py-16 scroll-mt-24"
      >
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-8">
          <header className="w-full flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              Câu hỏi thường gặp
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Giải đáp nhanh về quy trình đặt chỗ, thanh toán và thiết kế tour
              riêng.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="bg-surface rounded-md p-6 border border-outline"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between gap-4 cursor-pointer font-title text-title-md text-deep-navy text-left select-none"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 text-ocean-blue shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="font-body text-body-sm text-on-surface-muted pt-3 text-pretty">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
