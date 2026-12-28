// Yeni eğitim eklemek için ilgili alanın "bolumler" listesine yazman yeterli
export const egitimler = [
  {
    alan: 'Televizyon',
    renk: '#fff280',
    bolumler: [
      'İleri Televizyonculuk Prodüksiyon Eğitimi',
      'İleri Televizyonculuk Teknik Prodüksiyon',
      'Yapay Zeka Destekli Post Prodüksiyon',
    ],
  },
  {
    alan: 'Gastronomi',
    renk: '#ff9877',
    bolumler: [
      'Chef Eğitimi',
      'ProChef Eğitimi',
      'Chef Grand Eğitimi',
      'Pastry Chef Eğitimi',
      'ProPastry Chef Eğitimi',
      'Pastry Grand Eğitimi',
    ],
  },
  {
    alan: 'Dijital',
    renk: '#a9e0ff',
    bolumler: [
      'Dijital İçerik ve Yayıncılık',
      'Yapay Zeka Destekli Dijital Reklamcılık ve Pazarlama',
      'Yapay Zeka ile İçerik Üretimi',
      'Müzik Prodüksiyonu ve Ses Tasarımı',
    ],
  },
  {
    alan: 'Yazılım',
    renk: '#ffffff',
    bolumler: ['Frontend', 'Backend'],
  },
]

// Bölümün hangi alana ait olduğunu bulur. Örnek: 'Frontend' -> Yazılım
export function alanBul(bolum) {
  return egitimler.find((egitim) => egitim.bolumler.includes(bolum))
}
