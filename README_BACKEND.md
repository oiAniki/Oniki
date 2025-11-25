# Admin Panel Backend

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Backend server'ı başlatın:
```bash
node backend/server.js
```

Server `http://localhost:3000` adresinde çalışacaktır.

## Erişim

- **Admin Panel:** http://localhost:3000/admin/
- **Ana Site:** http://localhost:3000/

## API Endpoints

- `GET /api/dashboard/stats` - Dashboard istatistikleri
- `GET /api/catalog/items` - Katalog öğeleri
- `GET /api/comments` - Yorumlar
- `GET /api/reviews` - İncelemeler
- `GET /api/users` - Kullanıcılar

## Notlar

- Şu anda mock data kullanılmaktadır
- Gerçek bir veritabanı entegrasyonu için backend/server.js dosyasını güncelleyin
