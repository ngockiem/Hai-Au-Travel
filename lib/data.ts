export interface TourSchedule {
  date: string;
  label: string;
  seatsLeft: number;
  price: number;
  oldPrice?: number;
  badge?: string;
}

export interface TourItineraryDay {
  day: string;
  title: string;
  activities: { period: string; text: string }[];
}

export interface TourReview {
  quote: string;
  author: string;
  avatar: string;
  dateLabel: string;
  tourLabel?: string;
}

export interface TourItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  excerpt: string;
  region: "domestic" | "international";
  departure: "hcm" | "hanoi" | "danang";
  departureLabel: string;
  departureFullLabel: string;
  destination: "danang" | "phuquoc" | "sapa" | "nhatrang" | "dalat" | "japan" | "thailand" | "singapore";
  destinationLabel: string;
  durationKey: "3n2d" | "4n3d" | "5plus";
  durationShort: string;
  durationFull: string;
  transport: string;
  month: "2026-12" | "2027-01" | "2027-02";
  dateISO: string;
  dateDisplay: string;
  price: number;
  oldPrice?: number;
  discountBadge?: string;
  featured?: boolean;
  isExtra?: boolean;
  order: number;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  searchKeywords: string;
  rating: string;
  reviewCount: number;
  schedules: TourSchedule[];
  itinerary: TourItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  reviews: TourReview[];
}

export interface DestinationCard {
  id: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  query: string;
  gridClass: string;
  heightClass: string;
  large?: boolean;
}

export interface ArticleSection {
  id: string;
  tocLabel: string;
  heading: string;
  paragraphs?: string[];
  callout?: { title: string; text: string };
  listItems?: { title: string; text: string }[];
  checklist?: string[];
  figure?: { src: string; alt: string; caption: string };
}

export interface ArticleItem {
  slug: string;
  title: string;
  shortBreadcrumb: string;
  excerpt: string;
  category: "destination" | "experience" | "cuisine" | "itinerary";
  categoryLabel: string;
  dateDisplay: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  image: string;
  imageAlt: string;
  heroCaption: string;
  featured?: boolean;
  isExtra?: boolean;
  searchKeywords: string;
  intro: string;
  sections: ArticleSection[];
  suggestedTourSlug: string;
  ctaLabel?: string;
  ctaQuery?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  alt: string;
}

export const DESTINATIONS: DestinationCard[] = [
  {
    id: "da-nang",
    name: "Đà Nẵng",
    description: "Thành phố biển năng động, cầu nối Hội An và Bà Nà Hills",
    image: "/images/destination_da_nang_golden_bridge_3x.webp",
    alt: "Cầu Vàng Bà Nà Hills nổi tiếng giữa núi rừng Đà Nẵng",
    query: "Đà Nẵng",
    gridClass: "sm:col-span-2 lg:col-span-7",
    heightClass: "h-[300px] sm:h-[340px] lg:h-[420px]",
    large: true,
  },
  {
    id: "phu-quoc",
    name: "Phú Quốc",
    description: "Đảo ngọc nắng ấm quanh năm và hoàng hôn rực rỡ",
    image: "/images/destination_phu_quoc_3x.webp",
    alt: "Biển xanh cát trắng tại đảo ngọc Phú Quốc",
    query: "Phú Quốc",
    gridClass: "sm:col-span-2 lg:col-span-5",
    heightClass: "h-[300px] sm:h-[340px] lg:h-[420px]",
    large: true,
  },
  {
    id: "da-lat",
    name: "Đà Lạt",
    description: "Cao nguyên se lạnh & rừng thông",
    image: "/images/destination_da_lat_3x.webp",
    alt: "Đồi thông sương sớm và hồ nước tại Đà Lạt",
    query: "Đà Lạt",
    gridClass: "lg:col-span-4",
    heightClass: "h-[250px] lg:h-[290px]",
  },
  {
    id: "nha-trang",
    name: "Nha Trang",
    description: "Vịnh biển đẹp & lặn ngắm san hô",
    image: "/images/destination_nha_trang_3x.webp",
    alt: "Vịnh biển Nha Trang xanh trong",
    query: "Nha Trang",
    gridClass: "lg:col-span-4",
    heightClass: "h-[250px] lg:h-[290px]",
  },
  {
    id: "ha-noi",
    name: "Hà Nội",
    description: "Phố cổ trầm mặc & ẩm thực tinh tế",
    image: "/images/destination_hanoi_3x.webp",
    alt: "Hồ Hoàn Kiếm và cầu Thê Húc tại Hà Nội",
    query: "Hà Nội",
    gridClass: "lg:col-span-4",
    heightClass: "h-[250px] lg:h-[290px]",
  },
  {
    id: "bangkok",
    name: "Bangkok",
    description: "Chợ đêm sôi động & chùa vàng",
    image: "/images/destination_bangkok_3x.webp",
    alt: "Chùa Wat Arun bên sông Chao Phraya Bangkok",
    query: "Bangkok",
    gridClass: "lg:col-span-3",
    heightClass: "h-[250px] lg:h-[290px]",
  },
  {
    id: "singapore",
    name: "Singapore",
    description: "Đô thị xanh hiện đại cho cả gia đình",
    image: "/images/destination_singapore_3x.webp",
    alt: "Marina Bay Sands và Bảo tàng Khoa học Nghệ thuật bên vịnh Marina Singapore",
    query: "Singapore",
    gridClass: "lg:col-span-4",
    heightClass: "h-[250px] lg:h-[290px]",
  },
  {
    id: "nhat-ban",
    name: "Nhật Bản",
    description: "Núi Phú Sĩ, văn hóa truyền thống và bốn mùa rực rỡ",
    image: "/images/destination_japan_mount_fuji_3x.webp",
    alt: "Núi Phú Sĩ cùng hoa anh đào mùa xuân tại Nhật Bản",
    query: "Nhật Bản",
    gridClass: "sm:col-span-2 lg:col-span-5",
    heightClass: "h-[250px] lg:h-[290px]",
  },
];

