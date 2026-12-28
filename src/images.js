// სალონის ფოტოების სია — ფაილები უნდა ჩაიყაროს public/images/ საქაღალდეში WebP ფორმატში.
// სანამ src ცარიელია (""), გვერდზე ჩანს იმავე ზომის მშვიდი TODO პლეისჰოლდერი, რომ განლაგება არ გადახტეს.

export const HERO_PHOTO = {
  src: "/images/hero-main.jpg",
  srcSet: "",
  sizes: "(max-width: 860px) calc(100vw - 48px), 560px",
  width: 720,
  height: 1065,
  alt: "სპეციალისტი სალონის აპარატთან",
  placeholderTitle: "სალონის ან სამუშაო პროცესის მთავარი ფოტო",
  placeholderMeta: "",
};

export const ABOUT_PHOTO = {
  src: "/images/about-room.jpg",
  srcSet: "",
  sizes: "(max-width: 860px) calc(100vw - 48px), 480px",
  width: 1152,
  height: 768,
  alt: "ჯიჯი ესთეტიკის დასუფთავებული სამკურნალო კაბინეტი აპარატებით",
  placeholderTitle: "TODO: სალონის შესახებ — სივრცის ან სპეციალისტის ფოტო",
  placeholderMeta: "960×720 WebP · public/images/about-800.webp",
};

// გალერეის 7 სლოტი რედაქტორული განლაგებისთვის (1 დიდი + 6 სხვადასხვა ზომის ფოტო)
// შენიშვნა: თუ ფოტოზე კლიენტის სახე ჩანს, აუცილებელია კლიენტის წერილობითი თანხმობა.
export const GALLERY_PHOTOS = [
  {
    id: "procedure-1",
    span: "normal",
    src: "/images/procedure-1.jpg",
    srcSet: "",
    sizes: "(max-width: 860px) calc(100vw - 48px), 360px",
    width: 720,
    height: 1600,
    alt: "ლაზერული ეპილაციის პროცედურის შედეგი",
    caption: "სხეულის მოვლა",
  },
  {
    id: "procedure-2",
    span: "normal",
    src: "/images/procedure-2.jpg",
    srcSet: "",
    sizes: "(max-width: 860px) calc(100vw - 48px), 360px",
    width: 720,
    height: 1600,
    alt: "სახის ეპილაციის პროცედურის შედეგი",
    caption: "სახის მოვლა",
  },
  {
    id: "procedure-result-1",
    span: "normal",
    src: "/images/procedure-result-1.jpg",
    srcSet: "",
    sizes: "(max-width: 860px) calc(100vw - 48px), 360px",
    width: 256,
    height: 768,
    alt: "ლაზერული ეპილაციის შედეგი — მარცხენა მხარე",
    caption: "შედეგი — მარცხენა",
  },
  {
    id: "procedure-result-2",
    span: "normal",
    src: "/images/procedure-result-2.jpg",
    srcSet: "",
    sizes: "(max-width: 860px) calc(100vw - 48px), 360px",
    width: 256,
    height: 768,
    alt: "ლაზერული ეპილაციის შედეგი — ცენტრალური ხედიდან",
    caption: "შედეგი — წინა",
  },
  {
    id: "procedure-result-3",
    span: "normal",
    src: "/images/procedure-result-3.jpg",
    srcSet: "",
    sizes: "(max-width: 860px) calc(100vw - 48px), 360px",
    width: 256,
    height: 768,
    alt: "ლაზერული ეპილაციის შედეგი — მარჯვენა მხარე",
    caption: "შედეგი — მარჯვენა",
  },
];
