# Reivsla Development — Website

Production-oriented developer / studio website for **Reivsla Development**.

## Özellikler

- Koyu, temiz ve özgün görsel dil (AI-slop değil)
- Three.js ile hafif 3D hero sahnesi (torus knot + geometrik formlar + parçacıklar)
- GSAP ScrollTrigger ile reveal animasyonları
- Responsive layout
- Portföy sayfası + kategori filtreleri
- Admin paneli (giriş + proje CRUD)
- Projeler `localStorage` ile kalıcı (demo için)

## Admin Girişi

- Kullanıcı: `admin`
- Şifre: `reivsla2025`

## Çalıştırma

Herhangi bir static server yeterli:

```bash
# Python
python -m http.server 8080

# Node
npx serve .

# VS Code Live Server vb.
```

Ardından `http://localhost:8080` adresini açın.

## Dosya Yapısı

```
reivsla-site/
├── index.html          # Ana sayfa
├── portfolio.html      # Portföy listesi
├── admin.html          # Admin giriş + yönetim
├── css/style.css       # Tasarım sistemi
├── js/
│   ├── data.js         # Varsayılan projeler + storage
│   ├── three-hero.js   # 3D hero
│   └── main.js         # Etkileşimler
└── README.md
```

## Notlar

- Gerçek production için admin tarafını sunucu tarafı auth + veritabanı ile değiştirin.
- Görseller şu an placeholder; gerçek proje görselleri eklenebilir.
- Performans: Three.js scene hafif tutuldu, pixelRatio sınırlı, reduced-motion destekli.
