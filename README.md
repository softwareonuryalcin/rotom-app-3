# Gezi Planlayıcı 🗺️

Tatil/gezi planlama uygulaması. React + TypeScript + Vite + Tailwind CSS v4 ve
harita için Leaflet + OpenStreetMap (ücretsiz, API anahtarı gerektirmez) kullanır.

## Özellikler

- **Hazır tarihi yerler:** İstanbul, Ankara, İzmir ve Balıkesir için 5'er demo
  tarihi/gezilecek yer listeden tek tıkla plana eklenir.
- **Gezi yerleri ekleme:** Ad, açıklama, konum ve öncelik ile yeni yerler eklenir.
- **Harita üzerinde pinleme:** Haritaya tıklayarak konum (enlem/boylam) seçilir;
  her yer önceliğine göre renkli bir işaretçiyle gösterilir.
- **Öncelik belirleme:** Her gezi yeri Yüksek / Orta / Düşük önceliğe sahip olur.
- **Tatil planı:** Başlangıç ve bitiş tarihleri seçilir, gün sayısı otomatik hesaplanır.
- **Gün içinde birden fazla yer:** Her güne birden çok gezi yeri eklenebilir;
  gün içinde sıralama manuel (yukarı/aşağı) veya "önceliğe göre sırala" ile düzenlenir.
- **Gün gün hava durumu:** Planlanan her gün için [Open-Meteo](https://open-meteo.com)
  (ücretsiz, anahtarsız) üzerinden sıcaklık ve hava durumu gösterilir.
- **Toplu taşıma türleri:** Tren, taşıt, yaya ve bisiklet yolu seçilebilir.
- **Otel önerileri:** Seçili şehir için temel demo otel önerileri listelenir.
- **Coğrafi işaretler:** Örnek 3 tescilli coğrafi işaret ürünü gösterilir.
- **PDF çıktısı:** Tatil planı yazdırma/PDF olarak dışa aktarılır.
- **Kalıcılık:** Tüm plan tarayıcıda `localStorage` ile saklanır.

## Çalıştırma

```bash
npm install
npm run dev     # geliştirme sunucusu
npm run build   # üretim derlemesi
npm run lint    # eslint
```

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
