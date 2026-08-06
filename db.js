/* ==========================================================================
   QUDSIWOOD - CENTRAL MOCK DATABASE & DATA ARCHITECTURE
   ========================================================================== */

const QudsiwoodDB = {
  // Master Catalog Data
  catalog: [
    {
      id: "mov-1",
      type: "movie",
      titleAr: "شمس القدس المشرقة",
      titleEn: "The Bright Sun of Al-Quds",
      poster: "https://images.unsplash.com/photo-1578898835028-267b0990865c?q=80&w=800&auto=format&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop",
      year: 2026,
      rating: 9.8,
      match: 99,
      quality: "4K UHD",
      duration: "2h 15m",
      genres: ["أكشن", "دراما", "تاريخي", "Action", "Drama", "History"],
      country: "فلسطين / اليمن",
      director: "م. محمد شكري القدسي",
      cast: ["أحمد زكي المالي", "سارة القدسي", "جمال سليمان"],
      descAr: "ملحمة درامية سينمائية فائقة الروعة تنقل المعالم والأصالة التاريخية للقدس والشرق، بأحدث تقنيات التصوير السينمائي في عام 2026.",
      descEn: "A breathtaking cinematic historical masterpiece portraying the authentic beauty, heritage, and resilience of the Orient.",
      isTrending: true,
      isTopRated: true,
      isNew: true,
      isFeatured: true,
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      servers: [
        { name: "Server 1 [VIP 4K Ultra]", quality: "2160p", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
        { name: "Server 2 [Fast 1080p CDN]", quality: "1080p", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
        { name: "Server 3 [Backup Server]", quality: "720p", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" }
      ],
      subtitles: [
        { lang: "ar", label: "العربية (مترجم احترافي)" },
        { lang: "en", label: "English CC" }
      ]
    },
    {
      id: "tv-1",
      type: "tv",
      titleAr: "فرسان الشرق 2026",
      titleEn: "Knights of the Orient",
      poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop",
      year: 2026,
      rating: 9.6,
      match: 97,
      quality: "FHD 1080p",
      duration: "الموسم 1 (12 الحلقة)",
      genres: ["مغامرة", "تشويق", "Adventure", "Thriller"],
      country: "عربي مشترك",
      director: "طارق العريان",
      cast: ["باسل خياط", "قصي خولي", "صبا مبارك"],
      descAr: "مسلسل إثارة وتاريخ حديث يستعرض أسرار وتحالفات عالم الصقور والسينما الشرقية في إطار درامي عالي التكلفة.",
      descEn: "A high-budget modern thriller series uncovering secrets and alliances in an immersive oriental setting.",
      isTrending: true,
      isTopRated: true,
      isNew: true,
      isFeatured: false,
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      seasons: [
        {
          seasonNum: 1,
          episodes: [
            { epNum: 1, titleAr: "الحلقة 1: البداية", titleEn: "Ep 1: The Awakening", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
            { epNum: 2, titleAr: "الحلقة 2: المواجهة", titleEn: "Ep 2: The Confrontation", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
            { epNum: 3, titleAr: "الحلقة 3: الحقيقة", titleEn: "Ep 3: Unveiled Truth", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" }
          ]
        }
      ]
    },
    {
      id: "ani-1",
      type: "anime",
      titleAr: "أسطورة النجم الذهبي",
      titleEn: "Legend of the Golden Star",
      poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1600&auto=format&fit=crop",
      year: 2026,
      rating: 9.9,
      match: 98,
      quality: "4K Remastered",
      duration: "الموسم 2",
      genres: ["أنمي", "خيالي", "أنيميشن", "Anime", "Fantasy"],
      country: "اليابان / مدبلج عربي",
      director: "Makoto Shinkai",
      cast: ["Ayumu Murase", "Aoi Yuki"],
      descAr: "أنمي ياباني أسطوري مدبلج ومدبلج بالكامل بلغة عربية فصحى فاخرة بصوت قمم الفن العربي.",
      descEn: "An epic anime saga translated into master-class Arabic orchestral voiceover.",
      isTrending: true,
      isTopRated: true,
      isNew: true,
      isFeatured: false,
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
    },
    {
      id: "doc-1",
      type: "doc",
      titleAr: "أسرار الفن السابع والقدس",
      titleEn: "Secrets of Seventh Art & Al-Quds",
      poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1600&auto=format&fit=crop",
      year: 2026,
      rating: 9.7,
      match: 95,
      quality: "4K HDR",
      duration: "1h 45m",
      genres: ["وثائقي", "سينما", "Documentary"],
      country: "فلسطين",
      director: "م. محمد شكري القدسي",
      cast: ["نخبة من المؤرخين والسينمائيين"],
      descAr: "فيلم وثائقي يستكشف أصول ومستقبل السينما العربية الفاخرة وتأثير القدس الهام في تاريخ الفنون.",
      descEn: "A powerful documentary highlighting the deep influence of oriental history on world cinema.",
      isTrending: false,
      isTopRated: true,
      isNew: true,
      isFeatured: false,
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
    },
    {
      id: "prog-1",
      type: "program",
      titleAr: "سهرة سينما القدسي 2026",
      titleEn: "Cinema Al-Qudsi Gala Show",
      poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1600&auto=format&fit=crop",
      year: 2026,
      rating: 9.5,
      match: 94,
      quality: "1080p Live Stream",
      duration: "برنامج أسبوعي",
      genres: ["برامج", "حوارات", "TV Program", "Talk Show"],
      country: "اليمن / القدس",
      director: "محمد شكري القدسي",
      cast: ["م. محمد شكري القدسي", "ضيوف سينمائيين"],
      descAr: "برنامج سينمائي حواري أسبوعي يقدم أعمق المراجعات النقدية والحوارات الحصرية مع نجوم وصناع السينما.",
      descEn: "Weekly flagship talk show bringing exclusive insider reviews and interviews with legendary directors.",
      isTrending: true,
      isTopRated: false,
      isNew: true,
      isFeatured: false,
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutback2012.mp4"
    }
  ],

  // Registered Mock Users
  users: [
    {
      id: "u-100",
      name: "م. محمد شكري القدسي",
      email: "dyshmhmdshkryahmdbdallh@gmail.com",
      role: "Super Admin",
      roleClass: "role-superadmin",
      tier: "VIP Founder",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
    },
    {
      id: "u-101",
      name: "أحمد علي السينمائي",
      email: "ahmed@qudsiwood.com",
      role: "Admin",
      roleClass: "role-admin",
      tier: "VIP",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
      id: "u-102",
      name: "سارة محمود",
      email: "sara@qudsiwood.com",
      role: "Moderator",
      roleClass: "role-moderator",
      tier: "Premium",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    }
  ],

  // Platform Reviews
  reviews: [
    {
      id: "rev-1",
      itemId: "mov-1",
      userName: "د. طارق خالد",
      rating: 5,
      date: "2026-08-01",
      comment: "منصة قدسيوود تجربة سينمائية لا مثيل لها! جودة الصورة والسرعة والتصاميم الذهبية الفاخرة تفوقت حتى على المنصات العالمية."
    },
    {
      id: "rev-2",
      itemId: "mov-1",
      userName: "ليلى العلي",
      rating: 5,
      date: "2026-08-03",
      comment: "تحية تقدير للمهندس محمد شكري القدسي على هذا الإنجاز العربي الخالد. التصميم والهوية الشرقية مبهرة للغاية."
    }
  ],

  // Categories & Genres
  genres: ["أكشن", "دراما", "تاريخي", "مغامرة", "تشويق", "أنمي", "وثائقي", "برامج", "رعب", "كوميدي", "رومانسية", "خيال علمي"],

  // Audit System Logs
  systemLogs: [
    { id: "log-1", time: "2026-08-06 02:15:00", action: "SYSTEM_BOOT", user: "Super Admin", details: "Core AI Recommendation Engine Initialized Cleanly." },
    { id: "log-2", time: "2026-08-06 02:20:10", action: "SECURITY_SCAN", user: "CyberSecurity Engine", details: "0 Security vulnerabilities found. CSRF & CSP active." }
  ]
};
