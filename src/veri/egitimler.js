// Yeni eğitim eklemek için ilgili alanın "bolumler" listesine yazman yeterli.
// Ücretler TL ve örnektir, değiştirmek için "ucret" sayısını düzenle.
export const egitimler = [
  {
    alan: 'Televizyon',
    renk: '#fff280',
    bolumler: [
      { ad: 'İleri Televizyonculuk Prodüksiyon Eğitimi', ucret: 60000 },
      { ad: 'İleri Televizyonculuk Teknik Prodüksiyon', ucret: 55000 },
      { ad: 'Yapay Zeka Destekli Post Prodüksiyon', ucret: 50000 },
    ],
  },
  {
    alan: 'Gastronomi',
    renk: '#ff9877',
    bolumler: [
      { ad: 'Chef Eğitimi', ucret: 70000 },
      { ad: 'ProChef Eğitimi', ucret: 95000 },
      { ad: 'Chef Grand Eğitimi', ucret: 120000 },
      { ad: 'Pastry Chef Eğitimi', ucret: 65000 },
      { ad: 'ProPastry Chef Eğitimi', ucret: 90000 },
      { ad: 'Pastry Grand Eğitimi', ucret: 115000 },
    ],
  },
  {
    alan: 'Dijital',
    renk: '#a9e0ff',
    bolumler: [
      { ad: 'Dijital İçerik ve Yayıncılık', ucret: 40000 },
      { ad: 'Yapay Zeka Destekli Dijital Reklamcılık ve Pazarlama', ucret: 45000 },
      { ad: 'Yapay Zeka ile İçerik Üretimi', ucret: 35000 },
      { ad: 'Müzik Prodüksiyonu ve Ses Tasarımı', ucret: 50000 },
    ],
  },
  {
    alan: 'Yazılım',
    renk: '#ffffff',
    bolumler: [
      { ad: 'Frontend', ucret: 45000 },
      { ad: 'Backend', ucret: 50000 },
    ],
  },
]

// Ön ödeme, toplam ücretin yüzde kaçı?
export const ON_ODEME_YUZDESI = 20

// Bölümün hangi alana ait olduğunu bulur. Örnek: 'Frontend' -> Yazılım
export function alanBul(bolumAdi) {
  return egitimler.find((egitim) => egitim.bolumler.some((bolum) => bolum.ad === bolumAdi))
}

// Bölümün ücretini bulur. Örnek: 'Frontend' -> 45000
export function ucretBul(bolumAdi) {
  return alanBul(bolumAdi).bolumler.find((bolum) => bolum.ad === bolumAdi).ucret
}