export const TOURS: TourItem[] = [
  {
    slug: "da-nang-hoi-an-ba-na-hills",
    code: "HA-DAD-43",
    title: "Đà Nẵng – Phố cổ Hội An – Bà Nà Hills",
    shortTitle: "Đà Nẵng – Hội An – Bà Nà Hills",
    subtitle: "Hành trình 4 ngày 3 đêm qua biển Đà Nẵng, Cầu Vàng Bà Nà và đêm phố cổ Hội An đèn lồng.",
    excerpt: "Dạo bước phố cổ Hội An buổi tối, ngắm bình minh trên bãi biển Mỹ Khê và trải nghiệm cáp treo Bà Nà Hills với nhịp độ thong thả cho cả gia đình.",
    region: "domestic",
    departure: "hcm",
    departureLabel: "Từ TP.HCM",
    departureFullLabel: "TP. Hồ Chí Minh",
    destination: "danang",
    destinationLabel: "Đà Nẵng – Hội An",
    durationKey: "4n3d",
    durationShort: "4N3Đ",
    durationFull: "4 ngày 3 đêm",
    transport: "Máy bay & Xe du lịch",
    month: "2026-12",
    dateISO: "2026-12-24",
    dateDisplay: "24/12/2026",
    price: 5490000,
    oldPrice: 6450000,
    discountBadge: "Ưu đãi -15%",
    featured: true,
    order: 1,
    image: "/images/tour_hoi_an_da_nang_3x.webp",
    imageAlt: "Phố cổ Hội An rực rỡ đèn lồng bên dòng sông Hoài",
    gallery: [
      { src: "/images/tour_hoi_an_da_nang_3x.webp", alt: "Phố cổ Hội An rực rỡ đèn lồng bên dòng sông Hoài" },
      { src: "/images/destination_da_nang_golden_bridge_3x.webp", alt: "Cầu Vàng Bà Nà Hills giữa núi rừng Đà Nẵng" },
      { src: "/images/guide_coastal_road_check_in_3x.webp", alt: "Cung đường biển miền Trung nhìn ra làn nước xanh ngọc" },
      { src: "/images/guide_local_vietnamese_cuisine_3x.webp", alt: "Ẩm thực đặc sản miền Trung và Việt Nam" },
    ],
    searchKeywords: "đà nẵng phố cổ hội an bà nà hills cầu vàng mỹ khê",
    rating: "4.9 / 5",
    reviewCount: 128,
    schedules: [
      { date: "24/12/2026", label: "24/12/2026 (Thứ 5)", seatsLeft: 6, price: 5490000, oldPrice: 6450000, badge: "Ưu đãi -15%" },
      { date: "31/12/2026", label: "31/12/2026 (Thứ 5)", seatsLeft: 10, price: 6190000, badge: "Tết Dương lịch" },
      { date: "07/01/2027", label: "07/01/2027 (Thứ 5)", seatsLeft: 12, price: 5490000, oldPrice: 6450000, badge: "Ưu đãi -15%" },
      { date: "14/01/2027", label: "14/01/2027 (Thứ 5)", seatsLeft: 14, price: 5490000, oldPrice: 6450000, badge: "Ưu đãi -15%" },
    ],
    itinerary: [
      {
        day: "Ngày 1",
        title: "TP.HCM – Đà Nẵng – Bán đảo Sơn Trà – Biển Mỹ Khê",
        activities: [
          { period: "Sáng", text: "Bay TP.HCM – Đà Nẵng, dùng bữa trưa đặc sản bánh tráng cuốn thịt heo." },
          { period: "Chiều", text: "Viếng Chùa Linh Ứng (Bán đảo Sơn Trà) và tự do tắm biển Mỹ Khê." },
          { period: "Tối", text: "Thưởng thức hải sản địa phương, dạo bộ cầu Rồng bên sông Hàn." },
        ],
      },
      {
        day: "Ngày 2",
        title: "Bà Nà Hills – Cầu Vàng – Phố cổ Hội An",
        activities: [
          { period: "Sáng", text: "Lên cáp treo Bà Nà Hills, check-in Cầu Vàng, Làng Pháp và dùng buffet trưa." },
          { period: "Chiều", text: "Khởi hành vào Hội An, tham quan Chùa Cầu và Hội quán Phúc Kiến." },
          { period: "Tối", text: "Dùng cơm gà Hội An, dạo phố đèn lồng và thả hoa đăng sông Hoài." },
        ],
      },
      {
        day: "Ngày 3",
        title: "Ngũ Hành Sơn – Rừng dừa Bảy Mẫu – Tự do nghỉ dưỡng",
        activities: [
          { period: "Sáng", text: "Tham quan Ngũ Hành Sơn và trải nghiệm chèo thuyền thúng Rừng dừa Bảy Mẫu." },
          { period: "Chiều & Tối", text: "Tự do nghỉ dưỡng tại khách sạn ven biển hoặc khám phá ẩm thực Đà Nẵng." },
        ],
      },
      {
        day: "Ngày 4",
        title: "Chợ Hàn – Mua sắm đặc sản – Bay về TP.HCM",
        activities: [
          { period: "Sáng", text: "Điểm tâm tại khách sạn, mua sắm đặc sản miền Trung tại Chợ Hàn." },
          { period: "Trưa", text: "Ra sân bay Đà Nẵng đáp chuyến bay về TP.HCM, kết thúc hành trình." },
        ],
      },
    ],
    inclusions: [
      "Vé máy bay khứ hồi TP.HCM – Đà Nẵng (20kg ký gửi).",
      "3 đêm khách sạn 4 sao gần biển Mỹ Khê (2 khách/phòng).",
      "Các bữa ăn theo lịch trình + 1 buffet Bà Nà Hills.",
      "Vé cáp treo Bà Nà, Hội An, Ngũ Hành Sơn & thuyền thúng.",
      "Xe du lịch, hướng dẫn viên & bảo hiểm du lịch 100 triệu.",
    ],
    exclusions: [
      "Chi phí cá nhân, đồ uống gọi thêm, giặt ủi.",
      "Phụ thu phòng đơn (nếu khách ngủ riêng 1 phòng).",
      "Vé bảo tàng sáp hoặc hầm rượu riêng tại Bà Nà.",
      "Tiền bồi dưỡng tùy tâm cho hướng dẫn viên và tài xế.",
    ],
    reviews: [
      {
        quote: "“Lịch trình đi Đà Nẵng – Hội An rất hợp lý, không bị chạy show. Bố mẹ mình lớn tuổi nhưng đi Bà Nà và Hội An vẫn rất thoải mái, đồ ăn ngon.”",
        author: "Chị Nguyễn Ngọc Linh",
        avatar: "/images/avatar_minh_linh_3x.webp",
        dateLabel: "Khởi hành 11/2026",
      },
      {
        quote: "“Khách sạn gần biển Mỹ Khê đi bộ vài phút là tới. Hướng dẫn viên chụp ảnh cho cả đoàn rất có tâm, báo giá trọn gói không phát sinh gì thêm.”",
        author: "Anh Trần Quốc Minh",
        avatar: "/images/avatar_quang_minh_3x.webp",
        dateLabel: "Khởi hành 10/2026",
      },
    ],
  },
  {
    slug: "phu-quoc-nam-dao-cap-treo-hon-thom",
    code: "HA-PQC-32",
    title: "Phú Quốc – Nam Đảo & Cáp treo Hòn Thơm",
    shortTitle: "Phú Quốc – Nam Đảo – Hòn Thơm",
    subtitle: "Kỳ nghỉ 3 ngày 2 đêm thư giãn bên làn nước trong xanh, trải nghiệm cáp treo vượt biển dài nhất thế giới và ngắm hoàng hôn Thị trấn Hoàng Hôn.",
    excerpt: "Khám phá Nam Đảo Phú Quốc, lặn ngắm san hô tại Hòn Móng Tay và nghỉ dưỡng tại resort ven biển cao cấp.",
    region: "domestic",
    departure: "hcm",
    departureLabel: "Từ TP.HCM",
    departureFullLabel: "TP. Hồ Chí Minh",
    destination: "phuquoc",
    destinationLabel: "Phú Quốc",
    durationKey: "3n2d",
    durationShort: "3N2Đ",
    durationFull: "3 ngày 2 đêm",
    transport: "Máy bay & Cano cao tốc",
    month: "2026-12",
    dateISO: "2026-12-26",
    dateDisplay: "26/12/2026",
    price: 4290000,
    oldPrice: 4850000,
    discountBadge: "Ưu đãi -12%",
    order: 2,
    image: "/images/tour_phu_quoc_resort_3x.webp",
    imageAlt: "Cầu gỗ hướng ra biển xanh tại Phú Quốc",
    gallery: [
      { src: "/images/tour_phu_quoc_resort_3x.webp", alt: "Cầu gỗ hướng ra biển xanh tại Phú Quốc" },
      { src: "/images/destination_phu_quoc_3x.webp", alt: "Bãi biển cát trắng nắng ấm Phú Quốc" },
      { src: "/images/guide_coastal_road_check_in_3x.webp", alt: "Khung cảnh biển đảo xanh ngọc" },
      { src: "/images/guide_local_vietnamese_cuisine_3x.webp", alt: "Đặc sản bún quậy và hải sản Phú Quốc" },
    ],
    searchKeywords: "phú quốc nam đảo cáp treo hòn thơm biển đảo nghỉ dưỡng",
    rating: "4.9 / 5",
    reviewCount: 94,
    schedules: [
      { date: "26/12/2026", label: "26/12/2026 (Thứ 7)", seatsLeft: 8, price: 4290000, oldPrice: 4850000, badge: "Ưu đãi -12%" },
      { date: "02/01/2027", label: "02/01/2027 (Thứ 7)", seatsLeft: 10, price: 4690000, badge: "Đầu năm mới" },
      { date: "09/01/2027", label: "09/01/2027 (Thứ 7)", seatsLeft: 14, price: 4290000, oldPrice: 4850000, badge: "Ưu đãi -12%" },
    ],
    itinerary: [
      {
        day: "Ngày 1",
        title: "TP.HCM – Đảo Ngọc Phú Quốc – Hoàng hôn Bãi Trường",
        activities: [
          { period: "Sáng", text: "Bay đến sân bay Phú Quốc, xe đón đoàn thưởng thức gỏi cá trích đặc sản." },
          { period: "Chiều", text: "Nhận phòng resort ven biển, tự do bơi lội và ngắm hoàng hôn tại Bãi Trường." },
          { period: "Tối", text: "Dùng cơm tối hải sản và dạo chợ đêm Dương Đông." },
        ],
      },
      {
        day: "Ngày 2",
        title: "Cano 3 Đảo Nam Phú Quốc – Cáp treo Hòn Thơm – Cầu Hôn",
        activities: [
          { period: "Sáng", text: "Lên cano khám phá Hòn Móng Tay, Hòn Gầm Ghì, lặn ngắm san hô tự nhiên." },
          { period: "Trưa & Chiều", text: "Dùng buffet trên đảo Hòn Thơm, trải nghiệm cáp treo 3 dây vượt biển ngắm toàn cảnh Nam Đảo." },
          { period: "Tối", text: "Check-in Thị trấn Hoàng Hôn và Cầu Hôn lãng mạn." },
        ],
      },
      {
        day: "Ngày 3",
        title: "Vườn tiêu – Nhà thùng nước mắm – Bay về TP.HCM",
        activities: [
          { period: "Sáng", text: "Điểm tâm buffet, tham quan cơ sở sản xuất nước mắm truyền thống và vườn tiêu xanh." },
          { period: "Trưa", text: "Ra sân bay Phú Quốc đáp chuyến bay về lại TP.HCM." },
        ],
      },
    ],
    inclusions: [
      "Vé máy bay khứ hồi TP.HCM – Phú Quốc (20kg ký gửi).",
      "2 đêm resort 4 sao sát biển có hồ bơi và bãi biển riêng.",
      "Vé cáp treo Hòn Thơm khứ hồi + tour cano 3 đảo + buffet trưa.",
      "Xe đưa đón, hướng dẫn viên bản địa & bảo hiểm du lịch trọn gói.",
    ],
    exclusions: [
      "Chi phí cá nhân, nước uống gọi riêng ngoài thực đơn.",
      "Phụ thu phòng đơn hoặc nâng hạng villa hướng biển.",
      "Vé xem show buổi tối ngoài chương trình.",
    ],
    reviews: [
      {
        quote: "“Nhóm bạn 6 người đặt tour Phú Quốc được giảm giá nhóm và hỗ trợ đổi giờ bay rất nhanh. Khách sạn sạch đẹp ngay sát biển, chi phí đúng như báo giá.”",
        author: "Anh Trần Quốc Minh",
        avatar: "/images/avatar_quang_minh_3x.webp",
        dateLabel: "Khởi hành 11/2026",
      },
      {
        quote: "“Cano đi rất êm, nước biển trong vắt, các bé nhà mình mê nhất công viên nước Hòn Thơm.”",
        author: "Chị Lê Thu Hương",
        avatar: "/images/avatar_thu_huong_3x.webp",
        dateLabel: "Khởi hành 10/2026",
      },
    ],
  },
  {
    slug: "ha-noi-sapa-dinh-fansipan",
    code: "HA-SAP-32",
    title: "Hà Nội – Sapa – Đỉnh Fansipan",
    shortTitle: "Hà Nội – Sapa – Fansipan",
    subtitle: "Hành trình 3 ngày 2 đêm chạm mây Tây Bắc, dạo bước bản Cát Cát và chinh phục nóc nhà Đông Dương.",
    excerpt: "Trải nghiệm tiết trời se lạnh vùng cao, ngắm biển mây sớm trên đỉnh Fansipan và thưởng thức lẩu cá hồi đặc sản Sapa.",
    region: "domestic",
    departure: "hanoi",
    departureLabel: "Từ Hà Nội",
    departureFullLabel: "Hà Nội",
    destination: "sapa",
    destinationLabel: "Sapa – Tây Bắc",
    durationKey: "3n2d",
    durationShort: "3N2Đ",
    durationFull: "3 ngày 2 đêm",
    transport: "Xe Limousine cao cấp",
    month: "2026-12",
    dateISO: "2026-12-28",
    dateDisplay: "28/12/2026",
    price: 3650000,
    oldPrice: 4050000,
    discountBadge: "Ưu đãi -10%",
    order: 3,
    image: "/images/tour_sapa_cloud_valley_3x.webp",
    imageAlt: "Ruộng bậc thang xanh mướt trong sương sớm Sapa",
    gallery: [
      { src: "/images/tour_sapa_cloud_valley_3x.webp", alt: "Ruộng bậc thang xanh mướt trong sương sớm Sapa" },
      { src: "/images/post_cover_sapa_sea_of_clouds_3x.webp", alt: "Biển mây bình minh trên thung lũng Sapa" },
      { src: "/images/destination_hanoi_3x.webp", alt: "Điểm khởi hành Hà Nội thanh lịch" },
      { src: "/images/guide_local_vietnamese_cuisine_3x.webp", alt: "Ẩm thực vùng cao Tây Bắc ấm nóng" },
    ],
    searchKeywords: "hà nội sapa đỉnh fansipan tây bắc săn mây bản cát cát",
    rating: "4.8 / 5",
    reviewCount: 76,
    schedules: [
      { date: "28/12/2026", label: "28/12/2026 (Thứ 2)", seatsLeft: 9, price: 3650000, oldPrice: 4050000, badge: "Ưu đãi -10%" },
      { date: "04/01/2027", label: "04/01/2027 (Thứ 2)", seatsLeft: 12, price: 3650000, oldPrice: 4050000, badge: "Ưu đãi -10%" },
      { date: "11/01/2027", label: "11/01/2027 (Thứ 2)", seatsLeft: 15, price: 3650000 },
    ],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Hà Nội – Thị trấn Sapa – Bản Cát Cát",
        activities: [
          { period: "Sáng", text: "Xe Limousine đón tại trung tâm Hà Nội khởi hành theo cao tốc Nội Bài – Lào Cai." },
          { period: "Chiều", text: "Tham quan bản Cát Cát của người H'Mông, thác Tiên Sa và thưởng thức cà phê ngắm thung lũng Mường Hoa." },
          { period: "Tối", text: "Thưởng thức lẩu cá hồi – cá tầm Sapa, dạo Nhà thờ Đá và chợ đêm." },
        ],
      },
      {
        day: "Ngày 2",
        title: "Chinh phục Đỉnh Fansipan – Đèo Ô Quy Hồ",
        activities: [
          { period: "Sáng", text: "Đi tàu hỏa leo núi Mường Hoa và cáp treo lên đỉnh Fansipan 3.143m săn mây." },
          { period: "Chiều", text: "Ngắm hoàng hôn trên đèo Ô Quy Hồ và Cổng Trời Tây Bắc." },
          { period: "Tối", text: "Tự do thư giãn tắm lá thuốc người Dao đỏ và thưởng thức đồ nướng Sapa." },
        ],
      },
      {
        day: "Ngày 3",
        title: "Núi Hàm Rồng – Mua sắm đặc sản – Về Hà Nội",
        activities: [
          { period: "Sáng", text: "Tản bộ vườn hoa Hàm Rồng ngắm toàn cảnh thị trấn trong sương." },
          { period: "Chiều", text: "Khởi hành về lại Hà Nội, trả khách tại điểm đón ban đầu." },
        ],
      },
    ],
    inclusions: [
      "Xe Limousine VIP khứ hồi Hà Nội – Sapa.",
      "2 đêm khách sạn 4 sao trung tâm Sapa view núi.",
      "Vé cáp treo Fansipan khứ hồi + vé tham quan bản Cát Cát.",
      "5 bữa ăn chính đặc sản Tây Bắc + 2 bữa sáng buffet.",
    ],
    exclusions: [
      "Vé tàu hỏa leo núi lên đỉnh (chặng cuối) tùy chọn.",
      "Chi phí cá nhân, tắm lá thuốc, phụ thu phòng đơn.",
    ],
    reviews: [
      {
        quote: "“Xe Limousine rất êm, khách sạn ngay gần Nhà thờ Đá tiện đi bộ. Đoàn gặp đúng hôm trời nắng đẹp săn được biển mây tuyệt vời.”",
        author: "Chị Nguyễn Ngọc Linh",
        avatar: "/images/avatar_minh_linh_3x.webp",
        dateLabel: "Khởi hành 11/2026",
      },
    ],
  },
  {
    slug: "tokyo-nui-phu-si-kyoto-osaka",
    code: "HA-JPN-65",
    title: "Tokyo – Núi Phú Sĩ – Kyoto – Osaka",
    shortTitle: "Tokyo – Phú Sĩ – Kyoto – Osaka",
    subtitle: "Cung đường vàng Nhật Bản 6 ngày 5 đêm: thủ đô hiện đại Tokyo, núi Phú Sĩ hùng vĩ, cố đô Kyoto trầm mặc và ẩm thực Osaka.",
    excerpt: "Trải nghiệm tàu cao tốc Shinkansen, mặc Kimono dạo phố cổ Higashiyama và tắm suối khoáng nóng Onsen truyền thống.",
    region: "international",
    departure: "hcm",
    departureLabel: "Từ TP.HCM",
    departureFullLabel: "TP. Hồ Chí Minh / Hà Nội",
    destination: "japan",
    destinationLabel: "Nhật Bản",
    durationKey: "5plus",
    durationShort: "6N5Đ",
    durationFull: "6 ngày 5 đêm",
    transport: "Vietnam Airlines & Shinkansen",
    month: "2027-01",
    dateISO: "2027-01-05",
    dateDisplay: "05/01/2027",
    price: 28900000,
    order: 4,
    image: "/images/tour_kyoto_autumn_3x.webp",
    imageAlt: "Phố cổ Kyoto với hàng cây lá đỏ Nhật Bản",
    gallery: [
      { src: "/images/tour_kyoto_autumn_3x.webp", alt: "Phố cổ Kyoto với hàng cây lá đỏ Nhật Bản" },
      { src: "/images/destination_japan_mount_fuji_3x.webp", alt: "Núi Phú Sĩ và cảnh quan truyền thống Nhật Bản" },
      { src: "/images/post_cover_japan_packing_checklist_3x.webp", alt: "Chuẩn bị hành trình khám phá Nhật Bản" },
      { src: "/images/guide_local_vietnamese_cuisine_3x.webp", alt: "Trải nghiệm ẩm thực đặc sắc" },
    ],
    searchKeywords: "nhật bản tokyo núi phú sĩ kyoto osaka shinkansen onsen lá đỏ hoa anh đào",
    rating: "4.9 / 5",
    reviewCount: 112,
    schedules: [
      { date: "05/01/2027", label: "05/01/2027 (Thứ 3)", seatsLeft: 5, price: 28900000, badge: "Bay thẳng VNA" },
      { date: "19/01/2027", label: "19/01/2027 (Thứ 3)", seatsLeft: 10, price: 28900000 },
      { date: "09/02/2027", label: "09/02/2027 (Thứ 3)", seatsLeft: 12, price: 29900000, badge: "Tết Nguyên Đán" },
    ],
    itinerary: [
      {
        day: "Ngày 1",
        title: "TP.HCM – Tokyo (Chuyến bay thẳng đêm)",
        activities: [
          { period: "Tối", text: "Tập trung tại sân bay Tân Sơn Nhất, trưởng đoàn hỗ trợ thủ tục bay thẳng đến Tokyo." },
        ],
      },
      {
        day: "Ngày 2",
        title: "Tokyo – Chùa cổ Asakusa – Hoàng cung – Phố Ginza",
        activities: [
          { period: "Sáng", text: "Tham quan chùa Senso-ji, con phố Nakamise và chụp ảnh tháp Tokyo Skytree." },
          { period: "Chiều", text: "Ghé quảng trường Hoàng cung và tự do mua sắm tại khu phố Ginza." },
        ],
      },
      {
        day: "Ngày 3",
        title: "Núi Phú Sĩ – Làng cổ Oshino Hakkai – Tắm Onsen",
        activities: [
          { period: "Sáng", text: "Lên trạm 5 Núi Phú Sĩ (tùy điều kiện thời tiết) và tham quan làng cổ Oshino Hakkai." },
          { period: "Tối", text: "Thưởng thức bữa tối buffet cua tuyết và trải nghiệm tắm khoáng nóng Onsen." },
        ],
      },
      {
        day: "Ngày 4",
        title: "Tàu Shinkansen – Cố đô Kyoto – Phố cổ Higashiyama",
        activities: [
          { period: "Sáng", text: "Trải nghiệm tàu cao tốc Shinkansen đến Kyoto, tham quan Chùa Vàng Kinkaku-ji." },
          { period: "Chiều", text: "Dạo bước phố cổ Higashiyama, Chùa Thanh Thủy và thưởng thức trà xanh Uji." },
        ],
      },
      {
        day: "Ngày 5",
        title: "Osaka – Lâu đài Osaka – Phố ẩm thực Dotonbori",
        activities: [
          { period: "Sáng", text: "Tham quan khuôn viên Lâu đài Osaka và chợ Kuromon." },
          { period: "Chiều & Tối", text: "Tự do mua sắm tại Shinsaibashi và khám phá ẩm thực đường phố Dotonbori." },
        ],
      },
      {
        day: "Ngày 6",
        title: "Sân bay Kansai – Bay về TP.HCM",
        activities: [
          { period: "Sáng", text: "Di chuyển ra sân bay quốc tế Kansai đáp chuyến bay thẳng về Việt Nam." },
        ],
      },
    ],
    inclusions: [
      "Vé máy bay khứ hồi Vietnam Airlines (46kg hành lý ký gửi).",
      "Phí làm Visa du lịch Nhật Bản trọn gói cùng đội ngũ chuyên viên.",
      "4 đêm khách sạn 4 sao tiêu chuẩn Nhật + 1 đêm khách sạn Onsen.",
      "Vé tàu cao tốc Shinkansen, vé tham quan và các bữa ăn chuẩn Nhật.",
    ],
    exclusions: [
      "Tiền tip hướng dẫn viên và tài xế theo thông lệ quốc tế.",
      "Chi phí cá nhân, hành lý quá cước và phụ thu phòng đơn.",
    ],
    reviews: [
      {
        quote: "“Lần đầu đi Nhật Bản cùng con nhỏ nhưng mọi thủ tục visa và lịch trình đều được chuẩn bị kỹ lưỡng. Chắc chắn sẽ tiếp tục chọn Hải Âu Travel cho kỳ nghỉ tới.”",
        author: "Chị Lê Thu Hương",
        avatar: "/images/avatar_thu_huong_3x.webp",
        dateLabel: "Khởi hành 11/2026",
      },
    ],
  },
  {
    slug: "bangkok-pattaya-dao-san-ho",
    code: "HA-THL-54",
    title: "Bangkok – Pattaya – Đảo San Hô",
    shortTitle: "Bangkok – Pattaya – Đảo San Hô",
    subtitle: "Hành trình 5 ngày 4 đêm sôi động tại xứ sở chùa Vàng: du thuyền sông Chao Phraya, chùa Wat Arun và biển xanh đảo Coral.",
    excerpt: "Lịch trình cân bằng giữa văn hóa chùa chiền, tắm biển đảo San Hô và mua sắm thỏa thích tại Bangkok.",
    region: "international",
    departure: "hcm",
    departureLabel: "Từ TP.HCM",
    departureFullLabel: "TP. Hồ Chí Minh",
    destination: "thailand",
    destinationLabel: "Thái Lan",
    durationKey: "5plus",
    durationShort: "5N4Đ",
    durationFull: "5 ngày 4 đêm",
    transport: "Máy bay & Xe du lịch đời mới",
    month: "2027-01",
    dateISO: "2027-01-09",
    dateDisplay: "09/01/2027",
    price: 7890000,
    oldPrice: 8500000,
    discountBadge: "Ưu đãi nhóm",
    order: 5,
    image: "/images/destination_bangkok_3x.webp",
    imageAlt: "Chùa Wat Arun bên sông Chao Phraya Bangkok",
    gallery: [
      { src: "/images/destination_bangkok_3x.webp", alt: "Chùa Wat Arun bên sông Chao Phraya Bangkok" },
      { src: "/images/destination_phu_quoc_3x.webp", alt: "Làn nước xanh trong tại Đảo San Hô" },
      { src: "/images/guide_local_vietnamese_cuisine_3x.webp", alt: "Ẩm thực đặc sắc đường phố" },
      { src: "/images/offer_banner_family_group_3x.webp", alt: "Hành trình lý tưởng cho gia đình và nhóm bạn" },
    ],
    searchKeywords: "bangkok pattaya thái lan đảo san hô chùa vàng wat arun",
    rating: "4.8 / 5",
    reviewCount: 89,
    schedules: [
      { date: "09/01/2027", label: "09/01/2027 (Thứ 7)", seatsLeft: 10, price: 7890000, oldPrice: 8500000, badge: "Ưu đãi -7%" },
      { date: "16/01/2027", label: "16/01/2027 (Thứ 7)", seatsLeft: 14, price: 7890000, oldPrice: 8500000 },
    ],
    itinerary: [
      {
        day: "Ngày 1",
        title: "TP.HCM – Bangkok – Thành phố biển Pattaya",
        activities: [
          { period: "Sáng & Chiều", text: "Bay đến Bangkok, di chuyển về Pattaya tham quan Chợ nổi 4 miền." },
          { period: "Tối", text: "Thưởng thức BBQ hải sản và tự do khám phá phố biển Pattaya." },
        ],
      },
      {
        day: "Ngày 2",
        title: "Đảo San Hô (Coral Island) – Trân Bảo Phật Sơn – Alcazar Show",
        activities: [
          { period: "Sáng", text: "Lên cano ra đảo Coral tắm biển, nghỉ ngơi dưới nắng ấm." },
          { period: "Chiều & Tối", text: "Tham quan Trân Bảo Phật Sơn, thưởng thức Alcazar Show đặc sắc." },
        ],
      },
      {
        day: "Ngày 3",
        title: "Pattaya – Bangkok – Du thuyền sông Chao Phraya",
        activities: [
          { period: "Sáng", text: "Trở về Bangkok, viếng chùa Wat Arun và chùa Thuyền Wat Yannawa." },
          { period: "Tối", text: "Dùng buffet tối trên du thuyền 5 sao ngắm Bangkok lung linh về đêm." },
        ],
      },
      {
        day: "Ngày 4",
        title: "Tự do mua sắm ICONSIAM – CentralWorld – Chợ đêm Jodd Fairs",
        activities: [
          { period: "Cả ngày", text: "Thoải mái mua sắm tại trung tâm thương mại lớn và thưởng thức ẩm thực đêm Bangkok." },
        ],
      },
      {
        day: "Ngày 5",
        title: "Chùa Phật Vàng – Bay về TP.HCM",
        activities: [
          { period: "Sáng", text: "Viếng Chùa Phật Vàng Wat Traimit, ra sân bay đáp chuyến bay về Việt Nam." },
        ],
      },
    ],
    inclusions: [
      "Vé máy bay khứ hồi TP.HCM – Bangkok (20kg hành lý ký gửi).",
      "4 đêm khách sạn 4 sao tiêu chuẩn Thái Lan (2 khách/phòng).",
      "Buffet du thuyền sông Chao Phraya + vé Alcazar Show + cano đảo Coral.",
      "Trưởng đoàn suốt tuyến và bảo hiểm du lịch quốc tế.",
    ],
    exclusions: [
      "Tiền tip hướng dẫn viên và tài xế bản địa.",
      "Các trò chơi thể thao biển tự túc tại đảo Coral.",
    ],
    reviews: [
      {
        quote: "“Lịch trình không ép vào nhiều điểm mua sắm bắt buộc, có nguyên 1 ngày tự do đi ICONSIAM và chợ đêm nên cả nhóm rất thích.”",
        author: "Anh Trần Quốc Minh",
        avatar: "/images/avatar_quang_minh_3x.webp",
        dateLabel: "Khởi hành 11/2026",
      },
    ],
  },
  {
    slug: "nha-trang-vinh-san-ho-vinwonders",
    code: "HA-CXR-43",
    title: "Nha Trang – Vịnh San Hô – VinWonders",
    shortTitle: "Nha Trang – Vịnh San Hô – VinWonders",
    subtitle: "Kỳ nghỉ biển 4 ngày 3 đêm lý tưởng cho gia đình: vịnh biển trong xanh, tắm bùn khoáng nóng và vui chơi trọn ngày tại VinWonders.",
    excerpt: "Khám phá một trong những vịnh biển đẹp nhất thế giới với nhịp độ nghỉ dưỡng êm ái và ẩm thực hải sản tươi ngon.",
    region: "domestic",
    departure: "hanoi",
    departureLabel: "Từ Hà Nội",
    departureFullLabel: "Hà Nội",
    destination: "nhatrang",
    destinationLabel: "Nha Trang",
    durationKey: "4n3d",
    durationShort: "4N3Đ",
    durationFull: "4 ngày 3 đêm",
    transport: "Máy bay & Cano vịnh biển",
    month: "2027-01",
    dateISO: "2027-01-15",
    dateDisplay: "15/01/2027",
    price: 6150000,
    order: 6,
    image: "/images/destination_nha_trang_3x.webp",
    imageAlt: "Vịnh biển Nha Trang xanh trong nhìn từ trên cao",
    gallery: [
      { src: "/images/destination_nha_trang_3x.webp", alt: "Vịnh biển Nha Trang xanh trong nhìn từ trên cao" },
      { src: "/images/guide_coastal_road_check_in_3x.webp", alt: "Cung đường ven biển miền Trung rực nắng" },
      { src: "/images/tour_phu_quoc_resort_3x.webp", alt: "Không gian nghỉ dưỡng ven biển" },
      { src: "/images/guide_local_vietnamese_cuisine_3x.webp", alt: "Hải sản và bún cá Nha Trang" },
    ],
    searchKeywords: "nha trang vịnh san hô vinwonders khánh hòa biển đảo",
    rating: "4.9 / 5",
    reviewCount: 67,
    schedules: [
      { date: "15/01/2027", label: "15/01/2027 (Thứ 6)", seatsLeft: 10, price: 6150000 },
      { date: "22/01/2027", label: "22/01/2027 (Thứ 6)", seatsLeft: 12, price: 6150000 },
    ],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Hà Nội – Nha Trang – Tháp Bà Ponagar",
        activities: [
          { period: "Sáng & Chiều", text: "Bay đến Cam Ranh, tham quan Tháp Bà Ponagar và nhận phòng khách sạn đường Trần Phú." },
          { period: "Tối", text: "Thưởng thức nem nướng Ninh Hòa và dạo biển đêm." },
        ],
      },
      {
        day: "Ngày 2",
        title: "Cano Vịnh San Hô – Làng Chài – Hòn Tằm Tắm Bùn",
        activities: [
          { period: "Sáng", text: "Đi cano ra Vịnh San Hô ngắm san hô và tắm biển nước trong vắt." },
          { period: "Chiều", text: "Thư giãn tắm bùn khoáng nóng cao cấp tại đảo Hòn Tằm." },
        ],
      },
      {
        day: "Ngày 3",
        title: "Vui chơi trọn ngày tại VinWonders Nha Trang",
        activities: [
          { period: "Cả ngày", text: "Qua đảo Hòn Tre vui chơi công viên nước, thủy cung, đồi Vạn Hoa và xem Tata Show buổi tối." },
        ],
      },
      {
        day: "Ngày 4",
        title: "Chợ Đầm – Bay về Hà Nội",
        activities: [
          { period: "Sáng", text: "Tự do tắm biển buổi sáng, mua yến sào và đặc sản tại Chợ Đầm trước khi bay về Hà Nội." },
        ],
      },
    ],
    inclusions: [
      "Vé máy bay khứ hồi Hà Nội – Cam Ranh (20kg ký gửi).",
      "3 đêm khách sạn 4 sao mặt biển Trần Phú.",
      "Vé trọn gói VinWonders + tour cano đảo + vé tắm bùn Hòn Tằm.",
      "Các bữa ăn đặc sản địa phương và bảo hiểm du lịch.",
    ],
    exclusions: [
      "Chi phí cá nhân, lặn bình dưỡng khí tự chọn.",
      "Phụ thu phòng đơn nếu có yêu cầu riêng.",
    ],
    reviews: [
      {
        quote: "“Khách sạn ngay mặt biển rất thoáng, lịch trình ngày đi đảo và ngày đi VinWonders bố trí hợp lý không bị mệt.”",
        author: "Chị Nguyễn Ngọc Linh",
        avatar: "/images/avatar_minh_linh_3x.webp",
        dateLabel: "Khởi hành 10/2026",
      },
    ],
  },
  {
    slug: "da-lat-rung-thong-thung-lung-may",
    code: "HA-DLI-32",
    title: "Đà Lạt – Rừng Thông & Thung Lũng Mây",
    shortTitle: "Đà Lạt – Rừng Thông – Thung Lũng Mây",
    subtitle: "3 ngày 2 đêm giữa cao nguyên se lạnh: săn mây Cầu Đất, cà phê rừng thông bên hồ Tuyền Lâm và ẩm thực đêm phố núi.",
    excerpt: "Trốn nóng cuối tuần với những cung đường rừng thông yên bình, vườn hoa bốn mùa và không gian nghỉ dưỡng ấm cúng.",
    region: "domestic",
    departure: "danang",
    departureLabel: "Từ Đà Nẵng",
    departureFullLabel: "Đà Nẵng",
    destination: "dalat",
    destinationLabel: "Đà Lạt",
    durationKey: "3n2d",
    durationShort: "3N2Đ",
    durationFull: "3 ngày 2 đêm",
    transport: "Máy bay & Xe du lịch",
    month: "2027-02",
    dateISO: "2027-02-02",
    dateDisplay: "02/02/2027",
    price: 3890000,
    oldPrice: 4290000,
    discountBadge: "Ưu đãi đầu xuân",
    order: 7,
    image: "/images/destination_da_lat_3x.webp",
    imageAlt: "Đồi thông và sương sớm bình yên tại Đà Lạt",
    gallery: [
      { src: "/images/destination_da_lat_3x.webp", alt: "Đồi thông và sương sớm bình yên tại Đà Lạt" },
      { src: "/images/post_cover_da_lat_pine_forest_road_3x.webp", alt: "Cung đường rừng thông yên tĩnh trong sương sớm Đà Lạt" },
      { src: "/images/guide_local_vietnamese_cuisine_3x.webp", alt: "Ẩm thực cao nguyên ấm nóng" },
      { src: "/images/offer_banner_family_group_3x.webp", alt: "Khoảnh khắc sum vầy cùng gia đình" },
    ],
    searchKeywords: "đà lạt cao nguyên rừng thông hồ xuân hương hồ tuyền lâm cầu đất",
    rating: "4.9 / 5",
    reviewCount: 84,
    schedules: [
      { date: "02/02/2027", label: "02/02/2027 (Thứ 3)", seatsLeft: 11, price: 3890000, oldPrice: 4290000, badge: "Ưu đãi -9%" },
      { date: "12/02/2027", label: "12/02/2027 (Thứ 6)", seatsLeft: 9, price: 3890000, oldPrice: 4290000 },
    ],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Đà Nẵng – Đà Lạt – Hồ Tuyền Lâm – Thiền Viện Trúc Lâm",
        activities: [
          { period: "Sáng", text: "Bay đến sân bay Liên Khương, thưởng thức buffet rau không giới hạn." },
          { period: "Chiều", text: "Tản bộ bên hồ Tuyền Lâm, viếng Thiền viện Trúc Lâm và uống trà chiều giữa rừng thông." },
          { period: "Tối", text: "Dùng lẩu gà lá é và dạo chợ đêm Đà Lạt." },
        ],
      },
      {
        day: "Ngày 2",
        title: "Đồi chè Cầu Đất – Săn mây – Thung lũng Tình Yêu",
        activities: [
          { period: "Sáng", text: "Đón bình minh và săn mây tại đồi chè Cầu Đất, thưởng thức cà phê rang xay tại vườn." },
          { period: "Chiều", text: "Tham quan Ga Đà Lạt cổ kính và vườn hoa cẩm tú cầu." },
        ],
      },
      {
        day: "Ngày 3",
        title: "Cà phê Hồ Xuân Hương – Chợ Đà Lạt – Bay về",
        activities: [
          { period: "Sáng", text: "Thưởng thức cà phê sáng nhìn ra hồ Xuân Hương, mua mứt và dâu tây trước khi ra sân bay." },
        ],
      },
    ],
    inclusions: [
      "Vé máy bay khứ hồi Đà Nẵng – Đà Lạt (20kg ký gửi).",
      "2 đêm khách sạn 4 sao trung tâm thành phố.",
      "Xe du lịch đời mới, vé tham quan và các bữa ăn đặc sản Đà Lạt.",
    ],
    exclusions: [
      "Đồ uống gọi thêm tại các quán cà phê ngoài chương trình.",
      "Phụ thu phòng đơn và chi phí cá nhân.",
    ],
    reviews: [
      {
        quote: "“Chuyến đi nhẹ nhàng đúng nghĩa nghỉ dưỡng, các quán cà phê rừng thông Hải Âu chọn đều rất yên tĩnh và đẹp.”",
        author: "Chị Lê Thu Hương",
        avatar: "/images/avatar_thu_huong_3x.webp",
        dateLabel: "Khởi hành 11/2026",
      },
    ],
  },
  {
    slug: "singapore-gardens-by-the-bay-sentosa",
    code: "HA-SIN-43",
    title: "Singapore – Gardens by the Bay & Sentosa",
    shortTitle: "Singapore – Gardens by the Bay – Sentosa",
    subtitle: "Hành trình 4 ngày 3 đêm khám phá quốc đảo Sư Tử xanh sạch, hiện đại và thân thiện cho mọi thành viên trong gia đình.",
    excerpt: "Chiêm ngưỡng thác nước Jewel Changi, khu vườn siêu cây Gardens by the Bay và vui chơi tại đảo Sentosa.",
    region: "international",
    departure: "hcm",
    departureLabel: "Từ TP.HCM",
    departureFullLabel: "TP. Hồ Chí Minh",
    destination: "singapore",
    destinationLabel: "Singapore",
    durationKey: "4n3d",
    durationShort: "4N3Đ",
    durationFull: "4 ngày 3 đêm",
    transport: "Máy bay thẳng & Xe du lịch",
    month: "2027-02",
    dateISO: "2027-02-12",
    dateDisplay: "12/02/2027",
    price: 12490000,
    isExtra: true,
    order: 8,
    image: "/images/destination_singapore_3x.webp",
    imageAlt: "Vịnh Marina và Gardens by the Bay tại Singapore",
    gallery: [
      { src: "/images/destination_singapore_3x.webp", alt: "Vịnh Marina và Gardens by the Bay tại Singapore" },
      { src: "/images/offer_banner_family_group_3x.webp", alt: "Điểm đến lý tưởng cho gia đình có trẻ nhỏ" },
      { src: "/images/post_cover_japan_packing_checklist_3x.webp", alt: "Chuẩn bị chuyến du lịch quốc tế gọn nhẹ" },
      { src: "/images/guide_local_vietnamese_cuisine_3x.webp", alt: "Ẩm thực đa văn hóa đặc sắc" },
    ],
    searchKeywords: "singapore gardens by the bay đảo sentosa marina bay sands",
    rating: "4.9 / 5",
    reviewCount: 62,
    schedules: [
      { date: "12/02/2027", label: "12/02/2027 (Thứ 6)", seatsLeft: 8, price: 12490000 },
      { date: "26/02/2027", label: "26/02/2027 (Thứ 6)", seatsLeft: 12, price: 12490000 },
    ],
    itinerary: [
      {
        day: "Ngày 1",
        title: "TP.HCM – Jewel Changi – Công viên Sư Tử Biển",
        activities: [
          { period: "Sáng & Chiều", text: "Bay thẳng đến Singapore, check-in thác nước Rain Vortex tại Jewel Changi và Công viên Merlion." },
          { period: "Tối", text: "Xem nhạc nước ánh sáng Spectra bên vịnh Marina." },
        ],
      },
      {
        day: "Ngày 2",
        title: "Gardens by the Bay – Flower Dome & Cloud Forest",
        activities: [
          { period: "Sáng", text: "Tham quan hai nhà kính Flower Dome và rừng sương mù Cloud Forest." },
          { period: "Chiều & Tối", text: "Khám phá khu phố Chinatown, thưởng thức cơm gà Hải Nam và cháo ếch Singapore." },
        ],
      },
      {
        day: "Ngày 3",
        title: "Đảo Sentosa – Thủy cung S.E.A Aquarium – Đại lộ Orchard",
        activities: [
          { period: "Sáng & Chiều", text: "Vui chơi trên đảo Sentosa, tham quan thủy cung lớn hàng đầu châu Á." },
          { period: "Tối", text: "Tự do mua sắm trên đại lộ Orchard." },
        ],
      },
      {
        day: "Ngày 4",
        title: "Khu phố Kampong Glam – Bay về TP.HCM",
        activities: [
          { period: "Sáng", text: "Dạo phố nghệ thuật Haji Lane, mua sắm miễn thuế tại Changi và bay về TP.HCM." },
        ],
      },
    ],
    inclusions: [
      "Vé máy bay khứ hồi TP.HCM – Singapore (20kg ký gửi).",
      "3 đêm khách sạn 4 sao gần trạm MRT trung tâm.",
      "Vé vào cửa Flower Dome, Cloud Forest & S.E.A Aquarium.",
      "Hướng dẫn viên song ngữ và bảo hiểm du lịch quốc tế.",
    ],
    exclusions: [
      "Vé Universal Studios (tùy chọn đặt thêm).",
      "Tiền tip hướng dẫn viên & tài xế theo thông lệ.",
    ],
    reviews: [
      {
        quote: "“Singapore sạch đẹp, lịch trình di chuyển rất khoa học nên gia đình có trẻ nhỏ đi bộ không hề thấy mệt.”",
        author: "Chị Nguyễn Ngọc Linh",
        avatar: "/images/avatar_minh_linh_3x.webp",
        dateLabel: "Khởi hành 11/2026",
      },
    ],
  },
];

