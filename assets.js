/* Sakornburi — single source of truth for every image and booking link.
   If Wix hotlinking ever breaks, or Oliver supplies the Media Manager
   originals, swap the URLs here (and the og:image / favicon in each
   page head) and the whole site follows. All Wix URLs below are the
   verbatim URLs from the live site, 13/12/2026, except the *Lg
   variants and menu boards, which ask Wix for a larger render of the
   same file (same syntax and aspect, bigger fill size). */

const LINE_URL = "https://line.me/ti/p/~obetts65";
const MAPS_URL = "https://maps.app.goo.gl/upvmFQm5QV7RKsqL7";

const IMAGES = {
  hero: "https://static.wixstatic.com/media/71b7f4_52d98d42c69e448f89c1eb6d6f7b4530~mv2.png/v1/crop/x_0,y_49,w_1438,h_756/fill/w_980,h_515,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/1cf190c4-6b47-4b52-89e8-281a15ad2783.png",
  pools: "https://static.wixstatic.com/media/71b7f4_48bb3a7ec82b4a1a8b3afeac204a3427~mv2.jpg/v1/fill/w_980,h_1307,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/IMG_7843_JPG.jpg",
  cafeCard: "https://static.wixstatic.com/media/71b7f4_013251a78b80426a84e3672e85a35f19~mv2.jpg/v1/fill/w_980,h_735,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/670645483_122239972652260722_5277033285121518052_n.jpg",
  gardens: "https://static.wixstatic.com/media/71b7f4_ba00d330de914711a9348727d965f839~mv2.png/v1/fill/w_980,h_1307,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/IMG_5049_HEIC.png",
  cafe: "https://static.wixstatic.com/media/71b7f4_96fa6c397b2847279eb97cc38642545e~mv2.png/v1/fill/w_980,h_735,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/IMG_5568_edited.png",
  suite: "https://static.wixstatic.com/media/71b7f4_17adedcefb9945b390d634bf71ea0bb2~mv2.jpg/v1/fill/w_980,h_735,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/IMG_5327_JPG.jpg",
  dormA: "https://static.wixstatic.com/media/71b7f4_f1d839d55ccb44a9a15aa7645f630690~mv2.jpg/v1/fill/w_980,h_735,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/559851327_122216042228260722_6200020863749658634_n.jpg",
  mansion: "https://static.wixstatic.com/media/71b7f4_c85afb32cc044040a693d9c52d0e0650~mv2.jpg/v1/fill/w_980,h_735,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/471194238_122167003658260722_8463410697979919459_n.jpg",
  dormB: "https://static.wixstatic.com/media/71b7f4_3258cb586ca04365b00780d0980c908f~mv2.jpg/v1/crop/x_0,y_581,w_1536,h_1155/fill/w_980,h_737,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/559015421_122216042258260722_8907067826193200286_n.jpg",
  overview: "https://static.wixstatic.com/media/71b7f4_07bad81d2027488f88fd6f7db9deef14~mv2.jpg/v1/fill/w_980,h_735,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/Sakornburi%20Resort%20Calm%20Overview.jpg",
  room02: "https://static.wixstatic.com/media/71b7f4_9c755eb544914f64a6014fdd27a2a404~mv2.png/v1/fill/w_980,h_1307,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/IMG_5159_HEIC.png",
  room03: "https://static.wixstatic.com/media/71b7f4_01dc997b78564bddb7724f5e3cb875ba~mv2.png/v1/fill/w_980,h_1307,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/IMG_5255_HEIC.png",
  room04: "https://static.wixstatic.com/media/71b7f4_a5e0083ed4114becb98e6ffd99f6012d~mv2.jpg/v1/fill/w_980,h_735,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/IMG_5327_JPG.jpg",
  room05: "https://static.wixstatic.com/media/71b7f4_1b0e7272b861473a8aeef0e9a4ff9e09~mv2.jpg/v1/fill/w_980,h_1306,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/IMG_5325_JPG.jpg",
  contact: "https://static.wixstatic.com/media/71b7f4_3c01eb7879294ce0b4c351707e71d18a~mv2.jpg/v1/fill/w_980,h_1306,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/IMG_5321_JPG.jpg",
  menu1: "https://static.wixstatic.com/media/71b7f4_1fd6925bb59247079b4621b524c23652~mv2.png/v1/fill/w_1400,h_1867,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/71b7f4_1fd6925bb59247079b4621b524c23652~mv2.png",
  menu2: "https://static.wixstatic.com/media/71b7f4_0f63fa53bd4c402182cee9918ecaf93a~mv2.png/v1/fill/w_1400,h_1867,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/4.png",
  menu3: "https://static.wixstatic.com/media/71b7f4_ec217819011a47118afff78ead8dd619~mv2.png/v1/fill/w_1400,h_1867,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/1.png",
  menu4: "https://static.wixstatic.com/media/71b7f4_bf598fd2be0841e4baa0247f6cd800d9~mv2.png/v1/fill/w_1400,h_1867,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/3.png",
  /* Larger renders of the same photographs: identical Wix transform
     syntax, only the fill size changed (aspect kept). */
  sunsetLg: "https://static.wixstatic.com/media/71b7f4_3c01eb7879294ce0b4c351707e71d18a~mv2.jpg/v1/fill/w_1920,h_2559,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/IMG_5321_JPG.jpg",
  mansionLg: "https://static.wixstatic.com/media/71b7f4_c85afb32cc044040a693d9c52d0e0650~mv2.jpg/v1/fill/w_1600,h_1200,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/471194238_122167003658260722_8463410697979919459_n.jpg",
  overviewLg: "https://static.wixstatic.com/media/71b7f4_07bad81d2027488f88fd6f7db9deef14~mv2.jpg/v1/fill/w_1600,h_1200,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/Sakornburi%20Resort%20Calm%20Overview.jpg",
  cafeInteriorLg: "https://static.wixstatic.com/media/71b7f4_013251a78b80426a84e3672e85a35f19~mv2.jpg/v1/fill/w_1600,h_1200,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/670645483_122239972652260722_5277033285121518052_n.jpg"
};

