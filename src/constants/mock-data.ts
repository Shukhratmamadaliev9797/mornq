import type {
  Employee,
  Family,
  HelpType,
  LoginPageContent,
  Notification,
  Region,
  Task,
  Visit,
} from "@/types";

export const regions: Region[] = [
  { id: "r1", name: "Toshkent", manager: "Olim Rahimov", familiesCount: 152 },
  { id: "r2", name: "Samarqand", manager: "Malika Sobirova", familiesCount: 98 },
  { id: "r3", name: "Buxoro", manager: "Aziz Karimov", familiesCount: 74 },
];

export const families: Family[] = [
  {
    id: "f1",
    headName: "Abdullayev Otabek",
    membersCount: 5,
    regionId: "r1",
    address: "Chilonzor-9",
    phone: "+998 90 111 22 33",
    status: "at-risk",
  },
  {
    id: "f2",
    headName: "Ismoilova Dilnoza",
    membersCount: 4,
    regionId: "r2",
    address: "Registon MFY",
    phone: "+998 93 444 55 66",
    status: "active",
  },
  {
    id: "f3",
    headName: "Tursunov Bekzod",
    membersCount: 6,
    regionId: "r3",
    address: "Kogon 12-uy",
    phone: "+998 97 888 12 12",
    status: "inactive",
  },
];

export const helpTypes: HelpType[] = [
  { id: "h1", name: "Oziq-ovqat yordami", description: "Oylik oziq-ovqat to'plami", budgetCode: "FS-01" },
  { id: "h2", name: "Tibbiy yordam", description: "Asosiy davolanish ko'magi", budgetCode: "MA-04" },
  { id: "h3", name: "Kommunal to'lov", description: "Elektr va gaz bo'yicha subsidiya", budgetCode: "UP-09" },
];

export const employees: Employee[] = [
  {
    id: "e1",
    fullName: "Nodira Xasanova",
    role: "Ijtimoiy inspektor",
    regionId: "r1",
    phone: "+998 90 222 11 00",
    status: "active",
  },
  {
    id: "e2",
    fullName: "Sardor Jo'rayev",
    role: "Hududiy muvofiqlashtiruvchi",
    regionId: "r2",
    phone: "+998 91 555 10 10",
    status: "on-leave",
  },
];

export const tasks: Task[] = [
  {
    id: "t1",
    title: "Ustuvor oilaga tashrif",
    assigneeId: "e1",
    familyId: "f1",
    dueDate: "2026-05-04",
    priority: "high",
    status: "in-progress",
  },
  {
    id: "t2",
    title: "Subsidiya hujjatlarini ko'rib chiqish",
    assigneeId: "e2",
    familyId: "f2",
    dueDate: "2026-05-06",
    priority: "medium",
    status: "todo",
  },
];

export const visits: Visit[] = [
  {
    id: "v1",
    familyId: "f1",
    employeeId: "e1",
    date: "2026-04-29",
    notes: "Shoshilinch dori-darmon yordami kerak",
    status: "submitted",
  },
  {
    id: "v2",
    familyId: "f2",
    employeeId: "e2",
    date: "2026-04-30",
    notes: "Barcha hujjatlar to'plandi",
    status: "pending-review",
  },
];

export const notifications: Notification[] = [
  {
    id: "n1",
    title: "Vazifa muddati yaqinlashmoqda",
    message: "48 soat ichida 2 ta vazifa muddati tugaydi",
    createdAt: "2026-05-01 09:20",
    read: false,
    type: "warning",
  },
  {
    id: "n2",
    title: "Tashrif tasdiqlandi",
    message: "Abdullayev Otabek bo'yicha tashrif hisobot tasdiqlandi",
    createdAt: "2026-05-01 08:10",
    read: true,
    type: "success",
  },
];

export const loginPageContent: LoginPageContent = {
  title: "Masofadan nazorat tizimi",
  subtitle: "Davlat nazorati va monitoring portali",
  form: {
    heading: "Tizimga kirish",
    description: "Hisobingiz ma'lumotlarini kiriting",
    usernameLabel: "LOGININGIZ (USERNAME)",
    usernamePlaceholder: "Foydalanuvchi nomi",
    passwordLabel: "PAROL",
    passwordPlaceholder: "••••••••",
    forgotPasswordLabel: "PAROLNI UNUTDINGIZMI?",
    submitLabel: "Tizimga kirish",
    separatorLabel: "YOKI",
    telegramLabel: "Telegram orqali kirish",
  },
  supportText: "Tizimda muammo bormi?",
  supportLinkLabel: "Texnik yordam markazi",
  legalText: "Raqamli boshqaruv 2024",
  emblemUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA09WPK2w9npuP4Nlct13PTqJ0Z74l9ZLrHdAvp3cZ14ppCAkZ51FdcFIQ73exhABMZJd_27NnU1NGRpt-mai0IO8bTfusTa2mqzhHCs30HkoTvTZps_9EMvAKMq7hF2sYFgs5JzdsjGvkHZXQDGZjG7qeTMWLkU-B8FqCMdFg8FqBIO-5WMzmnXriNyfBNRU7xrL_8lj5-iqRInCPtYPAwPIZlqyVoad49UIykZhWKSCAaXG6469QDwYjaPcFzg2dujtGqlw8tGWA",
  languages: [
    { code: "uz", label: "UZ", isActive: true },
    { code: "ru", label: "RU", isActive: false },
  ],
};

