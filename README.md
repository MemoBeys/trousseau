# Çeyiz - Ev Eşyaları ve Fiyat Karşılaştırma Uygulaması

Modern çeyiz planlaması için geliştirilmiş, Next.js 14+ App Router kullanan full-stack web uygulaması.

## 🚀 Özellikler

- **Kategori Bazlı Ürün Yönetimi**: Mutfak, Salon, Yatak Odası, Banyo, Temizlik, Elektronik
- **Fiyat Karşılaştırma**: Birden fazla satıcıdan fiyat karşılaştırması
- **Liste Yönetimi**: Özel çeyiz listeleri oluşturma ve yönetme
- **Otomatik Fiyat Güncelleme**: Cron job ile düzenli fiyat tazeleme
- **Responsive Tasarım**: Mobil ve masaüstü uyumlu modern UI
- **TypeScript**: Tam tip güvenliği
- **Prisma ORM**: PostgreSQL veritabanı entegrasyonu

## 🛠️ Teknoloji Stack

- **Frontend**: Next.js 14+ (App Router), React 18, TypeScript
- **Styling**: TailwindCSS
- **Database**: PostgreSQL + Prisma ORM
- **Deployment**: Vercel (Serverless)
- **Package Manager**: pnpm

## 📁 Proje Yapısı

```
my-ceyiz-app/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── products/          # Ürün sayfaları
│   ├── lists/             # Liste sayfaları
│   ├── layout.tsx         # Ana layout
│   ├── page.tsx           # Ana sayfa
│   └── globals.css        # Global stiller
├── components/             # React bileşenleri
├── lib/                    # Yardımcı kütüphaneler
│   ├── db.ts              # Prisma client
│   ├── totals.ts          # Hesaplama fonksiyonları
│   ├── slug.ts            # URL slug oluşturucu
│   └── pricing/           # Fiyat sağlayıcıları
├── prisma/                 # Veritabanı şeması ve seed
└── public/                 # Statik dosyalar
```

## 🚀 Kurulum

### Gereksinimler

- Node.js 18+
- pnpm
- PostgreSQL veritabanı

### 1. Projeyi Klonlayın

```bash
git clone <repository-url>
cd my-ceyiz-app
```

### 2. Bağımlılıkları Yükleyin

```bash
pnpm install
```

### 3. Environment Variables

`.env.local` dosyası oluşturun:

```env
POSTGRES_URL="postgresql://username:password@localhost:5432/ceyiz_db"
POSTGRES_PRISMA_URL="postgresql://username:password@localhost:5432/ceyiz_db?schema=public&connection_limit=1&pool_timeout=0"
POSTGRES_URL_NON_POOLING="postgresql://username:password@localhost:5432/ceyiz_db?connection_limit=1"
```

### 4. Veritabanını Hazırlayın

```bash
# Veritabanı şemasını oluştur
pnpm prisma db push

# Örnek verileri yükle
pnpm tsx prisma/seed.ts
```

### 5. Uygulamayı Çalıştırın

```bash
pnpm dev
```

Uygulama http://localhost:3000 adresinde çalışacak.

## 📊 Veritabanı Şeması

### Ana Modeller

- **User**: Kullanıcı bilgileri
- **Category**: Ürün kategorileri
- **Product**: Ürün bilgileri
- **Vendor**: Satıcı bilgileri
- **ProductOffer**: Ürün teklifleri
- **PriceHistory**: Fiyat geçmişi
- **List**: Kullanıcı listeleri
- **ListItem**: Liste kalemleri

## 🔌 API Endpoints

### Kategoriler
- `GET /api/categories` - Tüm kategorileri listele
- `GET /api/categories/[slug]/products` - Kategori ürünlerini listele

### Ürünler
- `GET /api/products/[slug]` - Ürün detayları ve teklifleri

### Listeler
- `GET /api/lists` - Kullanıcı listelerini getir
- `POST /api/lists` - Yeni liste oluştur
- `GET /api/lists/[id]` - Liste detayları
- `POST /api/lists/[id]/items` - Listeye ürün ekle
- `DELETE /api/lists/[id]/items` - Listeden ürün sil