export const HOME_REVIEWS: TourReview[] = [
  {
    quote: "“Gia đình mình đi tour Đà Nẵng – Hội An 4 ngày 3 đêm rất thoải mái. Hướng dẫn viên chu đáo, lịch trình vừa phải nên bố mẹ mình lớn tuổi vẫn theo kịp.”",
    author: "Chị Nguyễn Ngọc Linh",
    avatar: "/images/avatar_minh_linh_3x.webp",
    dateLabel: "11/2026",
    tourLabel: "Tour Đà Nẵng – Hội An",
  },
  {
    quote: "“Nhóm bạn 6 người đặt tour Phú Quốc được giảm giá nhóm và hỗ trợ đổi giờ bay rất nhanh. Khách sạn sạch đẹp ngay sát biển, chi phí đúng như báo giá.”",
    author: "Anh Trần Quốc Minh",
    avatar: "/images/avatar_quang_minh_3x.webp",
    dateLabel: "11/2026",
    tourLabel: "Tour Phú Quốc 3N2Đ",
  },
  {
    quote: "“Lần đầu đi Nhật Bản cùng con nhỏ nhưng mọi thủ tục visa và lịch trình đều được chuẩn bị kỹ lưỡng. Chắc chắn sẽ tiếp tục chọn Hải Âu Travel cho kỳ nghỉ tới.”",
    author: "Chị Lê Thu Hương",
    avatar: "/images/avatar_thu_huong_3x.webp",
    dateLabel: "10/2026",
    tourLabel: "Tour Nhật Bản 6N5Đ",
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    slug: "mua-thu-kyoto-va-5-goc-pho-co-binh-yen",
    title: "Mùa thu Kyoto & 5 góc phố cổ bình yên",
    shortBreadcrumb: "Mùa thu lá đỏ Kyoto",
    excerpt: "Dậy sớm dạo vườn rêu Arashiyama và những con ngõ trà đạo tĩnh lặng ở phố cổ Higashiyama.",
    category: "destination",
    categoryLabel: "Điểm đến",
    dateDisplay: "14/12/2026",
    author: "Minh Linh",
    authorRole: "Hướng dẫn viên & Biên tập tuyến Nhật Bản",
    authorAvatar: "/images/avatar_minh_linh_3x.webp",
    image: "/images/tour_kyoto_autumn_3x.webp",
    imageAlt: "Phố cổ Kyoto mùa thu lá đỏ bình yên tại Nhật Bản",
    heroCaption: "Con dốc đá dẫn vào khu phố cổ Higashiyama lúc 7 giờ sáng — thời điểm ánh nắng đầu ngày vừa chạm vào tán lá phong đỏ.",
    featured: true,
    searchKeywords: "mùa thu lá đỏ kyoto góc phố cổ bình yên nhật bản higashiyama arashiyama",
    intro: "Kyoto vào thu luôn nằm trong danh sách mơ ước của nhiều du khách Việt. Thế nhưng, nếu chỉ đi theo khung giờ cao điểm từ 10 giờ sáng đến 3 giờ chiều ở chùa Thanh Thủy hay rừng trúc Arashiyama, bạn rất dễ bị choáng ngợp bởi dòng người đông đúc. Bí quyết để cảm nhận trọn vẹn vẻ trầm mặc của cố đô nằm ở việc chọn đúng khung giờ và rẽ vào những lối nhỏ ít người qua lại.",
    sections: [
      {
        id: "thoi-diem",
        tocLabel: "1. Thời điểm đẹp nhất ngắm lá đỏ",
        heading: "1. Thời điểm đẹp nhất để ngắm lá đỏ Kyoto",
        paragraphs: [
          "Khác với hoa anh đào nở rộ chỉ trong một tuần, mùa lá đỏ (momiji) tại Kyoto kéo dài hơn từ trung tuần tháng 11 đến hết tuần đầu tháng 12. Nhiệt độ ban ngày dao động khoảng 12–16°C, trời nắng khô ráo rất thuận tiện cho việc đi bộ tham quan.",
        ],
        callout: {
          title: "Kinh nghiệm từ hướng dẫn viên",
          text: "Nếu đi cùng gia đình có người lớn tuổi, bạn nên ưu tiên các hành trình ghé Kyoto vào khoảng 20/11 – 02/12, khi lá phong chuyển đỏ rực ở cả vùng núi Arashiyama lẫn khu vực trung tâm.",
        },
      },
      {
        id: "nam-goc-pho",
        tocLabel: "2. 5 góc phố cổ bình yên buổi sáng",
        heading: "2. 5 góc phố cổ và vườn thiền bình yên nên ghé buổi sáng",
        paragraphs: [
          "Dưới đây là 5 điểm dừng chân giữ được sự tĩnh lặng đặc trưng của Kyoto, phù hợp để tản bộ thong thả trong khoảng 60–90 phút mỗi nơi:",
        ],
        listItems: [
          {
            title: "Con đường Triết học (Philosopher’s Path)",
            text: "Đoạn đường lát đá dài 2km chạy dọc con kênh nhỏ nối chùa Ginkaku-ji và Nanzen-ji. Buổi sáng sớm hầu như chỉ có người dân địa phương dắt chó đi dạo và vài quán cà phê nhỏ vừa mở cửa.",
          },
          {
            title: "Vườn rêu Gio-ji ở sâu trong Arashiyama",
            text: "Nằm tách biệt khỏi trục đường chính ồn ào, ngôi chùa nhỏ phủ đầy thảm rêu xanh mướt dưới tán phong đỏ tạo nên bức tranh tương phản cực kỳ dịu mắt.",
          },
          {
            title: "Ngõ nhỏ Ishibei-koji tại Higashiyama",
            text: "Con ngõ ngắn lát đá cuội với những bức tường gỗ truyền thống và đèn lồng giấy dịu nhẹ, chỉ cách khu Gion sầm uất vài phút đi bộ nhưng yên tĩnh đến bất ngờ.",
          },
          {
            title: "Cầu dẫn nước gạch đỏ tại đền Nanzen-ji",
            text: "Kiến trúc gạch cổ thời Minh Trị nằm giữa rừng phong tạo nên góc chụp ảnh rất khác biệt so với các mái chùa gỗ truyền thống, lại hoàn toàn miễn phí vé vào khuôn viên.",
          },
          {
            title: "Chợ sáng Nishiki trước 10 giờ",
            text: "Ghé chợ lúc các sạp hàng vừa bày biện xong giúp bạn thoải mái thưởng thức đậu phụ nóng, bánh mochi nướng và trà rang hojicha thơm lừng mà không phải xếp hàng dài.",
          },
        ],
        figure: {
          src: "/images/destination_japan_mount_fuji_3x.webp",
          alt: "Cảnh quan Nhật Bản hài hòa giữa kiến trúc truyền thống và thiên nhiên",
          caption: "Các tuyến tham quan Nhật Bản của Hải Âu Travel luôn ưu tiên khung giờ sáng sớm để khách có không gian trải nghiệm thoải mái nhất.",
        },
      },
      {
        id: "am-thuc",
        tocLabel: "3. Trà xanh Uji & ẩm thực Kyoto",
        heading: "3. Thưởng thức trà xanh Uji và bữa cơm kaiseki nhẹ nhàng",
        paragraphs: [
          "Sau một buổi sáng đi bộ, đừng bỏ qua một ấm trà xanh Uji ấm nóng kèm bánh wagashi ngọt thanh. Vào bữa trưa, các nhà hàng gia đình quanh khu vực sông Kamo thường phục vụ thực đơn đậu phụ Kyoto (yudofu) thanh đạm, rất dễ ăn và phù hợp với khẩu vị của người Việt ở nhiều độ tuổi.",
        ],
      },
      {
        id: "luu-y",
        tocLabel: "4. Lưu ý nhỏ khi tham quan",
        heading: "4. Lưu ý nhỏ khi tham quan phố cổ Kyoto",
        checklist: [
          "Mang giày thể thao đế mềm vì đường dốc và khuôn viên chùa tại Kyoto chủ yếu lát đá tự nhiên.",
          "Tôn trọng biển báo không chụp ảnh tại một số ngõ tư nhân thuộc khu vực Gion và giữ giọng nói nhỏ nhẹ.",
          "Chuẩn bị thêm một chiếc khăn choàng hoặc áo khoác gió mỏng vì nhiệt độ giảm khá nhanh sau 4 giờ chiều.",
        ],
      },
    ],
    suggestedTourSlug: "tokyo-nui-phu-si-kyoto-osaka",
    ctaLabel: "Khám phá tour Nhật Bản",
    ctaQuery: "Nhật Bản",
  },
  {
    slug: "ban-do-mon-ngon-hoi-an-da-nang",
    title: "Bản đồ món ngon Hội An – Đà Nẵng từ sáng tới đêm",
    shortBreadcrumb: "Món ngon Hội An – Đà Nẵng",
    excerpt: "Từ tô mì Quảng đậm đà buổi sáng, ly nước mót thảo mộc chiều muộn đến hàng cao lầu hơn 40 năm tuổi trong hẻm nhỏ phố cổ.",
    category: "cuisine",
    categoryLabel: "Ẩm thực địa phương",
    dateDisplay: "11/12/2026",
    author: "Quang Minh",
    authorRole: "Giám đốc Điều hành & Chuyên gia tuyến miền Trung",
    authorAvatar: "/images/avatar_quang_minh_3x.webp",
    image: "/images/guide_local_vietnamese_cuisine_3x.webp",
    imageAlt: "Mâm ẩm thực địa phương Việt Nam phong phú và tươi ngon",
    heroCaption: "Ẩm thực miền Trung ghi dấu bằng hương vị đậm đà, nguyên liệu tươi từ biển và rau sống Trà Quế thơm nồng.",
    searchKeywords: "bản đồ món ngon hội an đà nẵng cao lầu mì quảng bánh tráng cuốn thịt heo",
    intro: "Không cần tìm đến những nhà hàng cầu kỳ, sức hấp dẫn lớn nhất của hành trình Đà Nẵng – Hội An nằm ở những quán ăn gia truyền mở cửa từ sáng sớm đến đêm muộn. Chỉ cần đi theo nhịp bữa ăn của người địa phương, bạn sẽ cảm nhận trọn vẹn tinh hoa ẩm thực xứ Quảng.",
    sections: [
      {
        id: "bua-sang",
        tocLabel: "1. Bữa sáng chuẩn vị xứ Quảng",
        heading: "1. Khởi đầu ngày mới với Mì Quảng & Bún chả cá",
        paragraphs: [
          "Buổi sáng tại Đà Nẵng khó lòng bỏ qua một tô mì Quảng tôm thịt trứng cút với phần nước dùng xâm xấp đậm nghệ và bánh tráng nướng giòn rụm. Nếu thích vị thanh ngọt từ biển, bún chả cá nóng hổi cùng chút mắm ruốc thơm nồng sẽ đánh thức mọi giác quan.",
        ],
      },
      {
        id: "chieu-pho-co",
        tocLabel: "2. Ăn vặt chiều trong phố cổ Hội An",
        heading: "2. Chiều muộn dạo hẻm thưởng thức Cao Lầu & Nước Mót",
        paragraphs: [
          "Sợi cao lầu dai giòn đặc trưng được trộn từ nước giếng Bá Lễ, ăn kèm thịt xá xíu thơm mềm và rau sống Trà Quế. Sau khi dạo qua Chùa Cầu, một ly nước thảo mộc chanh sả mát lành giúp bạn lấy lại năng lượng trước khi phố lên đèn.",
        ],
        callout: {
          title: "Gợi ý từ hướng dẫn viên",
          text: "Các quán cao lầu trong hẻm đường Trần Phú và Thái Phiên thường mở từ 14h00 đến 20h00, không gian mộc mạc và giữ nguyên công thức gia truyền nhiều thập kỷ.",
        },
      },
      {
        id: "luu-y-am-thuc",
        tocLabel: "3. Lưu ý khi thưởng thức ẩm thực",
        heading: "3. Kinh nghiệm đi ăn ngon và tiện lợi cho cả gia đình",
        checklist: [
          "Nên ghé các quán nổi tiếng trước 11h30 trưa hoặc trước 18h00 tối để tránh đợi bàn lâu.",
          "Với gia đình có trẻ nhỏ, có thể dặn quán giảm độ cay vì các món miền Trung thường có sa tế.",
        ],
      },
    ],
    suggestedTourSlug: "da-nang-hoi-an-ba-na-hills",
  },
  {
    slug: "di-sapa-thang-may-dep-nhat-san-may",
    title: "Đi Sapa tháng mấy đẹp nhất? Kinh nghiệm săn mây & chuẩn bị đồ ấm",
    shortBreadcrumb: "Kinh nghiệm săn mây Sapa",
    excerpt: "Gợi ý khung thời gian lý tưởng để đón biển mây trên đỉnh Fansipan và cách chọn lớp áo giữ nhiệt gọn nhẹ cho gia đình có trẻ nhỏ.",
    category: "experience",
    categoryLabel: "Kinh nghiệm đi tour",
    dateDisplay: "08/12/2026",
    author: "Thu Hương",
    authorRole: "Trưởng bộ phận Tư vấn & Chăm sóc Khách hàng",
    authorAvatar: "/images/avatar_thu_huong_3x.webp",
    image: "/images/post_cover_sapa_sea_of_clouds_3x.webp",
    imageAlt: "Ruộng bậc thang Sapa ẩn hiện trong mây sớm",
    heroCaption: "Biển mây trắng bồng bềnh tràn qua thung lũng Mường Hoa vào sáng sớm mùa đông tại Sapa.",
    searchKeywords: "đi sapa tháng mấy đẹp nhất săn mây trang phục fansipan",
    intro: "Mỗi mùa trong năm, Sapa lại khoác lên mình một vẻ đẹp rất riêng — từ mùa lúa chín vàng rực tháng 9 đến mùa biển mây kỳ ảo tháng 11 – tháng 2. Nắm rõ đặc trưng thời tiết sẽ giúp gia đình bạn chuẩn bị trang phục gọn nhẹ mà vẫn ấm áp suốt chuyến đi.",
    sections: [
      {
        id: "mua-dep-nhat",
        tocLabel: "1. Chọn thời điểm phù hợp sở thích",
        heading: "1. Các khung thời gian đẹp nhất tại Sapa",
        paragraphs: [
          "Tháng 9 – tháng 10 là mùa lúa chín trên các triền ruộng bậc thang Tả Van, Lao Chải. Từ tháng 11 đến tháng 2 năm sau là mùa săn mây lý tưởng nhất trên đỉnh Fansipan và đèo Ô Quy Hồ khi nền nhiệt hạ thấp và độ ẩm cao.",
        ],
      },
      {
        id: "trang-phuc",
        tocLabel: "2. Quy tắc mặc đồ nhiều lớp",
        heading: "2. Cách phối đồ giữ ấm gọn nhẹ cho cả nhà",
        checklist: [
          "Áo giữ nhiệt mỏng sát người kết hợp áo len/nỉ và áo khoác gió chống thấm nước bên ngoài.",
          "Giày thể thao chống trượt để tự tin di chuyển trên các bậc đá ẩm sương ở bản Cát Cát.",
          "Khăn len, mũ ấm và miếng dán giữ nhiệt khi đi cáp treo lên đỉnh Fansipan.",
        ],
      },
    ],
    suggestedTourSlug: "ha-noi-sapa-dinh-fansipan",
  },
  {
    slug: "phu-quoc-mua-nang-dep-nam-dao-hay-bac-dao",
    title: "Phú Quốc mùa nắng đẹp: Chọn Nam Đảo hay Bắc Đảo cho gia đình?",
    shortBreadcrumb: "Chọn Nam Đảo hay Bắc Đảo Phú Quốc",
    excerpt: "So sánh nhanh trải nghiệm nghỉ dưỡng, bãi biển và thời gian di chuyển giữa hai khu vực để bạn chọn đúng lịch trình 3 ngày 2 đêm.",
    category: "destination",
    categoryLabel: "Điểm đến",
    dateDisplay: "04/12/2026",
    author: "Minh Linh",
    authorRole: "Biên tập viên Cẩm nang Hải Âu Travel",
    authorAvatar: "/images/avatar_minh_linh_3x.webp",
    image: "/images/destination_phu_quoc_3x.webp",
    imageAlt: "Biển xanh và hoàng hôn rực rỡ tại Phú Quốc",
    heroCaption: "Từ tháng 11 đến tháng 4 hàng năm là mùa khô nắng đẹp, biển êm nhất trên đảo ngọc Phú Quốc.",
    searchKeywords: "phú quốc mùa nắng đẹp chọn nam đảo hay bắc đảo gia đình",
    intro: "Phú Quốc có chiều dài đảo gần 50km, nên việc chọn khu vực lưu trú phù hợp sẽ tiết kiệm rất nhiều thời gian di chuyển cho các gia đình đi ngắn ngày.",
    sections: [
      {
        id: "nam-dao",
        tocLabel: "1. Nam Đảo: Biển đẹp & Cáp treo Hòn Thơm",
        heading: "1. Nam Đảo — Thiên đường đảo nhỏ và hoàng hôn lãng mạn",
        paragraphs: [
          "Nam Đảo nổi tiếng với Bãi Kem, Bãi Sao cát trắng mịn cùng cụm quần đảo An Thới lý tưởng cho tour cano lặn ngắm san hô. Khu vực Thị trấn Hoàng Hôn và cáp treo Hòn Thơm mang đến nhiều góc check-in ấn tượng cho nhóm bạn trẻ và cặp đôi.",
        ],
      },
      {
        id: "bac-dao",
        tocLabel: "2. Bắc Đảo: Vui chơi giải trí cho trẻ nhỏ",
        heading: "2. Bắc Đảo — Công viên chủ đề và Safari bán hoang dã",
        paragraphs: [
          "Nếu gia đình có các bé nhỏ yêu thích động vật và công viên nước, Bắc Đảo sở hữu Vinpearl Safari và VinWonders rất thuận tiện để vui chơi trọn một ngày mà không phải đi xa.",
        ],
      },
    ],
    suggestedTourSlug: "phu-quoc-nam-dao-cap-treo-hon-thom",
  },
  {
    slug: "48-gio-thong-tha-o-ha-noi",
    title: "48 giờ thong thả ở Hà Nội: Cà phê phố cổ, hồ Tây và ẩm thực mùa đông",
    shortBreadcrumb: "48 giờ thong thả ở Hà Nội",
    excerpt: "Lịch trình cuối tuần nhẹ nhàng dành cho cặp đôi hoặc nhóm bạn muốn cảm nhận nhịp sống chậm rãi của thủ đô.",
    category: "itinerary",
    categoryLabel: "Lịch trình gợi ý",
    dateDisplay: "29/11/2026",
    author: "Quang Minh",
    authorRole: "Giám đốc Điều hành Hải Âu Travel",
    authorAvatar: "/images/avatar_quang_minh_3x.webp",
    image: "/images/post_cover_hanoi_old_quarter_coffee_3x.webp",
    imageAlt: "Góc phố cổ Hà Nội trầm mặc và bình yên",
    heroCaption: "Một buổi sáng se lạnh bên ban công nhìn xuống phố cổ Hà Nội cùng ly cà phê trứng ấm nóng.",
    searchKeywords: "48 giờ thong thả ở hà nội cà phê phố cổ hồ tây ẩm thực mùa đông",
    intro: "Hà Nội đẹp nhất khi bạn không vội vã. Chỉ cần hai ngày cuối tuần, tản bộ quanh Hồ Gươm buổi sớm, đạp xe ven Hồ Tây lúc chiều tà và ngồi vỉa hè thưởng thức món ngon nóng hổi đã đủ tạo nên kỷ niệm khó quên.",
    sections: [
      {
        id: "ngay-1-hn",
        tocLabel: "1. Ngày 1: Phố cổ & Hồ Hoàn Kiếm",
        heading: "1. Ngày 1: Bắt đầu bằng Phở sáng & Cà phê trứng",
        paragraphs: [
          "Đi bộ quanh hồ Hoàn Kiếm từ 7 giờ sáng, ghé một quán phở bò truyền thống rồi thưởng thức ly cà phê trứng béo thơm trên phố Nguyễn Hữu Huân. Buổi chiều thích hợp để thăm Văn Miếu – Quốc Tử Giám và Hoàng thành Thăng Long.",
        ],
      },
      {
        id: "ngay-2-hn",
        tocLabel: "2. Ngày 2: Hoàng hôn Hồ Tây",
        heading: "2. Ngày 2: Đạp xe ven Hồ Tây và ẩm thực phố đêm",
        paragraphs: [
          "Dành buổi chiều thư giãn dọc đường Thanh Niên, ghé chùa Trấn Quốc đón ánh nắng vàng dịu cuối ngày trước khi thưởng thức bún chả hoặc chả cá Lã Vọng cho bữa tối chia tay thủ đô.",
        ],
      },
    ],
    suggestedTourSlug: "ha-noi-sapa-dinh-fansipan",
  },
  {
    slug: "checklist-hanh-ly-giay-to-tour-nhat-ban",
    title: "Checklist chuẩn bị hành lý & giấy tờ khi đi tour Nhật Bản lần đầu",
    shortBreadcrumb: "Checklist đi tour Nhật Bản",
    excerpt: "Những lưu ý quan trọng về thẻ thanh toán, sim 4G, ổ cắm điện và quy định hành lý ký gửi để chuyến đi suôn sẻ từ sân bay.",
    category: "experience",
    categoryLabel: "Kinh nghiệm đi tour",
    dateDisplay: "22/11/2026",
    author: "Thu Hương",
    authorRole: "Trưởng bộ phận Tư vấn & Visa",
    authorAvatar: "/images/avatar_thu_huong_3x.webp",
    image: "/images/post_cover_japan_packing_checklist_3x.webp",
    imageAlt: "Hành lý gọn nhẹ, máy ảnh và hộ chiếu chuẩn bị cho chuyến du lịch Nhật Bản",
    heroCaption: "Sắp xếp hành lý khoa học giúp bạn thoải mái di chuyển giữa các chặng tàu Shinkansen và sân bay.",
    searchKeywords: "checklist chuẩn bị hành lý giấy tờ đi tour nhật bản lần đầu visa sim 4g",
    intro: "Đi du lịch Nhật Bản lần đầu luôn mang lại nhiều háo hức. Để tránh bỡ ngỡ tại sân bay hay các ga tàu, Hải Âu Travel tổng hợp danh sách những vật dụng thiết yếu cần kiểm tra trước ngày khởi hành 3 ngày.",
    sections: [
      {
        id: "giay-to",
        tocLabel: "1. Giấy tờ & Thanh toán",
        heading: "1. Hộ chiếu, Visa và tiền mặt Yên Nhật",
        checklist: [
          "Hộ chiếu còn hạn ít nhất 6 tháng kèm visa Nhật Bản và bản sao bảo hiểm du lịch.",
          "Đổi sẵn một ít tiền mặt Yên Nhật (JPY) để dùng tại chợ truyền thống, đền chùa và máy bán hàng tự động.",
          "Thẻ tín dụng Visa/Mastercard mở tính năng thanh toán quốc tế để mua sắm miễn thuế.",
        ],
      },
      {
        id: "thiet-bi",
        tocLabel: "2. Ổ cắm điện & Kết nối Internet",
        heading: "2. Ổ cắm chân dẹt 110V và eSIM tốc độ cao",
        paragraphs: [
          "Nhật Bản sử dụng điện áp 100V và ổ cắm 2 chấu dẹt (loại A). Hầu hết sạc điện thoại, máy ảnh hiện đại đều hỗ trợ dải điện 100V–240V, bạn chỉ cần mang thêm đầu chuyển chấu dẹt gọn nhẹ và pin dự phòng đặt trong hành lý xách tay.",
        ],
      },
    ],
    suggestedTourSlug: "tokyo-nui-phu-si-kyoto-osaka",
  },
  {
    slug: "da-lat-dau-xuan-cung-duong-hoa-doi-thong",
    title: "Đà Lạt đầu xuân: Những cung đường hoa và đồi thông yên tĩnh",
    shortBreadcrumb: "Đà Lạt đầu xuân",
    excerpt: "Gợi ý các góc săn sương sớm quanh hồ Tuyền Lâm và những quán cà phê gỗ nhìn ra thung lũng thông xanh.",
    category: "destination",
    categoryLabel: "Điểm đến",
    dateDisplay: "18/11/2026",
    author: "Minh Linh",
    authorRole: "Biên tập viên Cẩm nang Hải Âu Travel",
    authorAvatar: "/images/avatar_minh_linh_3x.webp",
    image: "/images/post_cover_da_lat_pine_forest_road_3x.webp",
    imageAlt: "Cung đường rừng thông yên tĩnh trong sương sớm Đà Lạt",
    heroCaption: "Ánh nắng sớm xuyên qua tán thông dọc cung đường ven hồ Tuyền Lâm đầy thơ mộng.",
    searchKeywords: "đà lạt đầu xuân những cung đường hoa đồi thông yên tĩnh hồ tuyền lâm",
    intro: "Tháng 1 đến tháng 3 là thời khắc Đà Lạt dịu dàng nhất trong năm: bầu trời trong xanh, nắng ấm ban ngày, sương mỏng buổi sớm và những hàng mai anh đào nở hồng dọc triền dốc.",
    sections: [
      {
        id: "cung-duong-hoa",
        tocLabel: "1. Cung đường hoa mai anh đào",
        heading: "1. Những cung đường dạo bộ đẹp nhất đầu xuân",
        paragraphs: [
          "Con đường Trần Hưng Đạo, dốc Đa Quý và trục đường chạy quanh hồ Tuyền Lâm là nơi tập trung nhiều hàng cây cổ thụ và hoa nở rực rỡ nhất, lại rất thoáng đãng để gia đình thong thả chụp ảnh.",
        ],
      },
      {
        id: "ca-phe-thong",
        tocLabel: "2. Quán cà phê giữa rừng thông",
        heading: "2. Dành một buổi sáng không lịch trình bên thung lũng thông",
        paragraphs: [
          "Thay vì đi quá nhiều điểm trong một ngày, hãy dành trọn buổi sáng ngồi bên ban công gỗ, nhâm nhi ly cà phê cầu đất nóng hổi và lắng nghe tiếng gió qua đồi thông.",
        ],
      },
    ],
    suggestedTourSlug: "da-lat-rung-thong-thung-lung-may",
  },
  {
    slug: "nha-trang-4-ngay-3-dem-nghi-duong-vinh-bien",
    title: "Nha Trang 4 ngày 3 đêm: Kết hợp nghỉ dưỡng vịnh biển & đảo san hô",
    shortBreadcrumb: "Lịch trình Nha Trang 4N3Đ",
    excerpt: "Sắp xếp thời gian hợp lý giữa ngày đi cano tham quan đảo và buổi chiều thư giãn tại resort ven biển.",
    category: "itinerary",
    categoryLabel: "Lịch trình gợi ý",
    dateDisplay: "12/11/2026",
    author: "Quang Minh",
    authorRole: "Giám đốc Điều hành Hải Âu Travel",
    authorAvatar: "/images/avatar_quang_minh_3x.webp",
    image: "/images/destination_nha_trang_3x.webp",
    imageAlt: "Vịnh biển Nha Trang trong xanh",
    heroCaption: "Vịnh Nha Trang nhìn từ trên cao với làn nước xanh ngọc và những hòn đảo hiền hòa.",
    isExtra: true,
    searchKeywords: "nha trang 4 ngày 3 đêm lặn ngắm san hô vịnh biển nghỉ dưỡng",
    intro: "Bí quyết để chuyến đi Nha Trang 4 ngày 3 đêm thật sự thư giãn là xen kẽ ngày hoạt động ngoài trời với những buổi chiều nghỉ ngơi, tắm bùn khoáng nóng phục hồi năng lượng.",
    sections: [
      {
        id: "can-bang-lich",
        tocLabel: "1. Nhịp độ tham quan hợp lý",
        heading: "1. Phân bổ 4 ngày trọn vẹn mà không vội vã",
        paragraphs: [
          "Ngày 1 nhận phòng và tắm biển Trần Phú; Ngày 2 đi cano Vịnh San Hô buổi sáng và tắm bùn Hòn Tằm buổi chiều; Ngày 3 vui chơi VinWonders; Ngày 4 mua sắm đặc sản Chợ Đầm trước khi ra sân bay Cam Ranh.",
        ],
      },
    ],
    suggestedTourSlug: "nha-trang-vinh-san-ho-vinwonders",
  },
  {
    slug: "am-thuc-duong-pho-bangkok-yaowarat",
    title: "Một tối khám phá ẩm thực đường phố Bangkok quanh phố tàu Yaowarat",
    shortBreadcrumb: "Ẩm thực đêm Bangkok",
    excerpt: "Gợi ý các món ăn nhất định phải thử và khung giờ thuận tiện nhất để đi bộ khám phá khu ẩm thực đêm nổi tiếng.",
    category: "cuisine",
    categoryLabel: "Ẩm thực địa phương",
    dateDisplay: "05/11/2026",
    author: "Thu Hương",
    authorRole: "Trưởng bộ phận Tư vấn & Visa",
    authorAvatar: "/images/avatar_thu_huong_3x.webp",
    image: "/images/destination_bangkok_3x.webp",
    imageAlt: "Chùa Wat Arun và sông Chao Phraya Bangkok",
    heroCaption: "Bangkok rực rỡ ánh đèn và hương vị ẩm thực đường phố quyến rũ khi hoàng hôn buông xuống.",
    isExtra: true,
    searchKeywords: "bangkok thiên đường ẩm thực đường phố khu phố tàu yaowarat thái lan",
    intro: "Khi ánh đèn neon trên trục đường Yaowarat bật sáng từ 18 giờ tối, hàng trăm gian hàng hải sản nướng, hủ tiếu tiêu cay, xôi xoài và chè nóng tạo nên bức tranh ẩm thực sống động bậc nhất Đông Nam Á.",
    sections: [
      {
        id: "mon-nen-thu",
        tocLabel: "1. Các món đặc trưng tại Yaowarat",
        heading: "1. Top món ngon không thể bỏ lỡ khi dạo phố đêm Bangkok",
        checklist: [
          "Pad Thai xào chảo lửa lớn thơm mùi me và đậu phộng rang.",
          "Xôi xoài nước cốt dừa béo ngậy cùng nước ép lựu tươi mát lạnh.",
          "Hải sản nướng chấm nước sốt xanh chua cay chuẩn vị Thái.",
        ],
      },
    ],
    suggestedTourSlug: "bangkok-pattaya-dao-san-ho",
  },
];

