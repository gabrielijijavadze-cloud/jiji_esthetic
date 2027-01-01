// სალონის ფოტოების სია — ფაილები უნდა ჩაიყაროს public/images/ საქაღალდეში WebP ფორმატში.
// სანამ src ცარიელია (""), გვერდზე ჩანს იმავე ზომის მშვიდი TODO პლეისჰოლდერი, რომ განლაგება არ გადახტეს.

export const publicImage = (filename) =>
  `${import.meta.env.BASE_URL}images/${filename}`;

export const HERO_PHOTO = {
  src: publicImage("hero-main.jpg"),
  srcSet: "",
  sizes: "(max-width: 860px) calc(100vw - 48px), 560px",
  width: 720,
  height: 1065,
  alt: "სპეციალისტი სალონის აპარატთან",
  placeholderTitle: "სალონის ან სამუშაო პროცესის მთავარი ფოტო",
  placeholderMeta: "",
};

export const ABOUT_PHOTO = {
  src: publicImage("about-room.jpg"),
  srcSet: "",
  sizes: "(max-width: 860px) calc(100vw - 48px), 480px",
  width: 1152,
  height: 768,
  alt: "ჯიჯი ესთეტიკის კაბინეტი",
  placeholderTitle: "სალონის სივრცის ფოტო",
  placeholderMeta: "სალონის ფოტო დაემატება.",
};

// გალერეაში ნაჩვენები ფოტოები
// შენიშვნა: თუ ფოტოზე კლიენტის სახე ჩანს, აუცილებელია კლიენტის წერილობითი თანხმობა.
export const GALLERY_PHOTOS = [
  {
    id: "procedure-1",
    span: "normal",
    src: publicImage("procedure-1.jpg"),
    srcSet: "",
    sizes: "(max-width: 860px) calc(100vw - 48px), 360px",
    width: 720,
    height: 1600,
    alt: "სახის არე — გვერდითი ხედი",
    caption: "სახის არე — პირველი ფოტო",
  },
  {
    id: "procedure-2",
    span: "normal",
    src: publicImage("procedure-2.jpg"),
    srcSet: "",
    sizes: "(max-width: 860px) calc(100vw - 48px), 360px",
    width: 720,
    height: 1600,
    alt: "სახის არე — ახლო ხედი",
    caption: "სახის არე — მეორე ფოტო",
  },
];
