/* UniPick bilingual i18n (VI / EN) */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'unipick_lang';

  const DICT = {
    vi: {
      brand_tagline: 'Sinh viên mua gì? – Đáng từng đồng, bền từng món',
      brand_sub: 'Chọn đồ cân bằng giá & chất cho sinh viên ở trọ',
      nav_categories: 'Danh mục sản phẩm',
      nav_home: 'Trang chủ',
      nav_hot: 'Sản phẩm hot',
      nav_newest: 'Mới nhất',
      nav_top_rated: 'Đánh giá cao',
      nav_under_100k: 'Dưới 100k',
      nav_about: 'Giới thiệu',
      nav_contact: 'Liên hệ',
      search_placeholder: 'Tìm sản phẩm sinh viên nên mua…',
      search_btn: 'Tìm kiếm',
      search_empty: 'Không tìm thấy sản phẩm phù hợp',
      search_view_all: 'Xem tất cả kết quả cho "{q}"',
      search_clear: 'Xóa',
      menu_toggle: 'Mở menu',
      lang_label: 'Ngôn ngữ',
      follow_tiktok: 'TikTok UniPick',
      follow_facebook: 'Facebook UniPick',

      hero_badge: 'Gợi ý thật cho sinh viên',
      hero_title_1: 'UniPick – Sinh Viên Mua Gì?',
      hero_desc_1: 'Tuyển chọn đồ dùng giá tốt, dùng bền cho năm tháng ở trọ. Xem lưu ý kỹ rồi bấm qua sàn mua ngay.',
      hero_title_2: 'Đáng từng đồng – Bền từng món',
      hero_desc_2: 'Tổng hợp từ TikTok & Facebook của UniPick, giúp bạn tiết kiệm thời gian và tiền bạc.',
      hero_cta_tiktok: 'Xem kênh TikTok',
      hero_cta_fb: 'Theo dõi Facebook',
      hero_cta_browse: 'Khám phá ngay',

      sidebar_categories: 'Danh mục',
      sidebar_all_cats: 'Tất cả sản phẩm',
      sidebar_hot: 'Hot – Mua nhiều',
      sidebar_top_rated: 'Đánh giá cao',
      sidebar_demo_note: 'Số liệu lượt mua & đánh giá mang tính tham khảo cho đồ án.',

      listing_default: 'Gợi ý dành cho sinh viên',
      listing_category: '{name}',
      listing_search: 'Kết quả tìm kiếm cho "{q}"',
      listing_under_100k: 'Sản phẩm dưới 100.000₫',
      listing_results: '{count} sản phẩm',
      listing_clear_filter: 'Bỏ bộ lọc',
      sort_label: 'Sắp xếp:',
      sort_newest: 'Mới nhất',
      sort_bestseller: 'Bán chạy',
      sort_rating: 'Đánh giá cao',
      sort_price_asc: 'Giá thấp → cao',
      sort_price_desc: 'Giá cao → thấp',

      badge_hot: 'HOT',
      sold_label: 'Đã bán {count}',
      posted_label: 'Đăng ngày {date}',
      buy_now_short: 'Mua ngay',
      buy_now_on: 'Mua ngay trên {platform}',
      watch_review_on: 'Xem review trên {platform}',
      copy_link: 'Sao chép link',
      link_copied: 'Đã sao chép liên kết sản phẩm!',
      link_copy_fail: 'Không thể sao chép tự động, hãy copy trên thanh địa chỉ.',

      empty_title: 'Chưa có sản phẩm phù hợp',
      empty_desc: 'Thử đổi từ khóa tìm kiếm hoặc chọn danh mục khác nhé.',
      empty_btn: 'Xem tất cả sản phẩm',
      db_error_title: 'Không thể tải dữ liệu sản phẩm',
      db_error_desc: 'Hãy chắc chắn bạn đang mở web qua HTTP server (ví dụ chạy lệnh npm start và vào http://localhost:8080), không mở trực tiếp file HTML bằng file://.',

      breadcrumb_home: 'Trang chủ',
      product_not_found_title: 'Không tìm thấy sản phẩm',
      product_not_found_desc: 'Sản phẩm này không tồn tại hoặc đã bị gỡ. Quay lại trang chủ để xem các gợi ý khác.',
      product_ratings_count: '{count} đánh giá',
      product_platform_label: 'Nơi bán:',
      product_source_label: 'Nguồn gợi ý:',
      product_category_label: 'Danh mục:',
      product_save_label: 'Tiết kiệm {pct}%',
      product_affiliate_notice: 'UniPick không bán hàng trực tiếp. Khi bấm nút "Mua ngay", bạn sẽ được chuyển sang trang {platform} để xem giá mới nhất và đặt mua.',
      product_intro_title: 'Giới thiệu sản phẩm',
      product_notes_title: 'Lưu ý khi mua cho sinh viên',
      product_related_title: 'Sản phẩm liên quan',
      note_tip: 'Mẹo dùng',
      note_warning: 'Lưu ý',
      note_pro: 'Ưu điểm',
      note_con: 'Nhược điểm',

      footer_about: 'UniPick giúp sinh viên chọn đồ giá tốt, dùng bền cho những năm tháng ở trọ và học đại học. Không cần đăng nhập, xem lưu ý rồi chuyển sang sàn uy tín để mua.',
      footer_links_title: 'Khám phá',
      footer_contact_title: 'Liên hệ',
      footer_follow_title: 'Theo dõi UniPick',
      footer_email_label: 'Email',
      footer_phone_label: 'SĐT',
      footer_address_label: 'Địa chỉ',
      footer_updating: 'Đang cập nhật',
      footer_copyright: '© 2026 UniPick – Đồ án Thương mại điện tử',
      footer_disclaimer: 'UniPick không bán hàng trực tiếp; nút "Mua ngay" chuyển bạn tới sàn TMĐT (Shopee…). Giá, lượt mua và đánh giá hiển thị mang tính tham khảo/minh họa.',
      back_to_top: 'Lên đầu trang',

      prev_page: 'Trước',
      next_page: 'Sau',

      about_title: 'Về UniPick',
      about_subtitle: 'Trợ lý chọn đồ giá tốt – bền bỉ cho sinh viên Việt Nam',
      about_mission_title: 'Sứ mệnh của chúng tôi',
      about_mission_p1: 'Là sinh viên phải tự xoay sở chi tiêu và sống ở trọ hay ký túc xá, ai cũng từng mua nhầm món rẻ mà nhanh hỏng hoặc đắt mà không cần thiết. UniPick ra đời như một đồ án Thương mại điện tử để tổng hợp các món đồ thực sự hữu ích, giá hợp túi tiền sinh viên từ các kênh TikTok, Facebook.',
      about_mission_p2: 'Website hoạt động hoàn toàn như một kênh trung gian gợi ý — không yêu cầu đăng nhập hay đăng ký, không thu phí, không bán hàng trực tiếp. Bạn chỉ cần xem hình ảnh, đọc kỹ ưu/nhược điểm và lưu ý, rồi bấm nút "Mua ngay" để sang sàn TMĐT (như Shopee) đặt hàng an toàn.',
      about_how_title: 'UniPick hoạt động như thế nào?',
      about_step1_title: '1. Tổng hợp từ mạng xã hội',
      about_step1_desc: 'Chọn lọc các món đồ được review tốt, phù hợp đời sống sinh viên trên TikTok & Facebook của UniPick.',
      about_step2_title: '2. Kiểm tra & ghi chú lưu ý',
      about_step2_desc: 'Mỗi sản phẩm đều kèm mô tả ngắn gọn, ưu điểm, nhược điểm, mẹo dùng và cảnh báo cần lưu ý trước khi mua.',
      about_step3_title: '3. Chuyển sang sàn mua ngay',
      about_step3_desc: 'Bấm "Mua ngay" để mở liên kết trên sàn TMĐT (Shopee…), tự kiểm tra giá và voucher mới nhất rồi đặt hàng.',
      about_faq_title: 'Câu hỏi thường gặp (FAQ)',
      about_faq_q1: 'UniPick có bán hàng trực tiếp không?',
      about_faq_a1: 'Không. UniPick là website gợi ý sản phẩm trung gian cho sinh viên. Mọi giao dịch đều thực hiện trực tiếp trên sàn TMĐT như Shopee.',
      about_faq_q2: 'Tôi có cần tạo tài khoản hoặc đăng nhập không?',
      about_faq_a2: 'Hoàn toàn không cần. Bạn có thể tìm kiếm, lọc danh mục, đọc lưu ý và bấm link mua hàng ngay lập tức.',
      about_faq_q3: 'Giá, lượt mua và đánh giá trên web có chính xác tuyệt đối không?',
      about_faq_a3: 'Không, các số liệu trên web mang tính minh họa/tham khảo tại thời điểm tổng hợp cho đồ án. Vui lòng xem giá và đánh giá cập nhật trên sàn khi bấm "Mua ngay".',
      about_faq_q4: 'Làm sao để xem thêm review thực tế của sản phẩm?',
      about_faq_a4: 'Bạn có thể bấm nút "Xem review trên TikTok / Facebook" ở trang chi tiết sản phẩm hoặc theo dõi kênh @unipick06.',
      about_faq_q5: 'Nhóm sinh viên làm web này bằng công nghệ miễn phí nào?',
      about_faq_a5: 'Website dùng HTML, CSS, JavaScript thuần kết hợp cơ sở dữ liệu SQLite (chạy trực tiếp trên trình duyệt nhờ sql.js) và triển khai miễn phí trên GitHub Pages.',

      contact_title: 'Liên hệ UniPick',
      contact_subtitle: 'Thông tin liên hệ chính thức đang được nhóm cập nhật. Hiện tại bạn có thể nhắn tin qua TikTok hoặc Facebook của UniPick.',
      contact_social_title: 'Kênh mạng xã hội chính thức',
      contact_note: 'Lưu ý: Các thông tin Email, SĐT và Địa chỉ hiện được để trống theo kế hoạch đồ án và sẽ cập nhật sau.',

      notfound_title: 'Ối! Không tìm thấy trang',
      notfound_desc: 'Trang bạn truy cập không tồn tại hoặc đường dẫn đã thay đổi.',
      notfound_btn: 'Về trang chủ',
    },
    en: {
      brand_tagline: 'What Should Students Buy? – Worth Every Penny, Built to Last',
      brand_sub: 'Balanced value & quality picks for dorm and student life',
      nav_categories: 'Categories',
      nav_home: 'Home',
      nav_hot: 'Hot Picks',
      nav_newest: 'Newest',
      nav_top_rated: 'Top Rated',
      nav_under_100k: 'Under 100k',
      nav_about: 'About',
      nav_contact: 'Contact',
      search_placeholder: 'Search recommended student items…',
      search_btn: 'Search',
      search_empty: 'No matching products found',
      search_view_all: 'See all results for "{q}"',
      search_clear: 'Clear',
      menu_toggle: 'Toggle menu',
      lang_label: 'Language',
      follow_tiktok: 'UniPick TikTok',
      follow_facebook: 'UniPick Facebook',

      hero_badge: 'Honest Picks for Students',
      hero_title_1: 'UniPick – What Should Students Buy?',
      hero_desc_1: 'Curated budget-friendly, durable essentials for dorm life. Read the notes first, then jump straight to the store.',
      hero_title_2: 'Worth Every Penny – Built to Last',
      hero_desc_2: 'Handpicked from UniPick TikTok & Facebook so you save both time and money.',
      hero_cta_tiktok: 'Visit TikTok',
      hero_cta_fb: 'Follow Facebook',
      hero_cta_browse: 'Browse Picks',

      sidebar_categories: 'Categories',
      sidebar_all_cats: 'All Products',
      sidebar_hot: 'Hot – Best Sellers',
      sidebar_top_rated: 'Top Rated',
      sidebar_demo_note: 'Sales & rating figures are reference/demo data for this university project.',

      listing_default: 'Curated Picks for Students',
      listing_category: '{name}',
      listing_search: 'Search results for "{q}"',
      listing_under_100k: 'Budget Picks Under 100,000₫',
      listing_results: '{count} items',
      listing_clear_filter: 'Clear filters',
      sort_label: 'Sort by:',
      sort_newest: 'Newest',
      sort_bestseller: 'Best Selling',
      sort_rating: 'Top Rated',
      sort_price_asc: 'Price: Low → High',
      sort_price_desc: 'Price: High → Low',

      badge_hot: 'HOT',
      sold_label: '{count} sold',
      posted_label: 'Posted {date}',
      buy_now_short: 'Buy now',
      buy_now_on: 'Buy now on {platform}',
      watch_review_on: 'See review on {platform}',
      copy_link: 'Copy link',
      link_copied: 'Product link copied!',
      link_copy_fail: 'Could not copy automatically. Please copy from the address bar.',

      empty_title: 'No matching products',
      empty_desc: 'Try a different keyword or pick another category.',
      empty_btn: 'View all products',
      db_error_title: 'Unable to load product database',
      db_error_desc: 'Please serve the site over HTTP (e.g. run npm start and visit http://localhost:8080) instead of opening the HTML file directly via file://.',

      breadcrumb_home: 'Home',
      product_not_found_title: 'Product not found',
      product_not_found_desc: 'This item does not exist or has been removed. Return home to explore other picks.',
      product_ratings_count: '{count} ratings',
      product_platform_label: 'Store:',
      product_source_label: 'Source:',
      product_category_label: 'Category:',
      product_save_label: 'Save {pct}%',
      product_affiliate_notice: 'UniPick does not sell products directly. Clicking "Buy now" takes you to {platform} to check the latest price and complete your purchase.',
      product_intro_title: 'Product Overview',
      product_notes_title: 'Buying Notes for Students',
      product_related_title: 'Related Products',
      note_tip: 'Tip',
      note_warning: 'Warning',
      note_pro: 'Pro',
      note_con: 'Con',

      footer_about: 'UniPick helps students pick affordable, durable essentials for dorm and college life. No sign-up required—read the notes and jump to trusted marketplaces.',
      footer_links_title: 'Explore',
      footer_contact_title: 'Contact',
      footer_follow_title: 'Follow UniPick',
      footer_email_label: 'Email',
      footer_phone_label: 'Phone',
      footer_address_label: 'Address',
      footer_updating: 'To be updated',
      footer_copyright: '© 2026 UniPick – E-Commerce Student Project',
      footer_disclaimer: 'UniPick does not sell directly; "Buy now" links redirect to third-party marketplaces (e.g. Shopee). Prices, sales counts, and ratings are reference/demo data.',
      back_to_top: 'Back to top',

      prev_page: 'Prev',
      next_page: 'Next',

      about_title: 'About UniPick',
      about_subtitle: 'Your smart buying guide for student & dorm life in Vietnam',
      about_mission_title: 'Our Mission',
      about_mission_p1: 'Every student living in a dorm or rented room has bought something cheap that broke quickly—or spent too much on something unnecessary. UniPick was built as a university E-Commerce project to curate practical, budget-friendly items shared on TikTok and Facebook.',
      about_mission_p2: 'The site works purely as a recommendation directory—no accounts, no login, no direct checkout. Check photos, pros/cons, and practical notes, then click "Buy now" to buy safely on Shopee or other marketplaces.',
      about_how_title: 'How UniPick Works',
      about_step1_title: '1. Curated from Social Channels',
      about_step1_desc: 'We gather practical, well-reviewed items for students from UniPick TikTok & Facebook.',
      about_step2_title: '2. Honest Buying Notes',
      about_step2_desc: 'Every listing includes a clear summary, pros, cons, usage tips, and warnings to watch out for.',
      about_step3_title: '3. Buy on Trusted Platforms',
      about_step3_desc: 'Click "Buy now" to open the product on Shopee or another platform to check live pricing and vouchers.',
      about_faq_title: 'Frequently Asked Questions (FAQ)',
      about_faq_q1: 'Does UniPick sell products directly?',
      about_faq_a1: 'No. UniPick is a product recommendation site for students. All purchases happen directly on third-party marketplaces such as Shopee.',
      about_faq_q2: 'Do I need to sign up or log in?',
      about_faq_a2: 'Not at all. Browse, search, read buying notes, and follow shopping links immediately without an account.',
      about_faq_q3: 'Are prices, sales counts, and ratings real-time?',
      about_faq_a3: 'No, they are reference/demo figures compiled for this university project. Please check live prices and reviews on the store page.',
      about_faq_q4: 'Where can I see more reviews?',
      about_faq_a4: 'Click "See review on TikTok / Facebook" on each product page or follow @unipick06.',
      about_faq_q5: 'What free tech stack powers this website?',
      about_faq_a5: 'Plain HTML, CSS, and JavaScript with a SQLite database running in the browser via sql.js, hosted for free on GitHub Pages.',

      contact_title: 'Contact UniPick',
      contact_subtitle: 'Official contact details are being updated by our student team. For now, please reach out via TikTok or Facebook.',
      contact_social_title: 'Official Social Channels',
      contact_note: 'Note: Email, Phone, and Address fields are intentionally left blank for now and will be updated later.',

      notfound_title: 'Oops! Page not found',
      notfound_desc: 'The page you are looking for does not exist or has moved.',
      notfound_btn: 'Back to Home',
    },
  };

  let currentLang = 'vi';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') currentLang = saved;
  } catch (_) {}

  function getLang() {
    return currentLang;
  }

  function t(key, vars) {
    const table = DICT[currentLang] || DICT.vi;
    let str = table[key];
    if (str === undefined) str = DICT.vi[key] || key;
    if (vars && typeof vars === 'object') {
      Object.keys(vars).forEach(function (k) {
        str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return str;
  }

  function applyI18n(root) {
    const scope = root || document;
    document.documentElement.lang = currentLang;
    scope.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    scope.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    scope.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
  }

  function setLang(lang) {
    if (lang !== 'vi' && lang !== 'en') return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    applyI18n();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function toggleLang() {
    setLang(currentLang === 'vi' ? 'en' : 'vi');
  }

  function pickField(obj, base) {
    if (!obj) return '';
    return obj[base + '_' + currentLang] || obj[base + '_vi'] || obj[base + '_en'] || '';
  }

  global.UniI18n = {
    getLang,
    setLang,
    toggleLang,
    t,
    applyI18n,
    pickField,
  };
})(window);
