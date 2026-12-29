import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "תקנה 35 נגישות אתרים — מדריך מעשי למפתחים (2026)",
  description:
    "מדריך טכני בעברית לנגישות אתרים בישראל: מה לבדוק לפי ת״י 5568 (מבוסס WCAG ברמה AA), איך לתקן במקור ואיך להכין טיוטה להצהרת נגישות. לא ייעוץ משפטי.",
  keywords: [
    "תקנה 35",
    "נגישות אתרים",
    "הצהרת נגישות",
    "WCAG",
    "נגישות ישראל",
    "EAA 2025",
    "accessiBe",
    "axle",
  ],
  openGraph: {
    title: "תקנה 35 נגישות אתרים — מדריך מעשי למפתחים",
    description:
      "מה לבדוק, איך לתקן במקור ואיך להכין טיוטה להצהרת נגישות. לא ייעוץ משפטי.",
    type: "article",
    locale: "he_IL",
  },
  alternates: { canonical: "/he/takana-35" },
};

export default function TakanaPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          ישראל · מדריך compliance
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          תקנה 35 נגישות אתרים — מדריך מעשי למפתחים (2026)
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          אם יש לכם אתר שנותן שירות לציבור בישראל, סביר שחובות הנגישות נוגעות גם
          אליכם, וכדאי לבדוק מה בדיוק חל עליכם. המדריך הזה עוסק בצד הטכני: מה
          לבדוק, איך לתקן ואיך להכין הצהרת נגישות.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            בעמוד זה
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li>
              <a className="hover:underline" href="#what">
                מה זו תקנה 35 בעברית ברורה
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#who">
                על מי זה חל
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#what-required">
                מה חובה טכנית
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#overlays">
                ווידג׳טים (&quot;כפתור נגישות&quot;): מה הם לא פותרים
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#how">
                איך לעמוד בתקנה — תהליך שעובד
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#statement">
                הצהרת נגישות: מה כדאי לכלול
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#axle">
                איך axle עוזר
              </a>
            </li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            מה זו תקנה 35 בעברית ברורה
          </h2>
          <p className="mt-3 text-slate-700">
            תקנה 35 היא חלק מ
            <em>
              תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות),
              תשע״ג-2013
            </em>
            , שהותקנו מכוח חוק שוויון זכויות לאנשים עם מוגבלות, התשנ״ח-1998.
            כשאומרים &quot;תקנה 35&quot; מתכוונים בדרך כלל לתקנות 35 עד 35ו,
            שעוסקות בשירותי אינטרנט: תקנה 35א קובעת את רמת הנגישות, 35ה את
            הצהרת הנגישות ו-35ו את הפטורים. הנוסח המחייב מופיע בתקנות עצמן,
            ולכן כדאי לקרוא אותן או להתייעץ.
          </p>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">על מי זה חל</h2>
          <p className="mt-3 text-slate-700">
            התקנות עוסקות בגופים שנותנים שירות לציבור, ציבוריים ופרטיים: למשל
            משרדי ממשלה ורשויות מקומיות, אתרי מסחר ואתרי שירותים. יש בהן גם
            פטורים והקלות, בין היתר לעסקים קטנים, והתנאים להם מפורטים בתקנות. אם
            אתם לא בטוחים אם אתם פטורים, שאלו יועץ משפטי.
          </p>
        </section>

        <section id="what-required" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">מה חובה טכנית</h2>
          <p className="mt-3 text-slate-700">
            תקנה 35א מפנה לתקן הישראלי <strong>ת״י 5568</strong> ברמה AA. חלק 1
            של התקן (מהדורת 2023) מבוסס על הנחיות WCAG 2.0 הבינלאומיות, עם
            שינויים לאומיים. בפועל זה כולל, בין היתר:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>טקסט חלופי (alt text)</strong> לכל תמונה אינפורמטיבית.
            </li>
            <li>
              <strong>ניווט במקלדת</strong> — כל פעולה שאפשר לעשות עם עכבר חייבת
              להיות אפשרית עם מקלדת בלבד.
            </li>
            <li>
              <strong>ניגודיות צבעים</strong> של 4.5:1 לטקסט רגיל, 3:1 לטקסט גדול.
            </li>
            <li>
              <strong>כותרות סמנטיות</strong> (תגיות h1 עד h6 לפי ההיררכיה של
              התוכן).
            </li>
            <li>
              <strong>תוויות שדות טופס</strong> (label תואם לכל input, לא רק
              placeholder).
            </li>
            <li>
              <strong>תמיכה בקוראי מסך</strong> (NVDA, JAWS, VoiceOver).
            </li>
            <li>
              <strong>ARIA נכון</strong>: תוויות ותפקידים שמתארים את מה שהרכיב באמת
              עושה.
            </li>
          </ul>
          <p className="mt-3 text-slate-700">
            מכיוון שהתקן מבוסס על WCAG, כלים בינלאומיים כמו axe-core ו-Lighthouse
            רלוונטיים כאן. הם לא בודקים את השינויים הלאומיים שבתקן הישראלי,
            ולכן אינם בדיקת עמידה מלאה בת״י 5568.
          </p>
        </section>

        <section id="overlays" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            ווידג׳טים (&quot;כפתור נגישות&quot;): מה הם לא פותרים
          </h2>
          <p className="mt-3 text-slate-700">
            ווידג׳ט פועל מעל הדף. הוא יכול לשנות גודל טקסט או ניגודיות, אבל הוא לא
            יודע מה מתאר תמונה או מה עושה כפתור בלי תווית, ולכן בעיות כאלה נשארות.
            אם ווידג׳ט מספיק מבחינה משפטית היא שאלה לעורך דין.
          </p>
          <p className="mt-3 text-slate-700">
            בינואר 2025 הגיע ה-FTC האמריקאי להסדר של{" "}
            <strong>מיליון דולר</strong> עם accessiBe, אחת מספקיות הווידג׳טים.
            לפי ה-FTC, הפרסום שלפיו הכלי הופך אתרים לעומדים בתקן היה מטעה.
          </p>
          <p className="mt-3 text-slate-700">
            ב<a
              className="underline"
              href="https://doi.org/10.1145/3663548.3675650"
              target="_blank"
              rel="noopener"
            >
              מחקר משנת 2024
            </a>{" "}
            על משתמשים עיוורים ולקויי ראייה (Makati, Tigwell, Shinohara, כנס
            ASSETS) דווח שחלקם חוו התנגשות בין הווידג׳ט לקורא המסך שלהם, ושעד 42%
            מהמשיבים לסקר הפסיקו להשתמש באתרים עם ווידג׳ט כזה. עוד בנושא:{" "}
            <Link href="/he/tosef-negishut" className="underline">
              מה כפתור נגישות עושה ומה לא
            </Link>
            .
          </p>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            איך לעמוד בתקנה — תהליך שעובד
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li>
              <strong>סריקה אוטומטית ראשונה</strong>: הריצו את axe-core על דף
              הבית ועוד כמה דפים מרכזיים, ותקבלו רשימה של בעיות לפי חומרה. חלקן
              פשוטות (חסר alt, חסרה תווית) וחלקן דורשות עבודה. אפשר להתחיל עכשיו
              ב-<Link href="/he/bdikat-negishut?utm_source=he-takana" className="underline">בדיקת נגישות חינם בעברית</Link>.
            </li>
            <li>
              <strong>תיקון בקוד המקור</strong>: עריכה של תבניות React/Vue/WP,
              לא hack על הפלט. כך הבעיה נפתרת באמת.
            </li>
            <li>
              <strong>CI במקום סריקה חד-פעמית</strong>: הכניסו את axe-core
              ל-pull request pipeline. חוסם merge על רגרסיות. זה החלק הקריטי —
              אתר שממשיך להשתנות יכול לצבור בעיות מחדש.
            </li>
            <li>
              <strong>ביקורת אנושית</strong>: לפי מחקר של Deque משנת 2021, בדיקה
              אוטומטית עם axe תופסת כ-57% מתקלות הנגישות (לפי כמות). את השאר צריך לבדוק אדם, ולרוב יועץ נגישות.
            </li>
            <li>
              <strong>הצהרת נגישות</strong>: פרסמו במקום בולט באתר הצהרה בעברית
              עם פרטים ליצירת קשר בנושא נגישות. מומלץ כדף אינטרנט רגיל ולא
              כ-PDF.
            </li>
            <li>
              <strong>תיעוד</strong>: שמרו את דוחות הסריקה ואת רשימת התיקונים.
              הם מראים מה בדקתם ומתי. מה משקלם בהליך משפטי, שאלו עורך דין.
            </li>
          </ol>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            הצהרת נגישות: מה כדאי לכלול
          </h2>
          <p className="mt-3 text-slate-700">
            לפי תקנה 35ה, ההצהרה מוצגת במקום בולט באתר, לפי הנחיות התקן, וכוללת
            מידע על התאמות הנגישות שבוצעו, פרטי רכז הנגישות ודרכי הקשר איתו (אם
            יש חובה למנות רכז) ופרטים ליצירת קשר כדי להודיע על התאמה חסרה או
            לבקש הנגשה. מי שקיבל פטור טכנולוגי מציין בה את הפטור ואת החלופה.
            עסק שנותן שירות גם במקום פיזי צריך לפרסם באתר גם את התאמות הנגישות
            שם (תקנה 34). הרשימה הבאה רחבה יותר, ויש בה גם המלצות:
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>שם מלא של העסק + כתובת רשמית + טלפון + אימייל.</li>
            <li>תיאור השירות שניתן באתר.</li>
            <li>
              <strong>פרטי רכז או איש קשר לנגישות</strong>: שם, תפקיד, אימייל
              וטלפון. עדיף אדם עם שם ולא רק כתובת כללית.
            </li>
            <li>התקן והרמה שלפיהם הונגש האתר (התקנות מפנות לת״י 5568 ברמה AA).</li>
            <li>תאריך הביקורת האחרונה ושם הבודק (פנימי/חיצוני), אם נערכה ביקורת.</li>
            <li>רשימה של התאמות שבוצעו באתר.</li>
            <li>
              <strong>רשימה של מגבלות ידועות</strong> (עמודים שעוד לא נגישים
              במלואם, דרך חלופית לקבל את המידע ותאריך יעד לתיקון). מומלץ לציין.
            </li>
            <li>ערוץ דיווח על בעיות נגישות (מייל, טופס, טלפון).</li>
            <li>תאריך עדכון אחרון של ההצהרה.</li>
          </ol>
          <p className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            יש לנו{" "}
            <Link href="/statement" className="font-semibold underline">
              מחולל הצהרת נגישות
            </Link>{" "}
            בעברית: חינם, רץ בדפדפן, בלי הרשמה, ומכין טיוטה לבדיקה.
          </p>
        </section>

        <section id="axle" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">איך axle עוזר</h2>
          <p className="mt-3 text-slate-700">
            הנה מה ש-axle נותן בתהליך שבפרק &quot;איך לעמוד בתקנה&quot;:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>GitHub Action</strong> שסורק כל PR — 6 שורות YAML, חסימת
              merge על רגרסיות.
            </li>
            <li>
              <strong>plugin ל-WordPress / Netlify / Cloudflare Pages /
              Vercel</strong>{" "}
              — אם אתם לא על GitHub, תבחרו את צינור הפריסה שלכם.
            </li>
            <li>
              <strong>מחולל הצהרת נגישות בעברית</strong> — מכין טיוטה, רץ בדפדפן,
              בלי הרשמה.
            </li>
            <li>
              <strong>פרסום ההצהרה בכתובת קבועה</strong> (בכל חבילה בתשלום) — עותק
              של ההצהרה מתפרסם ב-
              <code className="mx-1 rounded bg-slate-100 px-1 text-xs">
                axlescan.com/s/&lt;id&gt;
              </code>{" "}
              ואפשר לקשר אליו. זה דף אינטרנט רגיל עם תאריך פרסום: ההצהרה אינה
              חתומה, ואין לה חותמת זמן של צד שלישי. התקנות מדברות על הצהרה באתר
              שלכם, ולכן אל תסתמכו על קישור חיצוני בלבד בלי לבדוק מול יועץ.
            </li>
            <li>
              <strong>דוחות סריקה</strong> — כל הרצה ב-CI מפיקה דוח JSON ו-Markdown
              שאפשר לשמור בארכיון שלכם. אין כרגע dashboard או היסטוריית סריקות
              שאנחנו מנהלים עבורכם.
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/statement"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              ייצור הצהרת נגישות חינם
            </Link>
            <a
              href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci"
              target="_blank"
              rel="noopener"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              התקן GitHub Action
            </a>
            <Link
              href="/"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              ← עמוד הבית
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>הצהרת אחריות:</strong> המדריך הזה נכתב להבהרה טכנית
            למפתחים. הוא <em>אינו</em> ייעוץ משפטי ואינו מחליף יועץ נגישות
            מוסמך. במקרה של חשיפה משפטית קונקרטית, פנו לעורך דין מתמחה בדיני
            נגישות.
          </p>
          <p className="mt-3">
            עודכן: 7 בדצמבר 2026. תגובה על טעויות עובדתיות:{" "}
            <a className="underline" href="mailto:info@axlescan.com">
              info@axlescan.com
            </a>
            .
          </p>
        </footer>
      </article>
    </main>
  );
}
