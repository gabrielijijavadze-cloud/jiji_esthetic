// ფასები ერთ სესიას ეხება; კომბინაციის ფასი მოქმედებს ზონების ერთად გაკეთებისას.
export const WORKING_HOURS = {
  start: "10:00",
  end: "19:00",
};

export const SERVICE_GROUPS = [
  {
    title: "მთლიანი სხეული",
    items: [
      { n: "მთლიანი სხეული, ყველა ზონა + სახე", p: 85 },
      { n: "მთლიანი სხეული, ყველა ზონა, სახის გარეშე", p: 80 },
      {
        n: "მთლიანი სხეული",
        p: 70,
        includes: "ხელი, იღლია, ფეხი, ბიკინი, მუცელი ან წელი, ულვაში",
      },
      { n: "მთლიანი სხეული + სახე", p: 80 },
    ],
  },
  {
    title: "კომბინაციები",
    items: [
      { n: "ფეხი + ბიკინი + იღლია", p: 50 },
      { n: "ხელი + იღლია", p: 25 },
      { n: "სახე + კისერი", p: 25 },
      { n: "სახე + ყელი", p: 25 },
    ],
  },
  {
    title: "ცალკე ზონები",
    items: [
      { n: "ბიკინი", p: 20 },
      { n: "ფეხი", p: 35 },
    ],
  },
];

export const SERVICES = SERVICE_GROUPS.flatMap((group) => group.items);

const firstSlotHour = Number(WORKING_HOURS.start.slice(0, 2));
const closingHour = Number(WORKING_HOURS.end.slice(0, 2));
export const SLOTS = Array.from(
  { length: closingHour - firstSlotHour },
  (_, index) => `${String(firstSlotHour + index).padStart(2, "0")}:00`
);

// დატოვებულია backend-ის busySlots prop-ისთვის; რეალური დაკავებული საათები ჯერ არ იკითხება.
export const DEMO_BUSY_SLOTS = [];


// სალონი მუშაობს კვირის ყველა დღეს.
export const CLOSED_WEEKDAY = -1;

export const BOOKING_STEPS = [
  {
    number: "1",
    title: "აირჩიე ზონა და დრო",
    description: "შეარჩიე პროცედურა, შემდეგ დღე და თავისუფალი საათი.",
  },
  {
    number: "2",
    title: "გამოგვიგზავნე მონაცემები",
    description: "მიუთითე სახელი და ტელეფონის ნომერი, რომ სალონმა ვიზიტი დაგიდასტუროს.",
  },
  {
    number: "3",
    title: "დაელოდე დადასტურებას",
    description: "სალონი მოგწერთ ან დარეკავს მითითებულ ნომერზე.",
  },
];

export const FAQ_ITEMS = [
  {
    id: "cancellation",
    question: "როგორ შევცვალო ან გავაუქმო ჩაწერა?",
    answer: "დაგვირეკე 555 05 05 29-ზე. მიუთითე სახელი, პროცედურა, თარიღი და საათი.",
  },
  {
    id: "confirmation",
    question: "როგორ დამიდასტურებენ ჩაწერას?",
    answer: "მოთხოვნის გაგზავნის შემდეგ სალონი მითითებულ ნომერზე დაგიბრუნებს ზარს ან შეტყობინებას.",
  },
  {
    id: "duration",
    question: "რამდენ ხანს გრძელდება ვიზიტი?",
    answer: "ვიზიტის ხანგრძლივობა შერჩეულ ზონასა და პროცედურაზეა დამოკიდებული. ზუსტ დროს ჩაწერის დადასტურებისას შეგითანხმებთ.",
  },
  {
    id: "preparation",
    question: "როგორ მოვემზადო ვიზიტისთვის?",
    answer: "ვიზიტამდე მომზადებასთან დაკავშირებული კითხვების შემთხვევაში დაგვიკავშირდი: 555 05 05 29.",
  },
  {
    id: "repeat",
    question: "რამდენი ვიზიტი არის საჭირო?",
    answer: "ვიზიტების საჭირო რაოდენობის შესახებ ზუსტი ინფორმაციისთვის დაგვიკავშირდი: 555 05 05 29.",
  },
];

export const CONTACT_INFO = {
  phone: "555050529",
  viber: "",
  whatsapp: "555050529",
  address: "თამარ მეფის გამზირი 83, 6211 ჩაქვი",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Jiji+aesthetic%2C+Tamar+Mepe+Avenue+83%2C+Chakvi%2C+Georgia",
  workingHours: `ყოველდღე: ${WORKING_HOURS.start}–${WORKING_HOURS.end}`,
};
