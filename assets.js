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
   ({src, size} entries) when Oliver exports them from Wix Media
   Manager. Captions in all three languages live in translations.js. */
const GALLERY = [
  { key: "sunsetLg", size: "wide" },
  { key: "suite", size: "tall" },
  { key: "mansionLg", size: "wide" },
  { key: "gardens", size: "tall" },
  { key: "cafeCard", size: "half" },
  { key: "overview", size: "half" },
  { key: "room02", size: "tall" },
  { key: "room03", size: "tall" },
  { key: "cafe", size: "tall" },
  { key: "hero", size: "half" },
  { key: "room05", size: "half" },
  { key: "pools", size: "std" },
  { key: "dormA", size: "std" },
  { key: "dormB", size: "std" }
];

/* Accommodation structure and booking links only; names, facts and
   descriptions in Thai, English and Chinese live in translations.js.
   Airbnb URLs verified 13/12/2026 by clicking each Wix button and
   reading the landing listing. Dormitories are LINE-only.
   No prices exist on the source site. */
const STAYS = [
  { id: "01", img: "mansion", airbnb: "https://www.airbnb.com/rooms/1664265243351324211" },
  { id: "02", img: "room02", airbnb: "https://www.airbnb.com/rooms/1664293736736085000" },
  { id: "03", img: "room03", airbnb: "https://www.airbnb.com/rooms/1664298157886167808" },
  { id: "04", img: "room04", airbnb: "https://www.airbnb.com/rooms/1664301462109218717" },
  { id: "05", img: "room05", airbnb: "https://www.airbnb.com/rooms/1664304652461185129" },
  { id: "06", img: "dormA", airbnb: null },
  { id: "07", img: "dormB", airbnb: null }
];
