// Shipped with the site so projects are visible even when the API is asleep or down.
const projects = [
  {
    id: "comet",
    title: "COMET Chat",
    description: {
      de: "Chat-App mit Räumen und Kontakten, entwickelt im 4er-Team als Abschlussprojekt. Mein Teil: Login mit Google und Facebook (Passport), Freundschaftsanfragen, Nutzersuche und E-Mail-Versand, in Frontend und Backend.",
      en: "Chat app with rooms and contacts, built by a team of four as our final project. My part: Google and Facebook login (Passport), friend requests, user search and email delivery, across frontend and backend.",
      ar: "تطبيق دردشة بغرف وجهات اتصال، طورناه كفريق من أربعة أشخاص كمشروع تخرج. مساهمتي: تسجيل الدخول عبر Google و Facebook (Passport)، طلبات الصداقة، البحث عن المستخدمين وإرسال البريد الإلكتروني في الواجهة الأمامية والخلفية.",
    },
    technologies: ["React", "Node.js", "Express", "Socket.io", "MongoDB", "Passport", "Tailwind CSS"],
    status: "completed",
    image: "/images/projects/comet.webp",
    github: "https://github.com/FinalProjectYZPIH/FinalProject",
  },
  {
    id: "booking",
    title: "Full-Stack Booking App",
    description: {
      de: "Hotelbuchung nach dem Vorbild von Booking.com: Suche nach Ort, Zeitraum und Gästen, Zimmerauswahl und Reservierung. REST-API mit JWT-Login über HTTP-only-Cookies und getrennten Rechten für Nutzer und Admins.",
      en: "Hotel booking modelled on Booking.com: search by destination, dates and guests, room selection and reservation. REST API with JWT login via HTTP-only cookies and separate user and admin permissions.",
      ar: "تطبيق حجز فنادق مستوحى من Booking.com: بحث حسب الوجهة والتاريخ وعدد الضيوف، اختيار الغرف والحجز. واجهة REST مع تسجيل دخول JWT عبر HTTP-only cookies وصلاحيات منفصلة للمستخدم والمدير.",
    },
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    status: "completed",
    image: "/images/projects/booking.webp",
    github: "https://github.com/imadteryaki/fullstack-booking-app",
  },
  {
    id: "portfolio",
    title: "Developer Portfolio",
    description: {
      de: "Diese Website: dreisprachig (DE/EN/AR) inklusive Rechts-nach-links-Layout, mit druckbarem Lebenslauf und geschütztem Adminbereich zum Verwalten der Projekte samt Bild-Upload.",
      en: "This website: three languages (DE/EN/AR) including right-to-left layout, a printable CV and a protected admin area for managing projects with image upload.",
      ar: "هذا الموقع: ثلاث لغات (DE/EN/AR) مع دعم الاتجاه من اليمين إلى اليسار، سيرة ذاتية قابلة للطباعة ولوحة إدارة محمية للمشاريع مع رفع الصور.",
    },
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Express", "MongoDB"],
    status: "completed",
    image: "/images/projects/portfolio.webp",
    github: "https://github.com/imadteryaki/portfolio",
    liveDemo: "https://imadteryaki.vercel.app",
  },
];

export default projects;