export const HOME_BLOG_FEATURED = {
  slug: "mua-thu-kyoto-va-5-goc-pho-co-binh-yen",
  category: "Địa điểm check-in",
  title: "5 cung đường biển đẹp nhất miền Trung cho chuyến đi cuối năm",
  excerpt: "Tổng hợp những đoạn đường ven biển thoáng đãng, điểm dừng chân ngắm bình minh và gợi ý lịch trình di chuyển thuận tiện nhất.",
  image: "/images/guide_coastal_road_check_in_3x.webp",
  alt: "Cung đường biển miền Trung nhìn ra làn nước xanh ngọc",
  href: "/cam-nang/ban-do-mon-ngon-hoi-an-da-nang",
};

export const HOME_BLOG_SECONDARY = [
  {
    category: "Kinh nghiệm du lịch",
    title: "Đi Đà Lạt tháng nào đẹp nhất và cần chuẩn bị trang phục gì?",
    image: "/images/destination_da_lat_3x.webp",
    alt: "Đồi thông Đà Lạt buổi sáng sớm",
    href: "/cam-nang/da-lat-dau-xuan-cung-duong-hoa-doi-thong",
  },
  {
    category: "Ẩm thực địa phương",
    title: "Bản đồ ẩm thực phố cổ Hà Nội cho người lần đầu ghé thăm",
    image: "/images/guide_local_vietnamese_cuisine_3x.webp",
    alt: "Phở truyền thống Việt Nam cùng rau thơm tươi",
    href: "/cam-nang/48-gio-thong-tha-o-ha-noi",
  },
  {
    category: "Lịch trình tham khảo",
    title: "Gợi ý lịch trình 6 ngày khám phá Tokyo – Phú Sĩ – Kyoto trọn vẹn",
    image: "/images/destination_japan_mount_fuji_3x.webp",
    alt: "Núi Phú Sĩ và hoa anh đào tại Nhật Bản",
    href: "/cam-nang/mua-thu-kyoto-va-5-goc-pho-co-binh-yen",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Trần Quang Minh",
    role: "Giám đốc Điều hành · 12 năm kinh nghiệm",
    bio: "Phụ trách khảo sát tuyến điểm mới và kiểm soát chất lượng đối tác hàng không, lưu trú tại Việt Nam và Đông Nam Á.",
    avatar: "/images/avatar_quang_minh_3x.webp",
    alt: "Anh Trần Quang Minh — Giám đốc Điều hành",
  },
  {
    name: "Nguyễn Minh Linh",
    role: "Trưởng tuyến Nhật Bản – Hàn Quốc",
    bio: "Thông thạo tiếng Nhật và văn hóa bản địa, chuyên thiết kế các hành trình mùa lá đỏ và hoa anh đào nhịp độ thư thả cho gia đình.",
    avatar: "/images/avatar_minh_linh_3x.webp",
    alt: "Chị Nguyễn Minh Linh — Trưởng tuyến Đông Bắc Á",
  },
  {
    name: "Lê Thu Hương",
    role: "Trưởng bộ phận Tư vấn & Visa",
    bio: "Hỗ trợ chuẩn bị hồ sơ visa, điều chỉnh vé bay linh hoạt và giải đáp nhanh mọi yêu cầu đặc biệt của khách đoàn lẫn khách lẻ.",
    avatar: "/images/avatar_thu_huong_3x.webp",
    alt: "Chị Lê Thu Hương — Quản lý Chăm sóc Khách hàng",
  },
];

export function getTourBySlug(slug: string): TourItem | undefined {
  return TOURS.find((t) => t.slug === slug);
}

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
