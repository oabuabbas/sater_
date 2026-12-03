import type { NewsArticle } from "./news";
import { findTheSpy } from "./catalog";
import bannerAr from "~/assets/games/spy-110/banner-ar.webp";
import bannerEn from "~/assets/games/spy-110/banner-en.webp";

export const spyUpdate: NewsArticle = {
  slug: "find-the-spy-1-1-0",
  date: "2026-12-03",
  product: findTheSpy.slug,
  kind: "release",
  title: {
    ar: "نظرة على «برا السالفة» 1.1.0 ودور المهرّج الجديد",
    en: "A look at Find the Spy 1.1.0 and the new Jester role",
  },
  summary: {
    ar: "ماذا لو كان اللاعب الذي تشكّون فيه يريد أصلاً أن تصوّتوا ضدّه؟ يضيف الإصدار 1.1.0 دور المهرّج، ويختصر تجهيز الجولة إلى خطوتين، ويتيح حفظ مجموعات الأصدقاء بالصور.",
    en: "What if the player acting suspiciously wants your vote? Version 1.1.0 introduces the Jester, splits setup into two steps and lets you save your regular groups with photos.",
  },
  illustration: { ar: bannerAr, en: bannerEn },
  illustrationFit: "landscape",
  illustrationAlt: {
    ar: "شاشتا اختيار الفئة وتجهيز طاولة اللعب في برا السالفة 1.1.0",
    en: "Topic selection and table setup in Find the Spy 1.1.0",
  },
  coverTitle: "1.1.0",
  sections: [
    {
      title: { ar: "متى يفوز المهرّج؟", en: "How the Jester wins" },
      body: {
        ar: "فعّلوا دور المهرّج من خيارات الجولة. إذا انتهى التصويت بإقصائه وحده، يفوز بالجولة ويحصل على ثلاث نقاط. من الآن، قد يتعمّد أحدكم إعطاء إجابة غريبة ليستدرج أصوات البقية. ويقلّل التحديث أيضًا احتمال أن يتكرر دور المتسلّل مع اللاعب نفسه في جولات متتالية.",
        en: "Enable the Jester in Round Options. If the group votes out the Jester as the sole suspect, that player wins alone and earns three points. A strange answer might be a deliberate bid for your vote. The update also makes consecutive turns as the Spy less likely for the same player.",
      },
    },
    {
      title: { ar: "اختاروا الفئة ثم جهّزوا الطاولة", en: "Pick a topic, then set the table" },
      body: {
        ar: "ابحثوا عن فئة أو اختاروها من المفضّلة. وإذا لم تتفقوا، جرّبوا فئة عشوائية أو اخلطوا الفئات كلها. في الشاشة الثانية تظهر الفئة التي اخترتموها، وتضبطون أسماء اللاعبين وعدد المتسلّلين. ومن خيارات الجولة تستطيعون إضافة المهرّج أو تفعيل تحدٍّ للخاسر.",
        en: "Search for a topic, pick a favourite, mix all categories or let the game choose one at random. On the next screen, your topic stays visible while you set player names and the number of spies. Open Round Options to add the Jester or a forfeit for the losing player.",
      },
    },
    {
      title: { ar: "احفظوا المجموعة للجلسة التالية", en: "Save your group for next time" },
      body: {
        ar: "يمكنكم حفظ مجموعة للعائلة وأخرى للأصدقاء، وإضافة صورة وملاحظة لكل لاعب تظهران في ملفه أثناء اللعب. يتيح فيديو اختياري تجربة المجموعات المخصّصة خلال الجلسة. وتجمع باقة VIP في عملية شراء واحدة المجموعات والشخصيات وتصاميم البطاقات وإزالة الإعلانات بشكل دائم.",
        en: "Keep separate squads for family and friends. Add a photo and a personal note to each player’s dossier. An optional video unlocks custom squads for the session. The one-time VIP purchase permanently unlocks squads, avatars and card themes, and removes ads.",
      },
      closing: {
        ar: "يدعم الإصدار 14 لغة، ويمتد عرض اللعبة إلى حواف الشاشة على أندرويد 15.",
        en: "The update supports 14 languages and edge-to-edge display on Android 15.",
      },
    },
  ],
  actions: [
    { href: "/find-the-spy", label: { ar: "شاهد شاشات اللعبة", en: "See the game screens" } },
    { href: findTheSpy.storeUrl!, label: { ar: "صفحة اللعبة على Google Play", en: "View on Google Play" } },
  ],
};