/* Gallery: every real photograph with a known URL today.
   The 47 Wix gallery originals drop straight into this array
   ({src, alt} entries) when Oliver exports them from Wix Media Manager. */
const GALLERY = [
  { key: "sunsetLg", alt: "Dokkrai Reservoir from the villa at Sakornburi", size: "wide" },
  { key: "suite",    alt: "Private suite in the house at Sakornburi", size: "tall" },
  { key: "mansionLg",alt: "The private pool mansion at Sakornburi", size: "wide" },
  { key: "gardens",  alt: "Landscaped gardens at Sakornburi", size: "tall" },
  { key: "cafeCard", alt: "Coffee and Thai tea at the Sakornburi cafe", size: "half" },
  { key: "overview", alt: "Sakornburi resort overview, Dokkrai Reservoir", size: "half" },
  { key: "room02",   alt: "Room in the lakeview villa, ground floor", size: "tall" },
  { key: "room03",   alt: "Room in the lakeview villa, second floor", size: "tall" },
  { key: "cafe",     alt: "The gardens at Sakornburi", size: "tall" },
  { key: "hero",     alt: "The pools at Sakornburi", size: "half" },
  { key: "room05",   alt: "Villa bedroom for up to three guests", size: "half" },
  { key: "pools",    alt: "Sakornburi, Rayong", size: "std" },
  { key: "dormA",    alt: "Shared dormitory at Sakornburi", size: "std" },
  { key: "dormB",    alt: "Shared dormitory at Sakornburi", size: "std" }
];

/* Accommodation. Airbnb URLs verified 13/12/2026 by clicking each Wix
   button and reading the landing listing.
   Dormitories are LINE-only. No prices exist on the source site. */
