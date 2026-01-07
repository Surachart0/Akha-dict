import { WordEntry } from './types';

/**
 * THIS FILE ACTS AS YOUR SQL DATABASE.
 * To update the app's data, simply add or edit objects in this array.
 * This structure matches your requested SQL columns exactly.
 */
export const SQL_DATA: WordEntry[] = [
  {
    id: 1,
    akha: "Nymr",
    pronunciation: "num",
    thai: "บ้าน",
    english: "House",
    category: "General",
    tags: "building,living",
    ex_akha: "Nga nym doe-a",
    ex_thai: "ฉันกลับบ้าน",
    ex_english: "I go home."
  },
  {
    id: 2,
    akha: "Aqda",
    pronunciation: "ah-da",
    thai: "พ่อ",
    english: "Father",
    category: "Family",
    tags: "people,relative",
    ex_akha: "A da ka la",
    ex_thai: "พ่อมาแล้ว",
    ex_english: "Father has come."
  },
  {
    id: 3,
    akha: "Aqma",
    pronunciation: "ah-ma",
    thai: "แม่",
    english: "Mother",
    category: "Family",
    tags: "people,relative",
    ex_akha: "A ma oq",
    ex_thai: "แม่อยู่ไหม",
    ex_english: "Is mother home?"
  },
  {
    id: 4,
    akha: "Lawrbaq , Lawrgawv",
    pronunciation: "law-kah",
    thai: "แม่น้ำ",
    english: "River",
    category: "Nature",
    tags: "water,landscape",
    ex_akha: "Law kah i hui",
    ex_thai: "แม่น้ำใหญ่มาก",
    ex_english: "The river is very big."
  },
  {
    id: 5,
    akha: "Mirtsaq",
    pronunciation: "mi-tsa",
    thai: "แผ่นดิน",
    english: "Earth / Land",
    category: "Nature",
    tags: "ground,world",
    ex_akha: "Mi tsa gui",
    ex_thai: "แผ่นดินแยก",
    ex_english: "The earth cracks."
  },
  {
    id: 6,
    akha: "Zaq",
    pronunciation: "zah",
    thai: "ลูก / เด็ก",
    english: "Child",
    category: "Family",
    tags: "kid,young",
    ex_akha: "Zah gu",
    ex_thai: "เด็กเล่น",
    ex_english: "The child plays."
  },
  {
    id: 7,
    akha: "Dzaq-eu",
    pronunciation: "dzah",
    thai: "กิน",
    english: "Eat",
    category: "Verbs",
    tags: "action,food",
    ex_akha: "Haw dza",
    ex_thai: "กินข้าว",
    ex_english: "Eat rice."
  },
  {
    id: 8,
    akha: "Uqduq",
    pronunciation: "oo",
    thai: "หัว",
    english: "Head",
    category: "Body",
    tags: "body part",
    ex_akha: "Uu na",
    ex_thai: "ปวดหัว",
    ex_english: "Headache."
  },
  {
    id: 9,
    akha: "Yawcoer",
    pronunciation: "cho",
    thai: "หวาน",
    english: "Sweet",
    category: "Adjectives",
    tags: "taste",
    ex_akha: "A si heu choe ma",
    ex_thai: "ผลไม้นี้หวานมาก",
    ex_english: "This fruit is very sweet."
  },
  {
    id: 10,
    akha: "Yawkhaq",
    pronunciation: "kah",
    thai: "ขม",
    english: "Bitter",
    category: "Adjectives",
    tags: "taste",
    ex_akha: "Dza my dza kha",
    ex_thai: "อาหารขมมาก",
    ex_english: "The food is very bitter."
  },
  {
    id: 11,
    akha: "aqlaf",
    pronunciation: "la",
    thai: "มือ",
    english: "Hand",
    category: "Body",
    tags: "body part",
    ex_akha: "La dzaw",
    ex_thai: "ล้างมือ",
    ex_english: "Wash hands."
  },
  {
    id: 12,
    akha: "Nar-eu",
    pronunciation: "na",
    thai: "เจ็บ / ป่วย",
    english: "Sick / Pain",
    category: "Verbs",
    tags: "feeling,health",
    ex_akha: "Nga na-a",
    ex_thai: "ฉันไม่สบาย",
    ex_english: "I am sick."
  },
  {
    id: 13,
    akha: "Yavciv",
    pronunciation: "gha",
    thai: "ไก่",
    english: "Chicken",
    category: "Animals",
    tags: "bird,food",
    ex_akha: "Gha oe",
    ex_thai: "ไก่ขัน",
    ex_english: "The chicken crows."
  },
  {
    id: 14,
    akha: "Aqkuiq",
    pronunciation: "kui",
    thai: "หมา / สุนัข",
    english: "Dog",
    category: "Animals",
    tags: "pet",
    ex_akha: "Kui daw",
    ex_thai: "หมาเห่า",
    ex_english: "The dog barks."
  },
  {
    id: 15,
    akha: "Mr-eu",
    pronunciation: "mm",
    thai: "ทำ",
    english: "Do / Make",
    category: "Verbs",
    tags: "action",
    ex_akha: "A je m",
    ex_thai: "ทำอะไร",
    ex_english: "What are you doing?"
  }
];