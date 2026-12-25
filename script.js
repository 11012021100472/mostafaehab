(() => {
  'use strict';

  /* ==========================================================================
     1. Bilingual Translation Dictionary (EN / AR)
     ========================================================================== */
  const I18N = {
    en: {
      'nav.work': 'Collaborations',
      'nav.featured': 'Featured Case',
      'nav.results': 'Case Studies',
      'nav.services': 'Services',
      'nav.reviews': 'Reviews',
      'nav.certs': 'Certifications',
      'nav.contact': 'Contact',
      'nav.cta': "Let's Talk ↗",

      'hero.eyebrow': 'Performance Marketing',
      'hero.title': 'Mostafa<br />Ehab.',
      'hero.role': 'Performance Media Buyer',
      'hero.intro': 'Turning ad spend into measurable revenue — through disciplined testing, e-commerce scaling, and high-converting digital product launches across Egypt & the GCC.',
      'hero.ctaPrimary': 'Explore Case Studies ↓',
      'hero.ctaSecondary': 'Start a Project ↗',
      'hero.captionName': 'Mostafa Ehab',
      'hero.captionMeta': 'Egypt · GCC · Global',

      'stats.brands': 'Brands & Creators Scaled',
      'stats.spend': 'Total Ad Spend Managed',
      'stats.orders': 'Orders Generated',

      'collab.kicker': 'Selected Collaborations',
      'collab.title': "Creators & brands I've worked with.",
      'collab.desc': 'Trusted by top Arab educators, creators, clinics, and scaling e-commerce brands.',
      'collab.hint': 'Drag, swipe, or use arrows · Click any partner to visit their page.',

      'featured.kicker': 'Featured Case Study',
      'featured.title': 'Proof over promises.',
      'featured.desc': 'A full breakdown of how we moved 25,000+ units in a saturated market through creative testing and operational discipline.',
      'featured.chip': 'E-commerce · Kids Books',
      'featured.redacted': 'Redacted Dashboards',
      'featured.caption': 'Account & campaign names permanently blurred for client privacy.',
      'featured.subkicker': 'E-commerce / Multi-Account Scaling',
      'featured.headline': 'Scaling performance with smarter acquisition.',
      'featured.summary': "Started with 5,000 units of kids' books that needed fast sell-through. After validating winners and restocking 20,000+ more units in a crowded market, the real challenge became protecting CPA and delivery rate while scaling aggressively.",
      'featured.m1': 'Total Orders',
      'featured.m2': 'Delivered Orders',
      'featured.m3': 'Average CPA',
      'featured.m4': 'Delivery Rate',
      'featured.readMore': 'Read Full Breakdown ↓',
      'featured.readLess': 'Hide Breakdown ↑',
      'featured.discuss': 'Discuss a Similar Challenge ↗',
      'featured.s1h': '01 · The Challenge',
      'featured.s1p': 'We had roughly 5,000 units sitting in inventory that needed rapid sell-through. Success required more than launching ads — it took a full operation linking UGC production, creative testing, order confirmation, fulfillment, and daily delivery-rate tracking.',
      'featured.s2h': '02 · Creative Testing Before Scale',
      'featured.s2p': 'Because competitors imported the same product and reused generic supplier clips, we produced original creatives from scratch. Testing distinct hooks and angles uncovered clear winners — fueling a 20,000-unit restock decision.',
      'featured.s3h': '03 · Scaling Through Saturation',
      'featured.s3p': 'As copycat ads flooded the feed, CPA climbed from ~60 EGP toward 90 EGP. Instead of blindly increasing budgets, we built multi-account resilience (10+ ad accounts across Meta & TikTok) and diagnosed fatigue early through CPM and CTR trends.',
      'featured.s4h': '04 · Verified Outcomes',
      'featured.o1': '~30,000 total orders generated across Meta and TikTok.',
      'featured.o2': '~25,000 delivered orders, maintaining an 80%+ delivery rate.',
      'featured.o3': 'Average CPA stabilized at ~75 EGP throughout peak saturation.',
      'featured.o4': 'Tested UGC, ugly ads, comparison, educational, and studio formats continuously.',
      'featured.lesson': '<strong>Key takeaway:</strong> Real scaling is never just raising daily budget. It pairs resilient fulfillment operations with constant creative refreshes and reading CPM/CTR signals before CPA spikes.',

      'results.kicker': 'Selected Case Studies',
      'results.title': 'Real results. Measurable growth.',
      'results.desc': 'Click any case study for the full breakdown, redacted proof dashboards, and lessons learned.',

      'c1.kicker': 'Digital Products · Jul–Oct 2026',
      'c1.title': 'Scaling Course Sales for Top Arab Creators',
      'c1.k1': 'Gross (4 mo)',
      'c1.k2': 'Net Profit',
      'c1.k3': 'Creators Shown',

      'c2.kicker': 'Meta Ads · 6 Months',
      'c2.title': 'Scaling a Home & Living Brand to EGP 11.3M',
      'c2.k1': 'Purchase Value',
      'c2.k2': 'Ad Spend',
      'c2.k3': 'Blended ROAS',

      'c3.kicker': 'Meta Ads · 4 Months',
      'c3.title': 'Sustained 4.31x ROAS Scaling for a Family & Kids Brand',
      'c3.k1': 'Revenue',
      'c3.k2': 'Purchases',

      'c4.kicker': 'E-commerce Rebuild · WAHAG',
      'c4.title': 'From EGP 70K Months to EGP 8M in Sales',
      'c4.k1': 'Total Sales',
      'c4.k2': 'Ad Spend',

      'services.kicker': 'Capabilities & Process',
      'services.title': 'How I help brands scale profitably.',
      'services.desc': 'Full-funnel acquisition, creative testing systems, and conversion thinking — not just pressing boost.',
      'srv.1.t': 'Paid Media Management',
      'srv.1.p': 'Structured Meta, TikTok, Google, and Snapchat campaigns built around contribution margin, clean testing budgets, and predictable daily scaling.',
      'srv.2.t': 'Creative Strategy & Testing',
      'srv.2.p': 'Hook ideation, UGC briefing, angle matrices, and fast weekly testing loops that defeat ad fatigue and unlock winning concepts before raising spend.',
      'srv.3.t': 'Course & Digital Product Launches',
      'srv.3.p': 'End-to-end acquisition for creators and educators — balancing direct checkout, retargeting, international GCC/global reach, and net-profit tracking.',
      'srv.4.t': 'Funnel & Store Conversion (CRO)',
      'srv.4.p': 'Landing page review, offer packaging, checkout friction audits, and pixel/CAPI signal checks so every ad dollar lands on a store built to convert.',
      'platforms.label': 'Platforms & Stack',
      'proc.1.k': 'Step 01',
      'proc.1.t': 'Audit & Foundations',
      'proc.1.p': 'Review historical account data, unit economics, tracking health, customer journey, and offer clarity before spending a single extra pound.',
      'proc.2.k': 'Step 02',
      'proc.2.t': 'Rapid Creative Testing',
      'proc.2.p': 'Ship structured creative angles, UGC hooks, and audience experiments to find repeatable winners backed by real purchase metrics.',
      'proc.3.k': 'Step 03',
      'proc.3.t': 'Disciplined Scaling',
      'proc.3.p': 'Scale winners horizontally and vertically while protecting ROAS, monitoring CPM/CTR fatigue early, and refreshing creative weekly.',

      'reviews.kicker': 'Testimonials',
      'reviews.title': 'Trust, in their words.',
      'reviews.desc': "Direct feedback from creators and e-commerce founders I've partnered with.",

      'certs.kicker': 'Certifications',
      'certs.title': 'Learning that compounds.',
      'certs.desc': 'Click any credential to inspect the full certificate in high resolution.',
      'certs.zoom': 'View ↗',
      'certs.hint': 'Swipe or use arrows · Click to enlarge',

      'contact.kicker': "Let's Work Together",
      'contact.title': "Have a growth target?<br />Let's talk numbers.",
      'contact.desc': 'Available for e-commerce brands, creator-led digital product launches, and performance audits across Egypt, the GCC, and international markets.',
      'contact.wa': 'WhatsApp Direct',

      'brief.title': 'Quick Project Brief',
      'brief.desc': "Share your brand details and budget — we'll copy a clean summary and open WhatsApp so you can paste & send in seconds.",
      'brief.name': 'Your Name',
      'brief.namePh': 'e.g. Ahmed Hassan',
      'brief.brand': 'Brand / Store / Page',
      'brief.brandPh': 'e.g. brandstore.com',
      'brief.budget': 'Monthly Ad Spend',
      'brief.b1': 'Under EGP 50K / $1K',
      'brief.b2': 'EGP 50K – 200K / $1K – $4K',
      'brief.b3': 'EGP 200K – 500K / $4K – $10K',
      'brief.b4': 'EGP 500K+ / $10K+',
      'brief.goal': 'Primary Goal',
      'brief.g1': 'E-commerce Sales & Scaling',
      'brief.g2': 'Course / Digital Product Launch',
      'brief.g3': 'Ad Account Audit & Fix',
      'brief.g4': 'Full-Funnel Creative Strategy',
      'brief.notes': 'Target / Notes (optional)',
      'brief.notesPh': 'Main product, target market, or current challenge...',
      'brief.submit': 'Copy Brief & Open WhatsApp ↗',
      'brief.note': 'No spam or newsletters — goes straight to our direct chat.',

      'footer.rights': 'All rights reserved.',
      'footer.tagline': 'Performance Media Buyer · Built for measurable growth.',
      'modal.visit': 'Open Facebook Page ↗',
      'modal.stay': 'Stay Here',

      'common.zoom': 'Zoom image ↗',
      'common.viewCase': 'View Case Study ↗',
      'common.backResults': '← Back to Case Studies',
      'common.nextCase': 'Next Case Study',
      'common.openNext': 'Read Next Case →',
      'common.prev': '← Previous',
      'common.next': 'Next →',

      'hl.kicker': 'Case Study 02 · Meta Ads · 6 Months',
      'hl.title': 'Scaling a Home & Living Brand to EGP 11.3M in Purchase Value',
      'hl.sub': "Six months of methodical product testing, UGC & static creative variation, and full-funnel campaign structuring across Egypt's competitive homeware market.",
      'hl.s1': 'Purchase Conversion Value', 'hl.s1n': '22,913 tracked website purchases',
      'hl.s2': 'Total Ad Spend', 'hl.s2n': 'Across 670 campaigns',
      'hl.s3': 'Blended ROAS', 'hl.s3n': 'Scaled from 2.8x in month 1 (6.6x peak)',
      'hl.storyK': 'The Journey', 'hl.storyT': 'Bigger than a single winning product.',
      'hl.storyP1': 'The engagement started by systematically testing 20+ SKUs across homeware, kitchenware, organization, and decor — pairing each product with varied UGC demos, video hooks, and clean static offers.',
      'hl.storyP2': 'Once clear winners emerged, budget shifted away from broad guesswork into structured prospecting and retargeting layers, continuously rotating fresh creatives to protect efficiency over six months.',
      'hl.changedK': 'What Changed', 'hl.changedT': 'Key levers behind the scale.',
      'hl.b1': '<strong>Product testing:</strong> 20+ homeware SKUs validated with UGC, video demos, and static angles.',
      'hl.b2': '<strong>Winner concentration:</strong> Top-performing products drove ~70% of total revenue once isolated.',
      'hl.b3': '<strong>Full-funnel structure:</strong> Separated acquisition and retargeting flows to balance cold volume with warm conversion.',
      'hl.b4': '<strong>Efficiency curve:</strong> ROAS climbed from 2.8x in month 1 to 6.36x blended (peaking at 6.6x during scaling).',
      'hl.galK': 'Verified Dashboards', 'hl.galT': 'Curated Proof Screenshots',
      'hl.galDesc': 'Six high-volume Meta Ads views with browser bars, IDs, and campaign names permanently redacted. Click any image to zoom.',
      'hl.p1t': 'Full Account Rollup (670 Campaigns)',
      'hl.p2t': 'Traffic & Conversion Snapshot (643 Campaigns)',
      'hl.p3t': 'Secondary Ad Account (304 Campaigns)',
      'hl.p4t': 'Scaling Cohort (668 Campaigns)',
      'hl.p5t': 'Winner Product Cluster (93 Campaigns)',
      'hl.p6t': 'Hero SKU Deep-Dive (26 Campaigns)',
      'hl.note': 'Note: Individual views reflect overlapping date windows and subsets of the same account ecosystem, so subtotals should not be summed. Purchase conversion value reflects ad-attributed revenue, not net profit.',

      'ty.kicker': 'Case Study 03 · Meta Ads · 4 Months',
      'ty.title': 'Sustained 4.31x ROAS Scaling for a Family & Kids Brand',
      'ty.sub': 'From market research and testing educational, play, and seasonal SKUs to scaling 12,631 website purchases with profitable unit economics.',
      'ty.s1': 'Total Revenue', 'ty.s1n': '4,334,628.59 EGP exact',
      'ty.s2': 'Total Ad Spend', 'ty.s2n': '1,005,534.13 EGP exact',
      'ty.s3': 'Blended ROAS', 'ty.s3n': 'Across 449 campaigns',
      'ty.s4': 'Avg Purchase CPA', 'ty.s4n': '12,631 website purchases',
      'ty.storyK': 'The Journey', 'ty.storyT': 'Predictable volume at a controlled CPA.',
      'ty.storyP1': 'We started by mapping competitors and testing educational, entertainment, and seasonal products to identify which items converted cold traffic fastest without squeezing margin.',
      'ty.storyP2': 'Once winning SKUs were proven, we scaled through a balanced mix of structured CBO/ABO acquisition, warm retargeting, and creator-style UGC videos focused on real product demonstrations.',
      'ty.outK': 'Key Outcomes', 'ty.outT': 'Reconciled directly to Ads Manager.',
      'ty.b1': '<strong>+330% sales growth</strong> achieved over four months of active scaling.',
      'ty.b2': '<strong>12,631 website purchases</strong> recorded at an exact average CPA of <strong>EGP 79.61</strong>.',
      'ty.b3': '<strong>EGP 4,334,628.59</strong> revenue on <strong>EGP 1,005,534.13</strong> spend = exact <strong>4.31x ROAS</strong>.',
      'ty.b4': 'Built repeat-customer momentum for ongoing seasonal launches.',
      'ty.galK': 'Verified Dashboards', 'ty.galT': 'Curated Proof Screenshots',
      'ty.galDesc': 'Six verified Meta Ads dashboards with browser chrome, account IDs, and campaign names permanently redacted.',
      'ty.p1t': 'Full 4-Month Rollup (449 Campaigns)',
      'ty.p2t': 'Core Scaling Subset (47 Campaigns)',
      'ty.p3t': 'Peak Month Snapshot (Jul 2025)',
      'ty.p4t': 'Breakout Month Snapshot (Jun 2025)',
      'ty.p5t': 'High-Volume Period (3,475 Purchases)',
      'ty.p6t': '6-Day Sprint (Nov 1–6, 2025)',
      'ty.note': 'Note: Individual views represent overlapping timeframes or campaign filters from the same account and should not be summed. Attributed conversion value represents gross ad revenue, not net profit.',

      'wh.kicker': 'Case Study 04 · E-commerce Rebuild · WAHAG',
      'wh.title': 'From EGP 70K Months to EGP 8M in Sales',
      'wh.sub': 'Not every case study starts with tweaking ad sets. Sometimes growth requires rebuilding the storefront and strategy from the ground up.',
      'wh.s1': 'Total Sales', 'wh.s1n': 'Since Jan 2026 · Primary ad account',
      'wh.s2': 'Total Ad Spend', 'wh.s2n': '1,514,619 EGP verified total',
      'wh.s3': 'Return on Ad Spend',
      'wh.storyK': 'The Foundation', 'wh.storyT': 'Fixing the business before raising budget.',
      'wh.p1': 'When we started with WAHAG, the store was hosted on an inflexible third-party integration that held back tracking, speed, and conversion control — making real scaling impossible.',
      'wh.p2': 'Instead of forcing spend through a leaky funnel, we pivoted and rebuilt the entire storefront on WordPress. In lighting and chandeliers — where price points and buyer hesitation are high — control over UX and trust signals changed everything.',
      'wh.execK': 'The Growth System', 'wh.execT': 'From 70K celebrations to consistent millions.',
      'wh.b1': 'Mapped the real buyer journey for high-ticket home lighting in Egypt.',
      'wh.b2': 'Narrowed targeting around a clear Ideal Customer Profile instead of broad waste.',
      'wh.b3': 'Tested distinct creative angles to learn what moves higher-AOV purchases.',
      'wh.b4': 'Restructured campaigns around data-backed winners and reallocated spend continuously.',
      'wh.b5': 'Crossed 100K → 500K → 1M → EGP 8M in sustained, repeatable sales.',
      'wh.galK': 'Performance Proof', 'wh.galT': 'Campaign Results Gallery',
      'wh.galDesc': 'Five redacted Meta Ads captures with browser bars, IDs, and campaign names permanently removed. Click to zoom.',

      'cr.kicker': 'Case Study 01 · Digital Products · Jul–Oct 2026',
      'cr.title': 'How We Generated $1.56M+ in Course Sales for Multiple Creators',
      'cr.sub': 'Managing paid acquisition, international scaling, and net-profit tracking for creator-led digital courses across Egypt, the GCC, and global Arabic-speaking audiences.',
      'cr.s1': 'Gross Sales (Jul–Oct 2026)', 'cr.s1n': 'All-time dashboard: $1.66M+',
      'cr.s2': 'Net Profit (Jul–Oct 2026)',
      'cr.s3': 'Cash Collected',
      'cr.s4': 'Core Reporting Window', 'cr.monthsWord': 'Months', 'cr.s4n': 'Individual creator logs May–Oct',
      'cr.allK': 'Aggregated Performance', 'cr.allT': 'All Creators · Monthly Breakdown',
      'cr.allDesc': 'Sum of monthly totals equals exactly $1,560,221 gross sales and $880,711 net profit (Jul–Oct 2026). Click any dashboard to zoom.',
      'cr.gross': 'Gross Sales', 'cr.net': 'Net Profit', 'cr.cash': 'Cash Collected',
      'cr.indK': 'Individual Creator Breakdown',
      'cr.solafaP': 'Monthly results across June–October 2026.',
      'cr.abuzaidP': 'September 2026 launch performance snapshot.',
      'cr.ghandourP': 'Monthly dashboard captures across May–October 2026.',
      'cr.hagarP': 'September 2026 dashboard performance.',
      'cr.bassemP': 'Monthly dashboard captures across July–October 2026.',
      'cr.gharibP': 'July & September 2026 course performance dashboards.',
      'cr.saifP': 'September 2026 & additional reporting periods.',

      'mo.may26': 'May 2026', 'mo.jun26': 'June 2026', 'mo.jul26': 'July 2026',
      'mo.aug26': 'August 2026', 'mo.sep26': 'September 2026', 'mo.oct26': 'October 2026',
      'mo.sepoct26': 'September – October 2026', 'mo.extra': 'Additional Periods',
    },

    ar: {
      'nav.work': 'شركاء النجاح',
      'nav.featured': 'الحالة المميزة',
      'nav.results': 'دراسات الحالة',
      'nav.services': 'الخدمات',
      'nav.reviews': 'آراء العملاء',
      'nav.certs': 'الشهادات',
      'nav.contact': 'تواصل معي',
      'nav.cta': 'نتكلم في الأرقام ↗',

      'hero.eyebrow': 'التسويق بالأداء',
      'hero.title': 'مصطفى<br />إيهاب.',
      'hero.role': 'مشتري إعلانات محترف (Performance Media Buyer)',
      'hero.intro': 'بحوّل الميزانيات الإعلانية لمبيعات وأرباح قابلة للقياس — من خلال اختبار الكريتيف، وتوسيع متاجر التجارة الإلكترونية، وإطلاق المنتجات الرقمية في مصر والخليج.',
      'hero.ctaPrimary': 'استعرض دراسات الحالة ↓',
      'hero.ctaSecondary': 'ابدأ مشروعك ↗',
      'hero.captionName': 'مصطفى إيهاب',
      'hero.captionMeta': 'مصر · الخليج · عالمياً',

      'stats.brands': 'براند وصانع محتوى',
      'stats.spend': 'إجمالي الإنفاق الإعلاني',
      'stats.orders': 'إجمالي الطلبات المحققة',

      'collab.kicker': 'شراكات مختارة',
      'collab.title': 'صنّاع محتوى وبراندات اشتغلت معاهم.',
      'collab.desc': 'تعاون مع أبرز صُنّاع المحتوى التعليمي والعيادات ومتاجر التجارة الإلكترونية في الوطن العربي.',
      'collab.hint': 'اسحب يمين أو شمال أو استخدم الأسهم · اضغط على أي شريك لزيارة صفحته.',

      'featured.kicker': 'دراسة حالة مميزة',
      'featured.title': 'الأرقام قبل الوعود.',
      'featured.desc': 'تفاصيل كاملة لإزاي قدرنا نبيع أكتر من 25,000 قطعة في سوق مزدحم عبر اختبار الكريتيف وانضباط التشغيل.',
      'featured.chip': 'تجارة إلكترونية · كتب أطفال',
      'featured.redacted': 'لوحات بيانات مُعتَّمة',
      'featured.caption': 'تم تعتيم أسماء الحسابات والحملات نهائياً لحفظ خصوصية العميل.',
      'featured.subkicker': 'تجارة إلكترونية / توسع عبر عدة حسابات',
      'featured.headline': 'تحقيق نمو قوي باكتساب عملاء أذكى.',
      'featured.summary': 'بدأنا بـ 5,000 قطعة من كتب الأطفال كان مطلوب تصريفها بسرعة. وبعد نجاح الاختبارات الأولى وطلب 20,000 قطعة إضافية في سوق شديد المنافسة، أصبح التحدي الحقيقي هو حماية تكلفة الطلب ونسبة التسليم أثناء التوسع.',
      'featured.m1': 'إجمالي الطلبات',
      'featured.m2': 'الطلبات المسلّمة',
      'featured.m3': 'متوسط تكلفة الطلب',
      'featured.m4': 'نسبة التسليم',
      'featured.readMore': 'اقرأ التفاصيل الكاملة ↓',
      'featured.readLess': 'إخفاء التفاصيل ↑',
      'featured.discuss': 'ناقش تحدي مشابه ↗',
      'featured.s1h': '01 · التحدي الأساسي',
      'featured.s1p': 'كان لدينا حوالي 5,000 قطعة بالمخزن تحتاج تصريفاً سريعاً. الموضوع لم يكن مجرد حملات إعلانية، بل منظومة كاملة تبدأ من تصوير UGC واختبار الكريتيف، مروراً بتأكيد الطلبات والشحن، وحتى متابعة نسب التسليم يومياً.',
      'featured.s2h': '02 · اختبار الكريتيف قبل التوسع',
      'featured.s2p': 'لأن المنتج مستورد والمنافسين يعيدون استخدام نفس فيديوهات المورّدين، أنتجنا محتوى أصلياً خاصاً بنا واختبرنا زوايا وخطافات متنوعة حتى وصلنا لإعلانات رابحة دفعت الشركة لطلب 20,000 قطعة جديدة.',
      'featured.s3h': '03 · التوسع وسط تشبّع السوق',
      'featured.s3p': 'مع انتشار الفيديوهات المقلّدة، ارتفعت تكلفة الطلب من 60 إلى 90 جنيهاً. بدلاً من رفع الميزانية عشوائياً، عملنا بأكثر من 10 حسابات إعلانية على Meta وTikTok وراقبنا مؤشرات CPM وCTR لاكتشاف الإجهاد الإعلاني مبكراً.',
      'featured.s4h': '04 · النتائج النهائية',
      'featured.o1': 'حوالي 30,000 طلب إجمالي عبر Meta وTikTok.',
      'featured.o2': 'حوالي 25,000 طلب مُسلَّم بنسبة تسليم تجاوزت 80%.',
      'featured.o3': 'استقرار متوسط تكلفة الطلب حول 75 جنيهاً خلال ذروة المنافسة.',
      'featured.o4': 'تطوير مستمر لإعلانات UGC وإعلانات المقارنة والمحتوى التعليمي.',
      'featured.lesson': '<strong>الخلاصة العملية:</strong> الـ Scaling الحقيقي مش مجرد رفع ميزانية يومية، بل منظومة تشغيل تتحمّل الضغط وتجديد مستمر للكريتيف وقراءة دقيقة لمؤشرات CPM وCTR قبل ارتفاع الـ CPA.',

      'results.kicker': 'دراسات حالة مختارة',
      'results.title': 'نتائج حقيقية. نمو قابل للقياس.',
      'results.desc': 'افتح أي دراسة حالة لقراءة القصة الكاملة واستعراض لوحات النتائج المُعتَّمة والدروس المستفادة.',

      'c1.kicker': 'منتجات رقمية · يوليو–أكتوبر 2026',
      'c1.title': 'توسيع مبيعات الكورسات لنخبة من صُنّاع المحتوى',
      'c1.k1': 'مبيعات (4 شهور)',
      'c1.k2': 'صافي الربح',
      'c1.k3': 'صنّاع محتوى',

      'c2.kicker': 'إعلانات \u2066Meta\u2069 · \u20666\u2069 شهور',
      'c2.title': 'نمو براند أدوات منزلية إلى 11.3 مليون جنيه مبيعات',
      'c2.k1': 'قيمة المشتريات',
      'c2.k2': 'الإنفاق الإعلاني',
      'c2.k3': 'عائد ROAS',

      'c3.kicker': 'إعلانات \u2066Meta\u2069 · \u20664\u2069 شهور',
      'c3.title': 'توسّع براند ألعاب أطفال بعائد 4.31x ROAS ثابت',
      'c3.k1': 'المبيعات',
      'c3.k2': 'عملية شراء',

      'c4.kicker': 'إعادة بناء متجر · \u2066WAHAG\u2069',
      'c4.title': 'من 70 ألف جنيه شهرياً إلى 8 مليون مبيعات',
      'c4.k1': 'إجمالي المبيعات',
      'c4.k2': 'الإنفاق الإعلاني',

      'services.kicker': 'الخدمات ومنهجية العمل',
      'services.title': 'إزاي بساعد البراندات تكبر بربحية؟',
      'services.desc': 'إدارة استحواذ متكاملة، وأنظمة اختبار كريتيف، وتحسين معدل التحويل — مش مجرد زرار Boost.',
      'srv.1.t': 'إدارة الإعلانات الممولة',
      'srv.1.p': 'بناء حملات Meta وTikTok وGoogle وSnapchat بهيكل نظيف يركّز على هامش الربح الفعلي والتوسع اليومي المحسوب.',
      'srv.2.t': 'استراتيجية الكريتيف والاختبار',
      'srv.2.p': 'تطوير الأفكار والـ Hooks وتوجيهات UGC ودورات اختبار أسبوعية تمنع تشبّع الإعلانات قبل رفع الميزانية.',
      'srv.3.t': 'إطلاق الكورسات والمنتجات الرقمية',
      'srv.3.p': 'إدارة الاستحواذ الكامل لصنّاع المحتوى في مصر والخليج والعالم مع تتبّع صافي الربح والمبالغ المحصّلة بدقة.',
      'srv.4.t': 'تحسين التحويل وتجربة المتجر (CRO)',
      'srv.4.p': 'مراجعة صفحات الهبوط وصياغة العروض وإزالة عوائق الدفع وفحص Pixel وCAPI لضمان تحويل كل زائر.',
      'platforms.label': 'المنصات والأدوات',
      'proc.1.k': 'الخطوة 01',
      'proc.1.t': 'التحليل والتأسيس',
      'proc.1.p': 'فحص بيانات الحساب السابقة واقتصاديات المنتج ودقة التتبّع ورحلة العميل قبل صرف جنيه إضافي.',
      'proc.2.k': 'الخطوة 02',
      'proc.2.t': 'اختبار سريع ومنهجي',
      'proc.2.p': 'إطلاق زوايا كريتيف وإعلانات UGC وتجارب استهداف مدروسة لاكتشاف الفائزين بأرقام شراء حقيقية.',
      'proc.3.k': 'الخطوة 03',
      'proc.3.t': 'توسع منضبط',
      'proc.3.p': 'مضاعفة الميزانية أفقياً ورأسياً مع حماية الـ ROAS ومتابعة إشارات الإجهاد الإعلاني وتجديد الكريتيف أسبوعياً.',

      'reviews.kicker': 'آراء العملاء',
      'reviews.title': 'ثقة العملاء، بكلامهم.',
      'reviews.desc': 'شهادات حقيقية من صُنّاع محتوى ومؤسسي براندات اشتغلنا معاهم.',

      'certs.kicker': 'الشهادات المعتمدة',
      'certs.title': 'تعلّم مستمر يصنع الفارق.',
      'certs.desc': 'اضغط على أي شهادة لعرضها بالحجم الكامل ودقة عالية.',
      'certs.zoom': 'عرض ↗',
      'certs.hint': 'اسحب أو استخدم الأسهم · اضغط للتكبير',

      'contact.kicker': 'خلّينا نشتغل سوا',
      'contact.title': 'عندك هدف نمو؟<br />نتكلم في الأرقام.',
      'contact.desc': 'متاح للعمل مع متاجر التجارة الإلكترونية وإطلاق الكورسات الرقمية ومراجعة الحسابات الإعلانية في مصر والخليج.',
      'contact.wa': 'واتساب مباشر',

      'brief.title': 'ملخص مشروع سريع',
      'brief.desc': 'اكتب تفاصيل البراند والميزانية — هننسخلك رسالة منظّمة ونفتحلك واتساب تلصقها وتبعتها في ثواني.',
      'brief.name': 'الاسم',
      'brief.namePh': 'مثال: أحمد حسن',
      'brief.brand': 'اسم البراند أو المتجر',
      'brief.brandPh': 'مثال: brandstore.com',
      'brief.budget': 'الميزانية الإعلانية الشهرية',
      'brief.b1': 'أقل من 50 ألف جنيه / \u2066$1,000\u2069',
      'brief.b2': '50 – 200 ألف جنيه / \u2066$1,000 – $4,000\u2069',
      'brief.b3': '200 – 500 ألف جنيه / \u2066$4,000 – $10,000\u2069',
      'brief.b4': 'أكثر من 500 ألف جنيه / \u2066$10,000+\u2069',
      'brief.goal': 'الهدف الأساسي',
      'brief.g1': 'توسيع مبيعات متجر إلكتروني',
      'brief.g2': 'إطلاق كورس أو منتج رقمي',
      'brief.g3': 'مراجعة وإصلاح حساب إعلاني',
      'brief.g4': 'استراتيجية كريتيف متكاملة',
      'brief.notes': 'تفاصيل أو تحدي حالي (اختياري)',
      'brief.notesPh': 'المنتج الأساسي، السوق المستهدف، أو المشكلة الحالية...',
      'brief.submit': 'نسخ الملخص وفتح واتساب ↗',
      'brief.note': 'بدون إعلانات أو رسائل مزعجة — مباشر لمحادثتنا على واتساب.',

      'footer.rights': 'جميع الحقوق محفوظة.',
      'footer.tagline': 'مشتري إعلانات محترف · نمو قابل للقياس.',
      'modal.visit': 'افتح صفحة فيسبوك ↗',
      'modal.stay': 'البقاء هنا',

      'common.zoom': 'تكبير الصورة ↗',
      'common.viewCase': 'عرض دراسة الحالة ↗',
      'common.backResults': '→ العودة لدراسات الحالة',
      'common.nextCase': 'دراسة الحالة التالية',
      'common.openNext': 'اقرأ الحالة التالية ←',
      'common.prev': 'السابق →',
      'common.next': '← التالي',

      'hl.kicker': 'دراسة حالة 02 · إعلانات Meta · 6 شهور',
      'hl.title': 'نمو براند أدوات منزلية إلى 11.3 مليون جنيه مبيعات',
      'hl.sub': 'ستة شهور من اختبار المنتجات وتنويع كريتيف UGC وتنظيم الحملات في سوق الأدوات المنزلية عالي المنافسة بمصر.',
      'hl.s1': 'قيمة المشتريات', 'hl.s1n': '22,913 عملية شراء مُسجّلة',
      'hl.s2': 'إجمالي الإنفاق الإعلاني', 'hl.s2n': 'عبر 670 حملة إعلانية',
      'hl.s3': 'العائد الإجمالي (ROAS)', 'hl.s3n': 'نمو من 2.8x في أول شهر (ذروة 6.6x)',
      'hl.storyK': 'رحلة الشغل', 'hl.storyT': 'القصة أكبر من منتج رابح واحد.',
      'hl.storyP1': 'بدأ الشغل باختبار أكثر من 20 منتجاً في الأدوات المنزلية والمطبخ والتنظيم والديكور، مع إعلانات UGC وصور عروض مباشرة لقياس الطلب الفعلي.',
      'hl.storyP2': 'وبمجرد تحديد المنتجات الفائزة، انتقلت الميزانية إلى حملات استحواذ وإعادة استهداف منظمة مع تجديد الكريتيف باستمرار لحماية الكفاءة طوال ستة شهور.',
      'hl.changedK': 'إيه اللي اتغير؟', 'hl.changedT': 'العوامل الأساسية وراء النمو.',
      'hl.b1': '<strong>اختبار المنتجات:</strong> تجربة 20+ منتجاً بأنواع مختلفة من الفيديو والـ UGC والصور الثابتة.',
      'hl.b2': '<strong>تركيز الميزانية:</strong> المنتجات الفائزة ساهمت بنحو 70% من إجمالي الإيرادات بعد عزلها.',
      'hl.b3': '<strong>هيكل كامل:</strong> فصل حملات اكتساب العملاء الجدد عن إعادة الاستهداف لتحقيق توازن بين الحجم والربحية.',
      'hl.b4': '<strong>تحسّن الكفاءة:</strong> ارتفع الـ ROAS من 2.8x في الشهر الأول إلى 6.36x إجمالي (وبذروة 6.6x في أشهر التوسع).',
      'hl.galK': 'أدلة موثّقة', 'hl.galT': 'لوحات نتائج مختارة',
      'hl.galDesc': 'ست لقطات رئيسية من Ads Manager بعد إزالة شريط المتصفح وتعتيم أسماء الحملات نهائياً. اضغط للتكبير.',
      'hl.p1t': 'إجمالي الحساب الأساسي (670 حملة)',
      'hl.p2t': 'لقطة المبيعات والتفاعل (643 حملة)',
      'hl.p3t': 'حساب إعلاني ثانوي (304 حملة)',
      'hl.p4t': 'مجموعة حملات التوسع (668 حملة)',
      'hl.p5t': 'مجموعة المنتجات الرابحة (93 حملة)',
      'hl.p6t': 'تفصيل منتج رئيسي (26 حملة)',
      'hl.note': 'ملاحظة: اللقطات تعكس فترات أو فلاتر متداخلة من نفس بيئة الحساب فلا تُجمع معاً. قيمة المشتريات المنسوبة للإعلانات تمثل إجمالي المبيعات وليس صافي الربح.',

      'ty.kicker': 'دراسة حالة 03 · إعلانات Meta · 4 شهور',
      'ty.title': 'توسّع براند ألعاب أطفال بعائد 4.31x ROAS ثابت',
      'ty.sub': 'من تحليل السوق واختبار الألعاب التعليمية والموسمية إلى تحقيق 12,631 عملية شراء بتكلفة شراء منضبطة.',
      'ty.s1': 'إجمالي المبيعات', 'ty.s1n': '4,334,628.59 ج.م بدقة',
      'ty.s2': 'إجمالي الإنفاق', 'ty.s2n': '1,005,534.13 ج.م بدقة',
      'ty.s3': 'العائد الإجمالي ROAS', 'ty.s3n': 'عبر 449 حملة إعلانية',
      'ty.s4': 'متوسط تكلفة الشراء', 'ty.s4n': '12,631 عملية شراء',
      'ty.storyK': 'رحلة الشغل', 'ty.storyT': 'نمو مستمر بتكلفة شراء محسوبة.',
      'ty.storyP1': 'بدأنا بتحليل المنافسين واختبار ألعاب تعليمية وترفيهية وموسمية لمعرفة المنتجات الأسرع في التحويل دون الإضرار بهامش الربح.',
      'ty.storyP2': 'بعد إثبات المنتجات الرابحة، توسعنا بمزيج متوازن من حملات CBO/ABO وإعادة الاستهداف وفيديوهات UGC واقعية.',
      'ty.outK': 'النتائج الموثّقة', 'ty.outT': 'أرقام مطابقة مباشرة لـ Ads Manager.',
      'ty.b1': '<strong>نمو مبيعات +330%</strong> خلال أربعة شهور من التوسع المستمر.',
      'ty.b2': '<strong>12,631 عملية شراء</strong> بمتوسط تكلفة شراء دقيق قدره <strong>79.61 جنيه</strong>.',
      'ty.b3': '<strong>4,334,628.59 جنيه</strong> مبيعات مقابل <strong>1,005,534.13 جنيه</strong> إنفاق = <strong>4.31x ROAS</strong> بالضبط.',
      'ty.b4': 'بناء قاعدة عملاء متكررين تدعم الإطلاقات الموسمية التالية.',
      'ty.galK': 'أدلة موثّقة', 'ty.galT': 'لوحات نتائج مختارة',
      'ty.galDesc': 'ست لقطات موثّقة من Ads Manager بعد قص المتصفح وتعتيم أسماء الحملات نهائياً.',
      'ty.p1t': 'إجمالي 4 شهور (449 حملة)',
      'ty.p2t': 'مجموعة التوسع الأساسية (47 حملة)',
      'ty.p3t': 'ذروة الأداء (يوليو 2025)',
      'ty.p4t': 'شهر الانطلاقة (يونيو 2025)',
      'ty.p5t': 'فترة حجم مبيعات عالٍ (3,475 شراء)',
      'ty.p6t': 'سباق 6 أيام (1–6 نوفمبر 2025)',
      'ty.note': 'ملاحظة: اللقطات تمثل فترات زمنية أو فلاتر متداخلة لنفس الحساب فلا تُجمع معاً. قيمة المبيعات المنسوبة للإعلانات لا تمثل صافي الربح.',

      'wh.kicker': 'دراسة حالة 04 · إعادة بناء متجر · WAHAG',
      'wh.title': 'من 70 ألف جنيه شهرياً إلى 8 مليون مبيعات',
      'wh.sub': 'مش كل دراسة حالة بتبدأ بتعديل حملة؛ أحياناً النمو يحتاج إعادة بناء المتجر والاستراتيجية من الأساس.',
      'wh.s1': 'إجمالي المبيعات', 'wh.s1n': 'من يناير 2026 · الحساب الأساسي',
      'wh.s2': 'إجمالي الإنفاق', 'wh.s2n': '1,514,619 ج.م موثّق',
      'wh.s3': 'العائد على الإنفاق',
      'wh.storyK': 'التأسيس', 'wh.storyT': 'إصلاح البيزنس قبل رفع الميزانية.',
      'wh.p1': 'في بداية شغلنا مع وهج، كان المتجر مبنياً على منصة محدودة أثرت على استقرار التتبّع والسرعة والتحكم في تجربة الشراء — مما جعل التوسع الحقيقي مستحيلاً.',
      'wh.p2': 'بدلاً من ضخ ميزانية في مسار شراء به تسريب، أعدنا بناء الموقع بالكامل على WordPress. وفي سوق الإضاءة والنجف مرتفع السعر، كان التحكم في التجربة والثقة نقطة التحول.',
      'wh.execK': 'منظومة النمو', 'wh.execT': 'من 70 ألف إلى ملايين مستمرة.',
      'wh.b1': 'فهم رحلة المشتري الحقيقية لمنتجات الإضاءة والنجف في مصر.',
      'wh.b2': 'تحديد شريحة العميل المثالي بدقة بدلاً من الاستهداف العشوائي.',
      'wh.b3': 'اختبار زوايا كريتيف متنوعة لتحريك قرار الشراء عالي القيمة.',
      'wh.b4': 'إعادة هيكلة الحملات حول الفائزين وإعادة توزيع الميزانية باستمرار.',
      'wh.b5': 'الانتقال من 100 ألف ← 500 ألف ← مليون ← 8 مليون جنيه مبيعات مستمرة.',
      'wh.galK': 'أدلة الأداء', 'wh.galT': 'معرض نتائج الحملات',
      'wh.galDesc': 'خمس لقطات من Ads Manager بعد قص شريط التابلت وتعتيم أسماء الحملات نهائياً. اضغط للتكبير.',

      'cr.kicker': 'دراسة حالة 01 · المنتجات الرقمية · يوليو–أكتوبر 2026',
      'cr.title': 'إزاي حققنا أكثر من 1.56 مليون دولار مبيعات كورسات لعدة صُنّاع محتوى',
      'cr.sub': 'إدارة الإعلانات والتوسع الدولي وتتبّع صافي الربح لعدة صُنّاع محتوى في مصر والخليج والجمهور العربي عالمياً.',
      'cr.s1': 'إجمالي المبيعات (يوليو–أكتوبر)', 'cr.s1n': 'لوحة All-Time: أكثر من $1.66M',
      'cr.s2': 'صافي الربح (يوليو–أكتوبر)',
      'cr.s3': 'المبالغ المحصّلة',
      'cr.s4': 'فترة التقرير الأساسية', 'cr.monthsWord': 'شهور', 'cr.s4n': 'سجلات الأفراد من مايو لأكتوبر',
      'cr.allK': 'الأداء الإجمالي', 'cr.allT': 'كل صُنّاع المحتوى · شهرياً',
      'cr.allDesc': 'مجموع الشهور الأربعة يساوي بدقة $1,560,221 مبيعات و$880,711 صافي ربح. اضغط على أي صورة للتكبير.',
      'cr.gross': 'إجمالي المبيعات', 'cr.net': 'صافي الربح', 'cr.cash': 'المبالغ المحصّلة',
      'cr.indK': 'تفصيل كل صانع محتوى',
      'cr.solafaP': 'النتائج الشهرية من يونيو إلى أكتوبر 2026.',
      'cr.abuzaidP': 'ملخص أداء إطلاق سبتمبر 2026.',
      'cr.ghandourP': 'لوحات الأداء الشهرية من مايو إلى أكتوبر 2026.',
      'cr.hagarP': 'لوحات أداء سبتمبر 2026.',
      'cr.bassemP': 'لوحات الأداء الشهرية من يوليو إلى أكتوبر 2026.',
      'cr.gharibP': 'لوحات أداء شهري يوليو وسبتمبر 2026.',
      'cr.saifP': 'سبتمبر 2026 وفترات إضافية.',

      'mo.may26': 'مايو 2026', 'mo.jun26': 'يونيو 2026', 'mo.jul26': 'يوليو 2026',
      'mo.aug26': 'أغسطس 2026', 'mo.sep26': 'سبتمبر 2026', 'mo.oct26': 'أكتوبر 2026',
      'mo.sepoct26': 'سبتمبر – أكتوبر 2026', 'mo.extra': 'فترات إضافية',
    }
  };

  let currentLang = localStorage.getItem('me_lang') || 'en';
  if (!I18N[currentLang]) currentLang = 'en';

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : 'en';
    localStorage.setItem('me_lang', currentLang);
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    const toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.textContent = currentLang === 'en' ? 'عربي' : 'EN';
      toggle.setAttribute('aria-label', currentLang === 'en' ? 'التبديل إلى العربية' : 'Switch to English');
    }

    const booksBtn = document.getElementById('booksStoryToggle');
    if (booksBtn) {
      const open = booksBtn.getAttribute('aria-expanded') === 'true';
      booksBtn.textContent = open ? dict['featured.readLess'] : dict['featured.readMore'];
    }
  }

  /* ==========================================================================
     2. Legacy Hash Redirector (keeps old #case-* links alive!)
     ========================================================================== */
  function redirectLegacyHashes() {
    if (window.location.pathname.includes('/cases/')) return;
    const map = {
      '#case-course-creators': 'cases/creators.html',
      '#case-home-living': 'cases/home-living.html',
      '#case-toys': 'cases/toys.html',
      '#case-wahag': 'cases/wahag.html',
    };
    const dest = map[window.location.hash];
    if (dest) window.location.replace(dest);
  }

  /* ==========================================================================
     3. Toast Helper
     ========================================================================== */
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3600);
  }

  /* ==========================================================================
     4. Header Scroll Progress, Auto-Hide, ScrollSpy & Mobile Drawer
     ========================================================================== */
  function initNavigation() {
    const bar = document.getElementById('scrollProgress');
    const header = document.getElementById('topbar');
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      const y = window.scrollY;
      if (bar) {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / docH))})`;
      }
      if (header) {
        if (y > 120 && y > lastY + 8) header.classList.add('is-hidden');
        else if (y < lastY - 6 || y < 80) header.classList.remove('is-hidden');
      }
      lastY = y;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    }, { passive: true });
    onScroll();

    // Active section highlight
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (navLinks.length && 'IntersectionObserver' in window) {
      const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach((sec) => spy.observe(sec));
    }

    // Mobile drawer
    const menuBtn = document.getElementById('menuBtn');
    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeBtn = document.getElementById('drawerClose');

    const setDrawer = (open) => {
      if (!menuBtn || !drawer || !backdrop) return;
      menuBtn.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      backdrop.classList.toggle('is-open', open);
      backdrop.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    if (menuBtn) menuBtn.addEventListener('click', () => setDrawer(menuBtn.getAttribute('aria-expanded') !== 'true'));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
    if (drawer) drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) setDrawer(false);
    });
  }

  /* ==========================================================================
     5. KPI Counters & Snappy Scroll Reveals
     ========================================================================== */
  function initCountersAndReveals() {
    const counters = Array.from(document.querySelectorAll('.counter[data-target]'));
    const animateCounter = (el) => {
      if (el.dataset.done === '1') return;
      el.dataset.done = '1';
      const target = Number(el.dataset.target || 0);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        el.textContent = target.toLocaleString('en-US');
        return;
      }
      const start = performance.now();
      const duration = 850;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-US');
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (counters.length) {
      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              animateCounter(en.target);
              obs.unobserve(en.target);
            }
          });
        }, { threshold: 0.2 });
        counters.forEach((c) => obs.observe(c));
      } else {
        counters.forEach(animateCounter);
      }
    }

    const reveals = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!reveals.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    document.body.classList.add('motion-ready');
    const rObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          rObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach((el) => rObs.observe(el));
  }

  /* ==========================================================================
     6. Unified Accessible Lightbox (supports single image & prev/next groups)
     ========================================================================== */
  const lbState = { items: [], index: 0, lastFocus: null };

  function openLightbox(items, startIndex = 0) {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCaption');
    const prev = document.getElementById('lightboxPrev');
    const next = document.getElementById('lightboxNext');
    const closeBtn = document.getElementById('lightboxClose');
    if (!lb || !img || !items.length) return;

    lbState.items = items;
    lbState.index = Math.max(0, Math.min(items.length - 1, startIndex));
    lbState.lastFocus = document.activeElement;

    const render = () => {
      const it = lbState.items[lbState.index];
      img.src = it.src;
      img.alt = it.caption || 'Preview';
      if (cap) cap.textContent = items.length > 1
        ? `${lbState.index + 1} / ${items.length}${it.caption ? ' — ' + it.caption : ''}`
        : (it.caption || '');
      if (prev) prev.hidden = items.length <= 1;
      if (next) next.hidden = items.length <= 1;
    };
    render();
    lb._render = render;

    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function initLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    const closeBtn = document.getElementById('lightboxClose');
    const prev = document.getElementById('lightboxPrev');
    const next = document.getElementById('lightboxNext');

    const close = () => {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lbState.lastFocus && typeof lbState.lastFocus.focus === 'function') lbState.lastFocus.focus();
    };
    const step = (delta) => {
      if (lbState.items.length <= 1) return;
      lbState.index = (lbState.index + delta + lbState.items.length) % lbState.items.length;
      if (lb._render) lb._render();
    };

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prev) prev.addEventListener('click', () => step(-1));
    if (next) next.addEventListener('click', () => step(1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });

    // Bind every element with data-lightbox-src
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox-src]');
      if (!trigger) return;
      e.preventDefault();
      const group = trigger.closest('[data-lightbox-group]');
      if (group) {
        const nodes = Array.from(group.querySelectorAll('[data-lightbox-src]'));
        const items = nodes.map((n) => ({ src: n.dataset.lightboxSrc, caption: n.dataset.lightboxCaption || n.getAttribute('alt') || '' }));
        openLightbox(items, Math.max(0, nodes.indexOf(trigger)));
      } else {
        openLightbox([{ src: trigger.dataset.lightboxSrc, caption: trigger.dataset.lightboxCaption || '' }], 0);
      }
    });
  }

  /* ==========================================================================
     7. Collaborations Marquee + Desktop Arrows + Confirmation Modal
     ========================================================================== */
  function initCollabs() {
    const win = document.getElementById('collabsWindow');
    const track = document.getElementById('collabsTrack');
    const prevBtn = document.getElementById('collabPrev');
    const nextBtn = document.getElementById('collabNext');
    if (!win || !track) return;

    // Duplicate items seamlessly once
    if (!track.dataset.cloned) {
      Array.from(track.children).forEach((node) => {
        const clone = node.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.setAttribute('tabindex', '-1');
        track.appendChild(clone);
      });
      track.dataset.cloned = '1';
    }

    let resumeTimer;
    let suppressClickUntil = 0;
    const pauseAuto = () => {
      win.classList.add('is-manual');
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => win.classList.remove('is-manual'), 4000);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => { pauseAuto(); win.scrollBy({ left: -280, behavior: 'smooth' }); });
    if (nextBtn) nextBtn.addEventListener('click', () => { pauseAuto(); win.scrollBy({ left: 280, behavior: 'smooth' }); });

    let dragging = false, moved = false, startX = 0, startScroll = 0;
    win.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true; moved = false; startX = e.clientX; startScroll = win.scrollLeft;
      win.classList.add('is-manual');
      clearTimeout(resumeTimer);
    });
    win.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      win.scrollLeft = startScroll - dx;
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      if (moved) suppressClickUntil = Date.now() + 200;
      pauseAuto();
    };
    win.addEventListener('pointerup', endDrag);
    win.addEventListener('pointercancel', endDrag);
    win.addEventListener('wheel', pauseAuto, { passive: true });
    win.addEventListener('touchstart', pauseAuto, { passive: true });

    // Confirmation modal
    const modal = document.getElementById('creatorModal');
    const title = document.getElementById('creatorModalTitle');
    const copy = document.getElementById('creatorModalCopy');
    const visit = document.getElementById('creatorModalVisit');
    const closeBtn = document.getElementById('creatorModalClose');
    const stayBtn = document.getElementById('creatorModalStay');
    if (!modal) return;

    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    track.addEventListener('click', (e) => {
      const card = e.target.closest('a.collab-card[data-creator-url]');
      if (!card) return;
      e.preventDefault();
      if (Date.now() < suppressClickUntil) return;
      const name = card.dataset.creatorName || 'this partner';
      if (title) title.textContent = currentLang === 'ar' ? `زيارة صفحة ${name}؟` : `Visit ${name}?`;
      if (copy) copy.textContent = currentLang === 'ar'
        ? `هل ترغب في فتح صفحة ${name} على فيسبوك في تبويب جديد؟`
        : `Would you like to open ${name}’s Facebook page in a new tab?`;
      if (visit) visit.href = card.dataset.creatorUrl;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (stayBtn) stayBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });
  }

  /* ==========================================================================
     8. Featured Books Slider & Smooth Story Accordion
     ========================================================================== */
  function initBooksCase() {
    const img = document.getElementById('booksSlide');
    const counter = document.getElementById('booksCounter');
    const prev = document.getElementById('booksPrev');
    const next = document.getElementById('booksNext');
    const zoom = document.getElementById('booksZoom');

    if (img && counter) {
      const slides = Array.from({ length: 6 }, (_, i) => ({
        src: `assets/img/cases/books/slide-0${i + 1}.webp`,
        caption: `Kids Books Case Study — Dashboard 0${i + 1} / 06`
      }));
      let idx = 0;
      const show = (n) => {
        idx = (n + slides.length) % slides.length;
        img.src = slides[idx].src;
        img.alt = slides[idx].caption;
        counter.textContent = `0${idx + 1} / 0${slides.length}`;
      };
      if (prev) prev.addEventListener('click', () => show(idx - 1));
      if (next) next.addEventListener('click', () => show(idx + 1));
      img.addEventListener('click', () => openLightbox(slides, idx));
      if (zoom) zoom.addEventListener('click', () => openLightbox(slides, idx));
    }

    const toggle = document.getElementById('booksStoryToggle');
    const panel = document.getElementById('booksFullStory');
    if (toggle && panel) {
      toggle.addEventListener('click', () => {
        const opening = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(opening));
        panel.classList.toggle('is-open', opening);
        const dict = I18N[currentLang];
        toggle.textContent = opening ? dict['featured.readLess'] : dict['featured.readMore'];
      });
    }
  }

  /* ==========================================================================
     9. WAHAG Slider (uses permanently redacted WebP slides!)
     ========================================================================== */
  function initWahagSlider() {
    const img = document.getElementById('wahagSlide');
    const counter = document.getElementById('wahagCounter');
    const dotsWrap = document.getElementById('wahagDots');
    if (!img || !counter) return;

    const slides = Array.from({ length: 5 }, (_, i) => ({
      src: `../assets/img/cases/wahag/slide-0${i + 1}.webp`,
      caption: `WAHAG — Redacted Meta Ads Dashboard 0${i + 1} / 05`
    }));
    let idx = 0;

    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slider-dot' + (i === 0 ? ' is-active' : '');
      b.setAttribute('aria-label', `Slide ${i + 1}`);
      b.addEventListener('click', () => show(i));
      if (dotsWrap) dotsWrap.appendChild(b);
      return b;
    });

    const show = (n) => {
      idx = (n + slides.length) % slides.length;
      img.src = slides[idx].src;
      img.alt = slides[idx].caption;
      counter.textContent = `0${idx + 1} / 0${slides.length}`;
      dots.forEach((d, j) => d.classList.toggle('is-active', j === idx));
    };

    ['wahagPrev', 'wahagPrevBtn'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => show(idx - 1));
    });
    ['wahagNext', 'wahagNextBtn'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => show(idx + 1));
    });
    img.addEventListener('click', () => openLightbox(slides, idx));
  }

  /* ==========================================================================
     10. Certifications Horizontal Carousel Controls
     ========================================================================== */
  function initCertCarousel() {
    const scroller = document.getElementById('certCarousel');
    const prev = document.getElementById('certPrev');
    const next = document.getElementById('certNext');
    const count = document.getElementById('certCount');
    if (!scroller || !prev || !next || !count) return;

    const cards = Array.from(scroller.querySelectorAll('.cert-card'));
    const update = () => {
      const max = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
      const pos = Math.abs(scroller.scrollLeft);
      const ratio = pos / max;
      const active = Math.min(cards.length, Math.max(1, Math.round(ratio * (cards.length - 1)) + 1));
      count.textContent = `${String(active).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
      prev.disabled = pos <= 4;
      next.disabled = pos >= max - 4;
    };
    const dirMul = () => (document.documentElement.dir === 'rtl' ? -1 : 1);
    const stepSize = () => (cards[0] ? cards[0].getBoundingClientRect().width + 16 : 290);

    prev.addEventListener('click', () => scroller.scrollBy({ left: -stepSize() * dirMul(), behavior: 'smooth' }));
    next.addEventListener('click', () => scroller.scrollBy({ left: stepSize() * dirMul(), behavior: 'smooth' }));
    scroller.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ==========================================================================
     11. Creators Month-to-Month Carousels
     ========================================================================== */
  function initMonthCarousels() {
    document.querySelectorAll('[data-month-carousel]').forEach((box) => {
      const slides = Array.from(box.querySelectorAll('.month-slide'));
      const controls = box.querySelector('.month-controls');
      if (slides.length < 2 || !controls) return;

      let idx = 0;
      const progress = document.createElement('div');
      progress.className = 'month-progress';
      const count = document.createElement('span');
      count.className = 'month-count num';
      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'slider-dots';

      const nav = document.createElement('div');
      nav.className = 'month-nav';
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'btn btn-secondary btn-sm';
      prevBtn.dataset.i18n = 'common.prev';
      prevBtn.textContent = I18N[currentLang]['common.prev'];
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'btn btn-secondary btn-sm';
      nextBtn.dataset.i18n = 'common.next';
      nextBtn.textContent = I18N[currentLang]['common.next'];

      const dots = slides.map((s, i) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.className = 'slider-dot' + (i === 0 ? ' is-active' : '');
        d.setAttribute('aria-label', s.dataset.monthLabel || `Month ${i + 1}`);
        d.addEventListener('click', () => show(i));
        dotsWrap.appendChild(d);
        return d;
      });

      const show = (n) => {
        idx = Math.max(0, Math.min(slides.length - 1, n));
        slides.forEach((s, j) => s.classList.toggle('is-active', j === idx));
        dots.forEach((d, j) => d.classList.toggle('is-active', j === idx));
        count.textContent = `${slides[idx].dataset.monthLabel || ''} · ${idx + 1} / ${slides.length}`;
        prevBtn.disabled = idx === 0;
        nextBtn.disabled = idx === slides.length - 1;
      };

      prevBtn.addEventListener('click', () => show(idx - 1));
      nextBtn.addEventListener('click', () => show(idx + 1));
      progress.append(count, dotsWrap);
      nav.append(prevBtn, nextBtn);
      controls.append(progress, nav);
      show(0);
    });
  }

  /* ==========================================================================
     12. Quick Project Brief Builder (Copy + Open WhatsApp)
     ========================================================================== */
  function initBriefForm() {
    const form = document.getElementById('briefForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (form.name.value || '').trim();
      const brand = (form.brand.value || '').trim();
      const budget = form.budget.value;
      const goal = form.goal.value;
      const notes = (form.notes.value || '').trim();

      const msg = currentLang === 'ar'
        ? `مرحباً مصطفى، أرغب في مناقشة مشروع:\n• الاسم: ${name}\n• البراند/المتجر: ${brand}\n• الميزانية الشهرية: ${budget}\n• الهدف الأساسي: ${goal}${notes ? `\n• تفاصيل إضافية: ${notes}` : ''}`
        : `Hi Mostafa, I'd like to discuss a growth project:\n• Name: ${name}\n• Brand / Store: ${brand}\n• Monthly Ad Spend: ${budget}\n• Goal: ${goal}${notes ? `\n• Notes: ${notes}` : ''}`;

      try {
        await navigator.clipboard.writeText(msg);
        showToast(currentLang === 'ar' ? 'تم نسخ الملخص! الصقه وأرسله الآن في واتساب.' : 'Brief copied! Opening WhatsApp so you can paste & send.');
      } catch (_) {
        showToast(currentLang === 'ar' ? 'جاري فتح واتساب...' : 'Opening WhatsApp...');
      }

      window.open('https://wa.me/qr/ECQ5HJTSQEAYA1', '_blank', 'noopener,noreferrer');
    });
  }

  /* ==========================================================================
     13. Subtle Mouse-Tracking Spotlight Sheen (hover-capable desktops only)
     ========================================================================== */
  function initSpotlightSheen() {
    if (!window.matchMedia('(hover: hover)').matches) return;
    document.querySelectorAll('.case-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });
    });
  }

  /* ==========================================================================
     Initialize Everything
     ========================================================================== */
  function init() {
    redirectLegacyHashes();

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    applyLanguage(currentLang);
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => applyLanguage(currentLang === 'en' ? 'ar' : 'en'));
    }

    initNavigation();
    initCountersAndReveals();
    initLightbox();
    initCollabs();
    initBooksCase();
    initWahagSlider();
    initCertCarousel();
    initMonthCarousels();
    initBriefForm();
    initSpotlightSheen();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
