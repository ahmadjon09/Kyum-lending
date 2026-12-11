# Kyum

Android musiqa ilovasining statik, uch tilli sahifasi. “Tovush to‘lqini” konsepsiyasi binafsha fon, marjon rangli to‘lqinlar va CSS telefon maketlari bilan ishlangan. Sahifa xaritasi: hero → Kyum nima → imkoniyatlar → bir kun → Kyum Tani → maxfiylik → qurilmalar → galereya → o‘rnatish → versiyalar → savollar → yuklab olish.

## Ishga tushirish

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Til yo‘llari: `/` (o‘zbekcha), `/ru/`, `/en/`. Har bir tilda maxfiylik siyosati, shartlar va yuklab olish sahifasi mavjud. Vebdagi Tani tugmasi bosilgandagina mikrofonni so‘raydi. Galereyadagi rasmlar mahsulot skrinshotlari emas, maketlardir.

## Cloudflare’ga telefondan avtomatik deploy

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/ahmadjon09/Kyum-lending)

`main` branch’da ushbu konfiguratsiya paydo bo‘lgach, tugmani bosing, Cloudflare va GitHub’da kirishni tasdiqlang, so‘ng **Deploy** ni bosing. Cloudflare bu usulda GitHub hisobingizda repo nusxasini yaratishi mumkin. Keyingi pushlar Cloudflare Workers Builds orqali avtomatik build va deploy qilinadi. Kompyuter yoki terminal kerak emas.

**Allaqachon Cloudflare Worker yaratgan bo‘lsangiz**, yangisini ochish shart emas. Mavjud loyihaning **Settings → Builds** bo‘limida quyidagilarni qo‘ying, so‘ng qayta deploy qiling:

| Sozlama | Qiymat |
| --- | --- |
| Worker nomi | `kuyla-landing` (mavjud deploy nomi saqlangan) (`wrangler.toml` bilan bir xil) |
| Production branch | `main` |
| Root directory | Repozitoriy ildizi |
| Build command | `npm run build` |
| Deploy command | `npm run deploy` |
| API token (Builds) | Cloudflare avtomatik boshqaradigan token |
| `SITE_URL` (build variable) | Yakuniy HTTPS origin, masalan, Worker’ning `workers.dev` manzili |
| `RELEASE_REPO` (ixtiyoriy build variable) | APK relizlari repozitoriysi; standart qiymat `ahmadjon09/Kyum-app` |
| `TELEGRAM_URL` (ixtiyoriy build variable) | Rasmiy kanal URL’i |

Avvalgi deploy uchun qo‘lda qo‘shilgan `CLOUDFLARE_API_TOKEN` yoki noto‘g‘ri `CLOUDFLARE_ACCOUNT_ID` build o‘zgaruvchisi bo‘lsa, uni olib tashlang va Workers Builds boshqaradigan tokenni tanlang. `npm run deploy` endi **`wrangler deploy`** chaqiradi; eski `wrangler pages deploy` buyrug‘ini qayta kiritmang. Wrang­ler bitta deploy’da `out/` dagi statik fayllar va `/api/tani` Worker marshrutini yuboradi. `SITE_URL` mutlaq canonical/OG URL, sitemap va QR kod uchun kerak; uni ixtiyoriy ravishda birinchi deploydan keyin qo‘shib qayta build qilsa bo‘ladi. GitHub Actions ishlatilmaydi.

Mavjud **Pages** loyihasini CLI orqali saqlab qolish kerak bo‘lsa, alohida `wrangler.pages.toml` konfiguratsiyasi va `npm run deploy:pages` skripti mavjud. Bu variant yuqoridagi bir bosishli Workers oqimidan alohida.

APK’ni `ahmadjon09/Kyum-app` ning e’lon qilingan GitHub Release’iga asset sifatida yuklang, keyin landing’ni qayta build qiling. Yuklab olish havolalari to‘g‘ridan-to‘g‘ri Release assetlariga olib boradi: APK fayli landing repo yoki Worker orqali uzatilmaydi. Build ommaviy reliz API’sidan oxirgi uchta versiyani o‘qiydi. APK variantlarini fayl nomida `universal`, `arm64-v8a` yoki `armeabi-v7a` bilan belgilang. SHA-256 faqat API asset digest’ida yoki `config/site.ts` dagi haqiqiy fallback’da bo‘lsa ko‘rinadi. API javobi bo‘lmasa fallback ishlaydi; real reliz ma’lumotlari taqdim etilmagani uchun boshlang‘ich fallback bo‘sh.

Production oldidan `SITE_URL` bilan build qiling, real APK relizi va QR ishlashini tekshiring, Lighthouse va schema validator sinovlarini yakuniy domenda bajaring. Maxfiylik va foydalanish shartlari amaldagi ilova xatti-harakatlariga mosligini tasdiqlang.

## Qurilma ramkasi

Telefon ramkasi [Android Device Art Generator](https://developer.android.com/distribute/marketing-tools/device-art-resources/) materiallaridan olingan ([asl PNG nusxasi](https://github.com/johnjohndoe/device-art-generator/blob/main/.device-art-cache/pixel_3/port_back.png)). Android Open Source Project tayyorlagan ramka [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) shartlari asosida ishlatilgan; fayl kichraytirilib WebP formatiga o‘tkazildi, ichiga Kyum pleyerining illustrativ ko‘rinishi joylandi. Litsenziya va manba haqida sayt footerida ham havola mavjud.

## Vebdagi Kyum Tani

`npm run build` va `npm run preview` orqali sinang: oddiy statik server `/api/tani` funksiyasini ishga tushirmaydi. Workers deployi `/api/tani` marshrutida `functions/` dagi umumiy Tani handlerini ishlatadi. Brauzer mikrofoni HTTPS (yoki mahalliy localhost) va foydalanuvchi ruxsatini talab qiladi. Faqat audio izi yuboriladi; sahifa xom yozuvni saqlamaydi va yubormaydi. Funksiya tashqi, norasmiy moslik endpointiga bog‘liq: u o‘zgarsa, Tani vaqtincha ishlamasligi mumkin. Ommaviy deployda `/api/tani` yo‘liga Cloudflare rate limit qoidasini qo‘llash tavsiya etiladi.

### Tani katalogidagi xatolar

`/api/tani` javobidagi `503` va `catalog_unavailable` tashqi katalog javob bermaganini yoki yaroqsiz javob qaytarganini bildiradi; bu “qo‘shiq topilmadi” degani emas. Cloudflare Workers logida `tani_catalog_unavailable` yozuvini `requestId` bo‘yicha topish mumkin. Unda sabab va mavjud bo‘lsa HTTP holat kodi bor; audio izi yoki yozuv loglanmaydi.

## Ishlab chiqish vositalari va effektlar

VS Code uchun shadcn MCP konfiguratsiyasi `.vscode/mcp.json` faylida. Bu ishlab chiqish vositasi, Cloudflare xizmatida ishga tushmaydi.

Splash Cursor [React Bits](https://reactbits.dev/animations/splash-cursor) komponenti asosida qo‘shilgan ([manba reviziyasi](https://github.com/DavidHDev/react-bits/tree/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/src/ts-default/Animations/SplashCursor), [litsenziya](components/splash/LICENSE.txt)). Effekt faqat sichqonchali qurilmalarda va harakatni kamaytirish rejimi o‘chirilganda yuklanadi.
