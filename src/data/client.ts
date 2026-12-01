// Facts from veon/client.json only (S-F001…S-F014, company.contacts, socials). Nothing invented.
export interface Phone { label: string; href: string; note?: string; }

export const phones = {
  main: { label: "(067) 770 20 40", href: "tel:+380677702040" },
  mobile: { label: "(063) 549 01 08", href: "tel:+380635490108" },
  city: { label: "(032) 290 31 32", href: "tel:+380322903132", note: "міський" },
} satisfies Record<string, Phone>;

export const email = { label: "info@drive-life.com.ua", href: "mailto:info@drive-life.com.ua" };
export const facebook = { label: "Drive Life у Facebook", href: "https://www.facebook.com/schoolDriveLife/" };
export const address = {
  label: "м. Львів, вул. Стрийська, 199",
  note: "навчальний майданчик",
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Львів, вул. Стрийська, 199")}`,
};
export const schedule = "Гнучкий графік — домовляємося телефоном";
export const slogan = "Навчайся легко та швидко";
export const futureNote = "Розділ у розробці";
export const formNote = "Онлайн-заявка з’явиться в повній версії сайту";

export const nav = [
  { href: "#zaniattia", label: "Заняття" },
  { href: "#ispyt", label: "Іспит" },
  { href: "#yak-prokhodyt", label: "Як проходить" },
  { href: "#instruktory", label: "Інструктори" },
  { href: "#sertyfikat", label: "Сертифікат" },
  { href: "#kontakty", label: "Контакти" },
];

export interface Lesson {
  question: string;
  text: string;
  tags: Array<{ label: string; rec?: string }>;
  more: { anchor?: string; label: string };
}

export const lessons: Lesson[] = [
  {
    question: "Вперше сідаю за кермо",
    text: "Починаємо на навчальному майданчику, далі — місто й траса. Авто з механічною або автоматичною коробкою на ваш вибір.",
    tags: [{ label: "Категорія B" }, { label: "МКПП або АКПП" }, { label: "500 грн за годину", rec: "R-UX-03,G-R002" }],
    more: { label: "Детальніше" },
  },
  {
    question: "Скоро практичний іспит у СЦ МВС",
    text: "Авто на іспит з відеореєстратором, прокат типових екзаменаційних маршрутів, допомога з ПДР.",
    tags: [{ label: "Категорії A і B" }, { label: "МКПП або АКПП" }, { label: "Вартість уточнюйте телефоном" }],
    more: { anchor: "#ispyt", label: "Про іспит" },
  },
  {
    question: "Права є, а їздити страшно",
    text: "Відновлення навичок і підвищення водійської майстерності: місто, траса, паркування, ваші щоденні маршрути.",
    tags: [{ label: "МКПП або АКПП" }, { label: "500 грн за годину", rec: "R-UX-03" }],
    more: { label: "Детальніше" },
  },
  {
    question: "Хочу вчитися на своєму авто",
    text: "Заняття на вашому автомобілі — інструктор може заїхати за вами.",
    tags: [{ label: "Ваше авто" }, { label: "Вартість уточнюйте телефоном" }],
    more: { label: "Детальніше" },
  },
  {
    question: "Хочу на мотоцикл",
    text: "Практичні заняття на мотоциклі Yamaha YBR-125 і підготовка до іспиту в СЦ МВС.",
    tags: [{ label: "Категорія A" }, { label: "Взимку не проводиться" }, { label: "Вартість уточнюйте телефоном" }],
    more: { label: "Детальніше" },
  },
  {
    question: "Хочу подарувати заняття",
    text: "Подарунковий сертифікат: 5 занять по 2 години, діє 6 місяців.",
    tags: [{ label: "5000 грн" }, { label: "Замовлення телефоном" }],
    more: { anchor: "#sertyfikat", label: "Про сертифікат" },
  },
];

// One line of the instructor lane per block (concept 8.2, facts only).
export const stripLines: Record<string, string> = {
  hero: "Інструктор на зв’язку",
  zaniattia: "Практика на авто і відновлення навичок — 500 грн за годину",
  ispyt: "Домовтеся про авто на іспит",
  "yak-prokhodyt": "Заняття в різних районах Львова",
  instruktory: "Олександр і Михайло — стажування в REGA",
  sertyfikat: "Сертифікат замовляють телефоном",
};
