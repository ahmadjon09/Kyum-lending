# Kuyla

Android musiqa ilovasining statik, uch tilli sahifasi. “Tovush to‘lqini” konsepsiyasi binafsha fon, marjon rangli to‘lqinlar va CSS telefon maketlari bilan ishlangan. Sahifa xaritasi: hero → Kuyla nima → imkoniyatlar → bir kun → Kuyla Tani → maxfiylik → qurilmalar → galereya → o‘rnatish → versiyalar → savollar → yuklab olish.

## Ishga tushirish

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Til yo‘llari: `/` (o‘zbekcha), `/ru/`, `/en/`. Har bir tilda maxfiylik siyosati, shartlar va yuklab olish sahifasi mavjud. Vebdagi Tani tugmasi bosilgandagina mikrofonni so‘raydi. Galereyadagi rasmlar mahsulot skrinshotlari emas, maketlardir.

## Cloudflare Pages

| Sozlama | Qiymat |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |
| `NODE_VERSION` | `22` |
| `SITE_URL` | Yakuniy HTTPS origin (yo‘l yoki oxirgi `/` belgisisiz) |
| `RELEASE_REPO` | APK relizlari e’lon qilinadigan repo, `owner/repo` formatida |
| `TELEGRAM_URL` | Rasmiy kanal manzili (ixtiyoriy) |

`SITE_URL` mutlaq canonical/OG URL, sitemap va QR kod uchun kerak. Mahalliy buildda u bo‘lmasa QR va sitemap yozuvlari yaratilmaydi. `wrangler.toml` statik chiqishni ko‘rsatadi. Istasangiz tayyor `out` papkasini `npm run deploy` orqali yuboring. Ish oqimlari qo‘shilmagan.

### Build o‘tib, deploy `wrangler: not found` bilan to‘xtasa

**Pages Git integratsiyasi (tavsiya):** Cloudflare’da **Workers & Pages → Create → Pages → Connect to Git** orqali repozitoriyni ulang. Yuqoridagi build sozlamalarini kiriting. Alohida deploy buyrug‘i kerak emas: Pages muvaffaqiyatli builddan keyin `out` papkasini o‘zi nashr qiladi. Agar sozlamalar majburiy **Deploy command** maydonini ko‘rsatsa, bu odatda **Workers Builds** oqimi; ushbu loyiha uchun Pages loyihasini tanlang.

**Mavjud Pages loyihasiga CLI orqali yuborish:** repozitoriy ildizida `npm ci --include=dev` va `npm run build` bajaring, keyin `npm run deploy -- --project-name=kuyla-landing` buyrug‘ini ishlating. Loyiha nomi boshqacha bo‘lsa, haqiqiy Pages nomini yozing. `npm run deploy` lokal `node_modules/.bin/wrangler` ni topadi va `./out` ni uzatadi; shell’da yalang‘och `wrangler pages deploy` buyrug‘i lokal binarni topmasligi mumkin. CI orqali yuborilsa, Pages loyihasi joylashgan hisob uchun `CLOUDFLARE_ACCOUNT_ID` va Pages yozish huquqiga ega `CLOUDFLARE_API_TOKEN` maxfiy o‘zgaruvchilarini sozlang. Tokenni repozitoriyga qo‘shmang.

Yangi APK e’lon qilinganda qayta build qiling. Build ommaviy reliz API’sidan oxirgi uchta versiyani o‘qiydi. APK variantlarini fayl nomida `universal`, `arm64-v8a` yoki `armeabi-v7a` bilan belgilang. SHA-256 faqat API asset digest’ida yoki `config/site.ts` dagi haqiqiy fallback’da bo‘lsa ko‘rinadi. API javobi bo‘lmasa fallback ishlaydi; real reliz ma’lumotlari taqdim etilmagani uchun boshlang‘ich fallback bo‘sh.

Production oldidan `SITE_URL` bilan build qiling, real APK relizi va QR ishlashini tekshiring, Lighthouse va schema validator sinovlarini yakuniy domenda bajaring. Maxfiylik va foydalanish shartlari amaldagi ilova xatti-harakatlariga mosligini tasdiqlang.

## Qurilma ramkasi

Telefon ramkasi [Android Device Art Generator](https://developer.android.com/distribute/marketing-tools/device-art-resources/) materiallaridan olingan ([asl PNG nusxasi](https://github.com/johnjohndoe/device-art-generator/blob/main/.device-art-cache/pixel_3/port_back.png)). Android Open Source Project tayyorlagan ramka [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) shartlari asosida ishlatilgan; fayl kichraytirilib WebP formatiga o‘tkazildi, ichiga Kuyla pleyerining illustrativ ko‘rinishi joylandi. Litsenziya va manba haqida sayt footerida ham havola mavjud.

## Vebdagi Kuyla Tani

`npm run build` va `npm run preview` orqali sinang: oddiy statik server `/api/tani` funksiyasini ishga tushirmaydi. Cloudflare Pages deployida `functions/` papkasi loyiha ildizida turishi kerak. Brauzer mikrofoni HTTPS (yoki mahalliy localhost) va foydalanuvchi ruxsatini talab qiladi. Faqat audio izi yuboriladi; sahifa xom yozuvni saqlamaydi va yubormaydi. Funksiya tashqi, norasmiy moslik endpointiga bog‘liq: u o‘zgarsa, Tani vaqtincha ishlamasligi mumkin. Ommaviy deployda `/api/tani` yo‘liga Cloudflare rate limit qoidasini qo‘llash tavsiya etiladi.
