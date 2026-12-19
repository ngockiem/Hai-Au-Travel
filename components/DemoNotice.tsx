import Image from "next/image";

export default function DemoNotice() {
  return (
    <div className="demo-notice" role="note" aria-label="Thông báo trang web mẫu">
      <div className="demo-notice-inner">
        <a
          href="https://nklamweb.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded"
          aria-label="NK làm web"
        >
          <Image
            src="/images/NK.svg"
            alt="NK làm web"
            width={42}
            height={20}
            className="demo-notice-logo"
            referrerPolicy="no-referrer"
            priority
          />
        </a>
        <p className="m-0">
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{" "}
          <a
            href="https://nklamweb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-white/50 underline-offset-2 hover:decoration-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded"
          >
            <strong>NK làm web</strong>
          </a>
          .
        </p>
      </div>
    </div>
  );
}
