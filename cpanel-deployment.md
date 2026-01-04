# Panduan Deployment ke cPanel

## Persiapan Sebelum Upload

### 1. Validasi Deployment
```bash
npm run validate:deployment
```

### 2. Build untuk Production
```bash
npm run build:cpanel
```

### 3. Konfigurasi Environment Variables
Edit file `.env.production` dan ubah nilai berikut:

```env
# Database - Ganti dengan kredensial cPanel MySQL Anda
DATABASE_URL="mysql://cpanel_user:password@localhost:3306/database_name?ssl=false&connection_limit=5"

# JWT Secret - Generate dengan: openssl rand -base64 32
JWT_SECRET="your-secure-32-character-secret-here"

# Konfigurasi Memory untuk cPanel
NODE_OPTIONS="--max-old-space-size=512 --optimize-for-size"
```

## Langkah Upload ke cPanel

### 1. Persiapan Database
1. Buat database MySQL di cPanel
2. Catat nama database, username, dan password
3. Update `DATABASE_URL` di `.env.production`

### 2. Upload Files
Upload semua file kecuali:
- `node_modules/` (akan diinstall di server)
- `.next/` (akan dibuild di server)
- `.git/`

### 3. Install Dependencies di cPanel Terminal
```bash
cd public_html/your-app-folder
npm install --production
```

### 4. Build Application
```bash
npm run build
```

### 5. Setup Database
```bash
npm run prisma:migrate
npm run create:account
```

### 6. Start Application
```bash
npm run start:cpanel
```

## Monitoring & Maintenance

### Health Check
Akses: `https://yourdomain.com/api/health`

### Memory Monitoring
Aplikasi dikonfigurasi untuk:
- Maximum memory: 512MB
- Connection pool: 5 connections
- Concurrent PDF generation: 2 max
- Rate limiting: Aktif

### Troubleshooting

#### Error: "Cannot connect to database"
- Periksa DATABASE_URL di `.env.production`
- Pastikan database sudah dibuat di cPanel
- Cek kredensial database

#### Error: "Memory exceeded"
- Restart aplikasi
- Periksa `/api/health` untuk memory usage
- Kurangi concurrent users jika perlu

#### Error: "Rate limit exceeded"
- Normal jika ada banyak request bersamaan
- Rate limit akan reset otomatis

## Kapasitas Concurrent Users

Aplikasi ini dioptimalkan untuk:
- **1-3 users**: Performa optimal
- **4-5 users**: Performa baik dengan monitoring
- **6+ users**: Memerlukan upgrade hosting

## File Penting untuk Monitoring

1. `/api/health` - Status aplikasi
2. `logs/` - Log aplikasi (jika ada)
3. `.env.production` - Konfigurasi environment

## Backup & Recovery

### Backup Database
```bash
mysqldump -u username -p database_name > backup.sql
```

### Restore Database
```bash
mysql -u username -p database_name < backup.sql
```