const STAYS = [
  {
    id: "01", name: "Private Lakeview Villa", img: "mansion",
    alt: "The private lakeview villa and pool at Sakornburi",
    facts: ["4 bedrooms", "19 acres of gardens", "Private pool", "Elevator"],
    text: "Luxury 4BR lakeview villa set within 19 acres of private tropical gardens at Dreamland Rayong. Enjoy uninterrupted views of Dokkrai Reservoir from two expansive terraces, a private pool, outdoor bathtub, and indoor & outdoor kitchens. Features include elevator, elegant dining spaces, multiple lounges, and private parking. Access to an on-site café and additional pools. Just 25 minutes from Rayong city — ideal for refined group escapes.",
    airbnb: "https://www.airbnb.com/rooms/1664265243351324211"
  },
  {
    id: "02", name: "Room in Lakeview Villa", img: "room02",
    alt: "Ground floor king bedroom in the lakeview villa",
    facts: ["Ground floor", "King bed", "En-suite", "Direct pool access"],
    text: "Private ground floor bedroom with king-size bed and en-suite bathroom, offering direct access to the pool area. Enjoy full use of the villa’s shared spaces, including indoor and outdoor kitchens, dining areas, terraces, and tropical gardens. Set within the peaceful Dreamland Rayong estate, with on-site staff available. Ideal for couples seeking comfort, privacy, and a relaxed villa experience.",
    airbnb: "https://www.airbnb.com/rooms/1664293736736085000"
  },
  {
    id: "03", name: "Room in Lakeview Villa", img: "room03",
    alt: "Second floor king bedroom in the lakeview villa",
    facts: ["Second floor", "King bed", "En-suite", "Shared terraces & pool"],
    text: "Private second-floor bedroom with a king-size bed and en-suite bathroom, offering a quiet and elevated stay within the villa. Enjoy access to all shared spaces, including indoor and outdoor kitchens, dining areas, terraces, pool, and tropical gardens. Located within the peaceful Dreamland Rayong estate, with on-site staff available. Ideal for couples seeking comfort, privacy, and a relaxed villa experience.",
    airbnb: "https://www.airbnb.com/rooms/1664298157886167808"
  },
  {
    id: "04", name: "Room in Lakeview Villa", img: "room04",
    alt: "Third floor king bedroom with lake views",
    facts: ["Third floor", "King bed", "En-suite", "Lake views"],
    text: "Private third-floor bedroom with a king-size bed and en-suite bathroom, featuring beautiful lake views directly from the bedroom window. Enjoy access to all shared spaces, including indoor and outdoor kitchens, dining areas, terraces, pool, and tropical gardens. Located within the peaceful Dreamland Rayong estate, with on-site staff available. Ideal for couples seeking comfort, privacy, and a scenic villa experience.",
    airbnb: "https://www.airbnb.com/rooms/1664301462109218717"
  },
  {
    id: "05", name: "Room in Lakeview Villa", img: "room05",
    alt: "Villa bedroom with king and single beds",
    facts: ["King + single", "Up to 3 guests", "En-suite"],
    text: "Private bedroom with one king-size bed and one single bed, comfortably accommodating up to 3 guests. Includes a private en-suite bathroom and access to all shared villa spaces, including indoor and outdoor kitchens, dining areas, terraces, pool, and tropical gardens. Located within the peaceful Dreamland Rayong estate, with on-site staff available. Ideal for small groups or families seeking a relaxed villa experience.",
    airbnb: "https://www.airbnb.com/rooms/1664304652461185129"
  },
  {
    id: "06", name: "Bed in Dormitory A", img: "dormA",
    alt: "Shared dormitory A at Sakornburi",
    facts: ["Shared dormitory", "Shared bathrooms", "Café & pools"],
    text: "Comfortable bed in a shared dormitory set within the peaceful Dreamland Rayong estate. Surrounded by tropical gardens, the space offers a relaxed and social atmosphere ideal for solo travellers. Guests have access to shared bathroom facilities, open seating areas, and an on-site café, along with multiple pools across the property. A quiet escape just 25 minutes from Rayong city, perfect for a laid-back stay close to nature.",
    airbnb: null
  },
  {
    id: "07", name: "Bed in Dormitory B", img: "dormB",
    alt: "Shared dormitory B at Sakornburi",
    facts: ["Shared dormitory", "Shared bathrooms", "Café & pools"],
    text: "Comfortable bed in a shared dormitory set within the peaceful Dreamland Rayong estate. Surrounded by tropical gardens, the space offers a relaxed and social atmosphere ideal for solo travellers. Guests have access to shared bathroom facilities, open seating areas, and an on-site café, along with multiple pools across the property. A quiet escape just 25 minutes from Rayong city, perfect for a laid-back stay close to nature.",
    airbnb: null
  }
];
