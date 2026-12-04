import type { NewsArticle } from "./news";
import banner from "~/assets/products/tam-120/banner.webp";

export const tamUpdate: NewsArticle = {
  slug: "tam-1-2-0",
  date: "2026-12-04",
  product: "tam",
  kind: "release",
  title: {
    ar: "ما الجديد في مركز التركيز في «تَمّ» 1.2.0؟",
    en: "A look at TAM 1.2.0, from your first focus session to your first harvest",
  },
  summary: {
    ar: "في مركز التركيز، اختر واحدة من ست خطط للعمل وراقب شجرة تنمو مع تقدّم الجولة. وعندما يحين وقت الراحة، يمكنك خوض جولة ديناصور مدتها 40 ثانية.",
    en: "Focus Studio gives you six ways to plan a session. Watch a tree grow as you work, harvest its fruit when you finish and try a 40-second dinosaur run during your break.",
  },
  illustration: banner,
  illustrationFit: "landscape",
  illustrationAlt: {
    ar: "شجرة مثمرة وديناصور وكأس إنجاز على غلاف تحديث تَمّ 1.2.0",
    en: "A fruit tree, a pixel dinosaur and a trophy on the TAM 1.2.0 cover",
  },
  coverTitle: "1.2.0",
  sections: [
    {
      title: { ar: "أيّ خطة تناسب مهمتك؟", en: "Which plan fits the task?" },
      body: {
        ar: "إذا كنت تعرف كم من الوقت تريد أن تعمل، فاختر جولات محدّدة. وإذا كنت تكتب أو تقرأ وتفضّل أن تختار لحظة التوقف بنفسك، فجرّب التدفق الحر.",
        en: "Choose timed rounds when you know how long you want to work. For reading or writing, try Flowtime and decide when to stop as you go.",
      },
      bullets: {
        ar: [
          "بومودورو الكلاسيكي. اعمل 25 دقيقة واسترح 5 دقائق بين الجولات. بعد الجولة الرابعة تمتد الاستراحة إلى 15 دقيقة.",
          "العمل العميق. خصّص 52 دقيقة للعمل ثم 17 دقيقة للراحة.",
          "الدورة الطويلة. ركّز 90 دقيقة ثم استرح 20 دقيقة.",
          "التدفق الحر. يبدأ العدّ من الصفر ويقترح «تَمّ» استراحة عند التوقف. مثلًا، بعد 40 دقيقة من الكتابة يقترح 8 دقائق للراحة.",
          "سلسلة المهام. اختر حتى خمس مهام من قائمتك، واعمل على كل واحدة في جولة ثم علّمها كمكتملة.",
          "خطة مخصّصة. حدّد مدّة العمل والاستراحة وعدد الجولات، واحفظ الخطة لتستخدمها من جديد.",
        ],
        en: [
          "Classic Pomodoro gives you 25 minutes of work with five-minute breaks. After four rounds, take a 15-minute break.",
          "Deep Work pairs 52 minutes of focus with a 17-minute break.",
          "Ultradian gives you a 90-minute stretch followed by 20 minutes off.",
          "Flowtime counts up and suggests a break when you stop. After 40 minutes of writing, for example, TAM suggests eight minutes off.",
          "Task Sprint links up to five active tasks. Work through them one round at a time and check them off as you go.",
          "Custom Plans let you save your own work time, break length and number of rounds.",
        ],
      },
    },
    {
      title: { ar: "كيف تكبر شجرتك؟", en: "From seed to orchard" },
      body: {
        ar: "يمكنك التبديل أثناء الجولة بين المؤقّت الدائري وشجرة تمرّ بخمس مراحل من البذرة إلى الثمرة. عند اكتمال الجولة، اقطف الثمرة وكُلها لتحصل على 5 نقاط طاقة و10 نقاط خبرة، وتنضمّ الشجرة إلى بستانك.",
        en: "Switch between the circular timer and a tree that grows through five stages. When the fruit ripens at the end of a round, pick and eat it to earn 5 energy and 10 XP. The tree joins your orchard.",
      },
      closing: {
        ar: "تبدأ بشجرة التفاح، ثم تستطيع استخدام نقاط الخبرة لفتح البرتقال ونخيل التمر والساكورا وشجرة النيون.",
        en: "Start with an apple tree and spend XP to unlock orange, date palm, sakura and neon trees.",
      },
    },
    {
      title: { ar: "استراحة الديناصور و25 إنجازًا", en: "Dino Break and 25 achievements" },
      body: {
        ar: "تستغرق جولة الديناصور داخل الاستراحة 40 ثانية. ولمن يريد متابعة اللعب، يتوفر وضع مفتوح يحفظ أعلى نتيجة. أضفنا عشرة إنجازات، فأصبح مجموعها 25. يمكنك تصفية القائمة لترى ما حققته وما بقي لك.",
        en: "A Dino Break run lasts 40 seconds between focus rounds. Endless mode saves your high score. Ten additions bring the Hall of Fame to 25 achievements, with filters for the ones you’ve earned and those still locked.",
      },
      closing: {
        ar: "يشمل التحديث تحسين تباين الألوان في السمات الخمس، ومراجعة الترجمة في اللغات الثماني، وإصلاحات للمهام المتكررة والنسخ الاحتياطي.",
        en: "The update also improves contrast across the five themes, revises text in all eight languages and fixes issues with recurring tasks and backups.",
      },
    },
  ],
};