export const dashboardContent = {
  header: {
    title: "Tizim holati",
    description: "Bugungi monitoring hisoboti va asosiy ko'rsatkichlar",
  },
  stats: [
    { title: "Jami oilalar", value: "12,450", hint: "+2.4%", tone: "ijobiy", icon: "OI" },
    { title: "Yordam oluvchilar", value: "8,920", hint: "71% qamrov", tone: "oddiy", icon: "YO" },
    { title: "Faol vazifalar", value: "456", hint: "12 kechikkan", tone: "salbiy", icon: "VZ" },
    { title: "Bajarilish ko'rsatkichi", value: "85%", hint: "", tone: "oddiy", icon: "BK", progress: "w-[85%]" },
  ] as const,
  weeklyDistribution: [
    { day: "Dushanba", value: 420, barClass: "h-[60%]", toneClass: "bg-blue-100" },
    { day: "Seshanba", value: 315, barClass: "h-[45%]", toneClass: "bg-blue-200" },
    { day: "Chorshanba", value: 592, barClass: "h-[85%]", toneClass: "bg-primary" },
    { day: "Payshanba", value: 388, barClass: "h-[55%]", toneClass: "bg-blue-200" },
    { day: "Juma", value: 280, barClass: "h-[40%]", toneClass: "bg-blue-100" },
    { day: "Shanba", value: 175, barClass: "h-[25%]", toneClass: "bg-slate-200" },
    { day: "Yakshanba", value: 95, barClass: "h-[15%]", toneClass: "bg-slate-100" },
  ] as const,
  helpTypes: {
    total: "8.9k",
    slices: [
      { name: "Oziq-ovqat", percent: "65%", colorClass: "bg-primary" },
      { name: "Tibbiyot", percent: "25%", colorClass: "bg-blue-300" },
      { name: "Moliyaviy", percent: "10%", colorClass: "bg-indigo-200" },
    ],
  },
  delayedTasks: {
    count: 12,
    tasks: [
      { code: "#TASK-8821", title: "Yashnobod t., 4-mahalla tekshiruvi", delay: "2 kun kechikkan" },
      { code: "#TASK-8790", title: "Ijtimoiy yordam tarqatish (Chilonzor)", delay: "5 soat kechikkan" },
    ],
  },
  recentActions: [
    { employee: "A. Bekmurodov", initials: "AB", action: "Hujjat tasdiqlandi", object: "ID: 99203", time: "10:45", status: "Muvaffaqiyat" },
    { employee: "N. Musayev", initials: "NM", action: "Vazifa biriktirildi", object: "Yong'in xavfsizligi", time: "09:12", status: "Jarayonda" },
    { employee: "S. Olimova", initials: "SO", action: "Hisobot yuklandi", object: "Kvartal yakuni", time: "Kecha", status: "Muvaffaqiyat" },
  ] as const,
  regionalCoverage: {
    mapImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCq-wH5go48g87pLQqp6RAKR_6rPD-rbMg0xpXMVjDP6EQYIn0yyoJRZp1bViqY_LMQCfzFEx-_Deo0eIOXwpkh6UL2EHuPUMm3FBiONIk2AyAMkBDyDgOyFBlp6fXACICebHvxaRRE4b73WU6p8_2OrkxTGzbGRG_g1EVw35GnuuZYr8YZ3BM-3wLpenYIjVduqsuqSUJb6GUcD1zP1WLSxjELGN1PvkUG2ihsLIWclsVltwRVQ7MOpf-LP8Jb_7yd1q5sUBc0AJo",
    regions: [
      { name: "Yunusobod tumani", value: "2,450 oila", progressClass: "w-[80%]" },
      { name: "Mirzo Ulug'bek tumani", value: "1,920 oila", progressClass: "w-[65%]" },
    ],
  },
};

export const familyDetailsContent: Record<
  string,
  {
    profile: {
      idLabel: string;
      title: string;
      subtitle: string;
      badges: string[];
      head: string;
      members: string;
      socialStatus: string;
    };
    assignedHelp: { type: string; date: string; amount: string; status: string; statusTone: string }[];
    timeline: { title: string; time: string; text: string; done?: boolean }[];
    side: {
      locationText: string;
      mapImage: string;
      employeeName: string;
      employeeRole: string;
      employeePhone: string;
      employeeRegion: string;
      monitoringUpdated: string;
      monitoringNext: string;
    };
  }
