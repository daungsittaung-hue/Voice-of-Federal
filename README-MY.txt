VOICE OF FEDERAL — WEBSITE STARTER
=================================

ပါဝင်သောအရာများ
- မြန်မာ/English ဘာသာစကားပြောင်းနိုင်သော သတင်း Website
- ဖုန်း/ကွန်ပျူတာ Responsive Design
- သတင်းကဏ္ဍ၊ ရှာဖွေမှု၊ Breaking News
- Supabase ချိတ်ဆက်ပြီး Admin Login
- သတင်းတင်/ပြင်/ဖျက် စနစ်
- Google SEO အခြေခံ meta tags

အရေးကြီး
ဒီ ZIP သည် Website source package ဖြစ်ပြီး အင်တာနက်ပေါ်တွင် အလိုအလျောက် publish လုပ်ပြီးသား မဟုတ်ပါ။
အခမဲ့ Hosting နှင့် Database အကောင့်များကို သင်ကိုယ်တိုင် ဖွင့်ပြီး ချိတ်ဆက်ရန် လိုအပ်ပါသည်။

အဆင့် ၁ — Supabase Database
1. https://supabase.com တွင် Free account ဖွင့်ပါ။
2. New project တစ်ခုဖန်တီးပါ။
3. Project ထဲက SQL Editor ကိုဖွင့်ပါ။
4. ဒီ ZIP ထဲက schema.sql ကို အပြည့်ကူးထည့်ပြီး Run နှိပ်ပါ။
5. Authentication > Users ထဲတွင် ကိုယ့် Admin user ကို ဖန်တီးပါ။
6. Authentication settings မှာ public sign-ups ကို ပိတ်ထားပါ။

အဆင့် ၂ — Website Config
1. config.example.js ကို config.js ဟု အမည်ပြောင်းပါ။
2. Supabase Project Settings > API မှ Project URL နှင့် anon/public key ကို ကူးထည့်ပါ။
3. service_role key ကို လုံးဝ မထည့်ပါနှင့်။

အဆင့် ၃ — GitHub Pages အခမဲ့ Hosting
1. https://github.com တွင် account ဖွင့်ပါ။
2. New public repository ဖန်တီးပါ (ဥပမာ voice-of-federal)။
3. ZIP ကို ဖြည်ပြီး အတွင်းရှိဖိုင်များကို repository root သို့ upload လုပ်ပါ။
4. Settings > Pages > Deploy from a branch > main / root ကို ရွေးပြီး Save လုပ်ပါ။
5. GitHub ပေးသော URL ဖြင့် ဝင်ကြည့်ပါ။
6. Admin သို့ဝင်ရန် URL နောက်တွင် #admin ထည့်ပါ။

Admin URL ဥပမာ:
https://YOUR-USERNAME.github.io/voice-of-federal/#admin

သတင်းတင်နည်း
- Admin URL ကိုဖွင့်ပါ။
- Supabase တွင် ဖန်တီးထားသော Email/Password ဖြင့် Login ဝင်ပါ။
- မြန်မာခေါင်းစဉ်၊ အင်္ဂလိပ်ခေါင်းစဉ်၊ ကဏ္ဍ၊ သတင်းစာသား၊ ဓာတ်ပုံ URL၊ Sources ထည့်ပါ။
- သိမ်းဆည်းပါ။

မှတ်ချက်များ
- လက်ရှိဓာတ်ပုံထည့်ရန် အများမြင်နိုင်သော HTTPS image URL ကို သုံးရပါမည်။
- ဤဗားရှင်းတွင် image upload ကို Storage bucket မှ တိုက်ရိုက်တင်သည့် UI မပါသေးပါ။
- GitHub Pages သည် static hosting ဖြစ်သည်။ Supabase သည် database/auth ကို ဆောင်ရွက်သည်။
- Admin link ကို လျှို့ဝှက်ထားရုံဖြင့် လုံခြုံမှုမရပါ။ Supabase Auth နှင့် RLS policy များကို အသုံးပြုထားပါသည်။
- Public သတင်းတင်ခွင့်မပေးပါနှင့်။ Admin account ကို ယုံကြည်ရသူများအတွက်သာ ဖန်တီးပါ။
- အခမဲ့ဝန်ဆောင်မှုများ၏ quota/စည်းကမ်းများ ပြောင်းလဲနိုင်ပါသည်။

နောက်ထပ်တိုးချဲ့နိုင်သည့်အရာများ
- Supabase Storage ဖြင့် ဓာတ်ပုံ upload
- Sitemap.xml / RSS
- Author profile, tags, pagination
- Facebook share preview အတွက် article-specific metadata
- Analytics နှင့် ကြော်ငြာစနစ်