### Cron Jobs
- `GET /api/cron/refresh` - Fiyatları güncelle (3 saatte bir)

## 🎯 Kullanım Senaryoları

### 1. Kategori Keşfi
- Ana sayfada kategorileri görüntüle
- Kategoriye tıklayarak ürünleri listele

### 2. Ürün Karşılaştırma
- Ürün sayfasında satıcı tekliflerini görüntüle
- Fiyat, kargo ve stok bilgilerini karşılaştır

### 3. Liste Oluşturma
- Ürünleri listeye ekle
- Adet belirle
- Toplam maliyeti hesapla (KDV dahil)

### 4. Fiyat Takibi
- Otomatik fiyat güncellemeleri
- Fiyat geçmişi kayıtları

## 🚀 Vercel Deployment

### 1. GitHub'a Push

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Vercel'de Proje Oluştur

1. [Vercel](https://vercel.com) hesabına giriş yap
2. "New Project" → GitHub repo'yu import et
3. Build Command: `pnpm build`
4. Install Command: `pnpm install`

### 3. Vercel Postgres Ekle

1. Vercel Dashboard → Storage → Postgres
2. "Create Database" → "Connect to existing project"
3. Environment variables otomatik olarak eklenir

### 4. Veritabanı Migration

```bash
# Vercel CLI ile
vercel env pull .env.local
pnpm prisma migrate deploy

# Veya Vercel Dashboard → Functions → Run Migrations
```

### 5. Seed Verileri

```bash
# Vercel CLI ile
vercel env pull .env.local
pnpm tsx prisma/seed.ts
```

## 🔧 Geliştirme

### Script'ler

```bash
pnpm dev          # Geliştirme sunucusu
pnpm build        # Production build
pnpm start        # Production sunucusu
pnpm lint         # ESLint kontrolü
pnpm format       # Prettier formatlama
pnpm db:push      # Veritabanı şemasını güncelle
pnpm db:seed      # Örnek verileri yükle
```

### Yeni Özellik Ekleme

1. **Yeni API Route**: `app/api/` altında dosya oluştur
2. **Yeni Sayfa**: `app/` altında dizin ve `page.tsx` oluştur
3. **Yeni Bileşen**: `components/` altında `.tsx` dosyası oluştur
4. **Veritabanı Değişikliği**: `prisma/schema.prisma` güncelle

## 🧪 Test

```bash
# API endpoint'lerini test et
curl http://localhost:3000/api/categories
curl http://localhost:3000/api/categories/mutfak/products

# Fiyat güncelleme cron job'ını test et
curl http://localhost:3000/api/cron/refresh
```

## 📱 Responsive Tasarım

- **Mobile First**: Mobil cihazlar için optimize edilmiş
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid System**: CSS Grid ve Flexbox kullanımı
- **Touch Friendly**: Mobil dokunma için optimize edilmiş butonlar

## 🔒 Güvenlik

- **Input Validation**: Tüm API endpoint'lerinde giriş doğrulaması
- **SQL Injection**: Prisma ORM ile korunma
- **XSS Protection**: Next.js built-in koruması
- **CORS**: API endpoint'leri için CORS yapılandırması

## 🚀 Performance

- **Server Components**: Next.js 14 App Router optimizasyonları
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Otomatik sayfa bazlı code splitting
- **Caching**: API response caching stratejileri

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🆘 Destek

- **Issues**: GitHub Issues kullanın
- **Discussions**: GitHub Discussions'da soru sorun
- **Documentation**: README ve kod içi yorumları inceleyin

## 🔮 Gelecek Planları

- [ ] Kullanıcı authentication sistemi
- [ ] Fiyat alarmları ve bildirimler
- [ ] Mobil uygulama (React Native)
- [ ] AI destekli ürün önerileri
- [ ] Sosyal özellikler (liste paylaşımı)
- [ ] Çoklu dil desteği
- [ ] Gelişmiş analitik ve raporlama

---

**Not**: Bu proje MVP (Minimum Viable Product) olarak tasarlanmıştır. Production kullanımı için ek güvenlik önlemleri ve test coverage eklenmelidir.