> = {
  f1: {
    profile: {
      idLabel: "ID: #FL-90231",
      title: "Abdullayevlar Oilasi",
      subtitle: "Toshkent sh., Chilonzor tumani",
      badges: ["Faol Monitoring", "Ijtimoiy Himoya"],
      head: "Abdullayev Anvar",
      members: "5 kishi",
      socialStatus: "Temir daftar",
    },
    assignedHelp: [
      {
        type: "Oziq-ovqat to'plami",
        date: "12.10.2023",
        amount: "1.2 mln UZS",
        status: "ETKAZILDI",
        statusTone: "bg-green-50 text-green-700",
      },
      {
        type: "Tibbiy ko'rik",
        date: "28.09.2023",
        amount: "Bepul (xizmat)",
        status: "YAKUNLANDI",
        statusTone: "bg-green-50 text-green-700",
      },
      {
        type: "Uy-joy ta'miri",
        date: "Kutilmoqda",
        amount: "8.5 mln UZS",
        status: "JARAYONDA",
        statusTone: "bg-orange-50 text-orange-700",
      },
    ],
    timeline: [
      {
        title: "Rejali monitoring tashrifi",
        time: "Bugun, 09:45",
        text: "Oila bilan umumiy suhbat o'tkazildi. Ijtimoiy ahvolda ijobiy o'zgarishlar kuzatildi.",
        done: true,
      },
      {
        title: "Yordam berish masalasi",
        time: "15-oktabr, 2023",
        text: "Qishki kiyimlar va oziq-ovqat zaxirasi yetkazib berildi.",
      },
    ],
    side: {
      locationText: "Chilonzor tumani, 9-mavze, 45-uy, 12-xonadon",
      mapImage:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC4xyrCRbAZ6f5UEMQxy3FQZZJSkYt4heihglowHG8nG-jQxyzZ2dcn8403Y7BE5TUZRhqgwPdnrUmvLYRxXl20LjBqjcekqGOYWO5nxE3COJHqJk2UlPcjdSSqEC_kpqm1_6_PekvepDWuhNqFLNtXyzFDLWw7biEY7_ZHCyyGVCp8skdF6TzNCxD6vp_Qv3EUrTohgiASkb2ZFjPmwcw909pDTb1RvLjx4ZW4WAuyqQV3vKDEyRiesX6VomJCm2cgy4guOTGnV78",
      employeeName: "Qosimov Jamshid",
      employeeRole: "Katta inspektor, mahalla raisi",
      employeePhone: "+998 90 123 45 67",
      employeeRegion: "Chilonzor 9-mavze",
      monitoringUpdated: "Kecha, 18:20",
      monitoringNext: "25-oktabr, 2023",
    },
  },
};

export const familiesManagementRows = [
  {
    id: "#FAM-88219",
    headName: "Abdurakhmonov Karimbek",
    members: "4 nafar oila a'zosi",
    initials: "AK",
    initialsTone: "bg-blue-100 text-blue-700",
    region: "Toshkent, Shayxontohur",
    status: "Yordam biriktirilgan",
    statusTone: "bg-green-100 text-green-700",
    lastVisit: "24-oktabr, 2023",
    href: "/families/f1",
  },
  {
    id: "#FAM-77342",
    headName: "Nazarova Madina",
    members: "2 nafar oila a'zosi",
    initials: "NM",
    initialsTone: "bg-slate-100 text-slate-700",
    region: "Samarqand, Registon tumani",
    status: "Kutilmoqda",
    statusTone: "bg-orange-100 text-orange-700",
    lastVisit: "28-oktabr, 2023",
    href: "/families/f2",
  },
  {
    id: "#FAM-11204",
    headName: "Sultonov Kudrat",
    members: "6 nafar oila a'zosi",
    initials: "SK",
    initialsTone: "bg-blue-100 text-blue-700",
    region: "Farg'ona, Qo'qon shahri",
    status: "Yordam biriktirilgan",
    statusTone: "bg-green-100 text-green-700",
    lastVisit: "15-oktabr, 2023",
    href: "/families/f3",
  },
  {
    id: "#FAM-55291",
    headName: "Rustamov Mansur",
    members: "3 nafar oila a'zosi",
    initials: "RM",
    initialsTone: "bg-slate-100 text-slate-700",
    region: "Buxoro, G'ijduvon",
    status: "Kutilmoqda",
    statusTone: "bg-orange-100 text-orange-700",
    lastVisit: "02-noyabr, 2023",
    href: "/families/f1",
  },
  {
    id: "#FAM-99402",
    headName: "Ismailova Gulnoza",
    members: "5 nafar oila a'zosi",
    initials: "IG",
    initialsTone: "bg-blue-100 text-blue-700",
    region: "Toshkent, Chilonzor",
    status: "Yordam biriktirilgan",
    statusTone: "bg-green-100 text-green-700",
    lastVisit: "30-oktabr, 2023",
    href: "/families/f2",
  },
] as const;
