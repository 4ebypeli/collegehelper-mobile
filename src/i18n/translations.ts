export const translations = {
  ru: {
    "dashboard.greeting": "ТВОЙ УЧЕБНЫЙ ПРОСТРАНСТВО",
    "dashboard.college": "Твой колледж",
    "dashboard.todayProgress": "Прогресс за сегодня",
    "dashboard.progressHint": "Хорошее начало. Продолжай в своём темпе.",
    "dashboard.nextLesson": "Ближайшая пара",
    "dashboard.todaySchedule": "Расписание на сегодня",
    "dashboard.tasks": "Задания",
    "common.seeAll": "Все",
    "profile.title": "Профиль",
    "profile.language": "Язык приложения",
    "profile.settings": "Настройки",
    "profile.notifications": "Уведомления",
    "profile.offline": "Офлайн-режим",
    "profile.privacy": "Конфиденциальность",
    "profile.help": "Помощь"
  },
  kk: {
    "dashboard.greeting": "СЕНІҢ ОҚУ КЕҢІСТІГІҢ",
    "dashboard.college": "Сенің колледжің",
    "dashboard.todayProgress": "Бүгінгі прогресс",
    "dashboard.progressHint": "Жақсы бастама. Өз қарқыныңмен жалғастыр.",
    "dashboard.nextLesson": "Келесі сабақ",
    "dashboard.todaySchedule": "Бүгінгі сабақ кестесі",
    "dashboard.tasks": "Тапсырмалар",
    "common.seeAll": "Барлығы",
    "profile.title": "Профиль",
    "profile.language": "Қолданба тілі",
    "profile.settings": "Баптаулар",
    "profile.notifications": "Хабарландырулар",
    "profile.offline": "Офлайн режим",
    "profile.privacy": "Құпиялылық",
    "profile.help": "Көмек"
  },
  en: {
    "dashboard.greeting": "YOUR STUDY SPACE",
    "dashboard.college": "Your college",
    "dashboard.todayProgress": "Today's progress",
    "dashboard.progressHint": "A good start. Keep going at your own pace.",
    "dashboard.nextLesson": "Next class",
    "dashboard.todaySchedule": "Today's schedule",
    "dashboard.tasks": "Assignments",
    "common.seeAll": "See all",
    "profile.title": "Profile",
    "profile.language": "App language",
    "profile.settings": "Settings",
    "profile.notifications": "Notifications",
    "profile.offline": "Offline mode",
    "profile.privacy": "Privacy",
    "profile.help": "Help"
  }
} as const;

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.ru;
