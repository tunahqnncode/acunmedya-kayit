// To add a new course, add it to the "courses" list of its field.
// Prices are in TL and are only examples. Edit the "price" number to change them.
export const fields = [
  {
    name: 'Televizyon',
    color: '#fff280',
    courses: [
      { name: 'İleri Televizyonculuk Prodüksiyon Eğitimi', price: 60000 },
      { name: 'İleri Televizyonculuk Teknik Prodüksiyon', price: 55000 },
      { name: 'Yapay Zeka Destekli Post Prodüksiyon', price: 50000 },
    ],
  },
  {
    name: 'Gastronomi',
    color: '#ff9877',
    courses: [
      { name: 'Chef Eğitimi', price: 70000 },
      { name: 'ProChef Eğitimi', price: 95000 },
      { name: 'Chef Grand Eğitimi', price: 120000 },
      { name: 'Pastry Chef Eğitimi', price: 65000 },
      { name: 'ProPastry Chef Eğitimi', price: 90000 },
      { name: 'Pastry Grand Eğitimi', price: 115000 },
    ],
  },
  {
    name: 'Dijital',
    color: '#a9e0ff',
    courses: [
      { name: 'Dijital İçerik ve Yayıncılık', price: 40000 },
      { name: 'Yapay Zeka Destekli Dijital Reklamcılık ve Pazarlama', price: 45000 },
      { name: 'Yapay Zeka ile İçerik Üretimi', price: 35000 },
      { name: 'Müzik Prodüksiyonu ve Ses Tasarımı', price: 50000 },
    ],
  },
  {
    name: 'Yazılım',
    color: '#ffffff',
    courses: [
      { name: 'Frontend', price: 45000 },
      { name: 'Backend', price: 50000 },
    ],
  },
]

// What percent of the total price is the deposit?
export const DEPOSIT_PERCENT = 20

// Finds the field of a course. Example: 'Frontend' -> Yazılım
export function findField(courseName) {
  return fields.find((field) => field.courses.some((course) => course.name === courseName))
}

// Finds the price of a course. Example: 'Frontend' -> 45000
export function findPrice(courseName) {
  return findField(courseName).courses.find((course) => course.name === courseName).price
}
