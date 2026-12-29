import type { Metadata } from "next";
import Link from "next/link";
import FreeScanForm from "../../free-scan/form";
import { HeArticle, type HeFaq } from "../he-article";

export const metadata: Metadata = {
  title: "בדיקת נגישות לאתר וורדפרס: איך בודקים ומתקנים",
  description:
    "איך בודקים נגישות באתר וורדפרס ומה מתקנים קודם: בדיקה חינם לפי WCAG 2.2 AA, תוסף חינמי שרץ בלוח הבקרה, ודוגמאות לתיקונים בערכת נושא, ב-Elementor ובטפסים.",
  keywords: [
    "בדיקת נגישות וורדפרס",
    "נגישות וורדפרס",
    "תוסף נגישות לוורדפרס",
    "בדיקת נגישות לאתר וורדפרס",
    "נגישות אתר וורדפרס",
    "Elementor נגישות",
    "WCAG וורדפרס",
  ],
  openGraph: {
    title: "בדיקת נגישות לאתר וורדפרס: איך בודקים ומתקנים",
    description:
      "בדיקה חינם, תוסף חינמי ודוגמאות לתיקונים נפוצים באתרי וורדפרס.",
    type: "article",
    locale: "he_IL",
  },
  alternates: { canonical: "/he/nagishut-wordpress" },
};

const WP_PLUGIN = "https://wordpress.org/plugins/asafamos-accessibility-scanner/";

const FAQ: HeFaq[] = [
  {
    q: "האם התוסף משנה משהו באתר שלי?",
    a: "לא. התוסף רץ בלוח הבקרה בלבד: הוא טוען את הדף בחלון נסתר בדפדפן שלכם ומריץ עליו בדיקה. הוא לא מוסיף קוד, סקריפט או כפתור לאתר הציבורי, והמבקרים לא רואים שום שינוי.",
  },
  {
    q: "האם התוסף שולח מידע החוצה?",
    a: "כברירת מחדל לא. הבדיקה רצה כולה בדפדפן שלכם. שני דברים שולחים מידע ורק אם בוחרים בהם: כפתור \"Generate AI fix\", שנשלח רק בלחיצה ומעביר אלמנט אחד מהדף לשירות שלנו, והסריקה היומית האופציונלית, שכבויה כברירת מחדל. הפרטים המלאים כתובים בעמוד התוסף ב-WordPress.org.",
  },
  {
    q: "האם זה עובד עם Elementor, וו-קומרס וערכות נושא מוכנות?",
    a: "כן. הבדיקה רצה על הדף כפי שהוא מוצג בדפדפן, ולכן לא משנה אם הוא נבנה בעורך הבלוקים, ב-Elementor או בתבנית מוכנה. היא כן מוצאת רק בעיות שאפשר לזהות אוטומטית.",
  },
  {
    q: "האם בדיקה אוטומטית מספיקה כדי לעמוד בתקן?",
    a: "לא. לפי מחקר של Deque משנת 2021, בדיקה אוטומטית תופסת בממוצע כ-57% מתקלות הנגישות (לפי כמות). את השאר, למשל האם טקסט חלופי באמת מתאר את התמונה או האם הניווט הגיוני לקורא מסך, אפשר לבדוק רק בעיניים ובידיים. הבדיקה אינה ייעוץ משפטי ואינה אישור תאימות.",
  },
];

export default function NagishutWordpressPage() {
  const siteEnabled = Boolean(process.env.POLAR_PRODUCT_ID_SITE);

  return (
    <HeArticle
      eyebrow="וורדפרס · WCAG 2.2 AA · חינם"
      title="בדיקת נגישות לאתר וורדפרס: איך בודקים ומתקנים"
      intro={
        <p>
          אתר וורדפרס הוא שילוב של ערכת נושא, תוספים ותוכן, ובעיית נגישות יכולה
          להגיע מכל אחד מהם. אפשר לקבל תמונה ראשונה בכמה דקות, ולתקן חלק גדול
          ממה שנמצא בלי לכתוב קוד.
        </p>
      }
      faq={FAQ}
      updated="דצמבר 2026"
    >
      <div className="mt-8 rounded-lg border border-emerald-200 bg-white p-6 shadow-sm">
        <FreeScanForm locale="he" source="free-scan-he-wp" />
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          שלוש דרכים לבדוק אתר וורדפרס
        </h2>
        <ol className="mt-4 list-decimal space-y-3 ps-6 text-slate-700">
          <li>
            <strong>בדיקה מהירה בדף הזה.</strong> מכניסים כתובת ומקבלים דוח על
            הדף שבה, לפי חומרה. לא צריך להתקין כלום, אבל האתר צריך להיות פתוח לציבור.
          </li>
          <li>
            <strong>התוסף החינמי.</strong>{" "}
            <a
              href={WP_PLUGIN}
              target="_blank"
              rel="noopener"
              className="underline"
            >
              AsafAmos WCAG Accessibility Checker
            </a>{" "}
            רץ מתוך לוח הבקרה. מכיוון שהבדיקה מתבצעת בדפדפן שלכם, היא עובדת גם
            על אתר בסביבת בדיקות, על אתר מקומי ועל אתר מוגן בסיסמה, שבהם הבדיקה
            בדף הזה לא יכולה להגיע.
          </li>
          <li>
            <strong>בדיקה ידנית.</strong> כמה דקות עם מקלדת וקורא מסך מגלות מה
            שכלי אוטומטי לא רואה. יש לנו{" "}
            <Link href="/he/bdikat-negishut-yadanit" className="underline">
              מדריך קצר לבדיקה ידנית
            </Link>
            .
          </li>
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          איפה כדאי לחפש בעיות באתר וורדפרס
        </h2>
        <ul className="mt-4 list-disc space-y-3 ps-6 text-slate-700">
          <li>
            <strong>ערכת הנושא.</strong> צבעים עם ניגודיות נמוכה, מסגרת פוקוס
            שנעלמת, תפריטים שאי אפשר לפתוח במקלדת. ערכה שמסומנת ב-
            <em>accessibility-ready</em> במאגר של וורדפרס היא נקודת פתיחה טובה,
            אבל לא מבטיחה שהאתר שלכם נקי.
          </li>
          <li>
            <strong>בונה העמודים.</strong> שדות טפסים, כפתורים בלי טקסט, וכותרות
            שנבחרו לפי הגודל שלהן ולא לפי המבנה של הדף.
          </li>
          <li>
            <strong>תוספים.</strong> טפסי יצירת קשר, סליידרים, חלונות קופצים
            ובוחרי עוגיות. כל אחד מהם מוסיף רכיבים שהערכה לא ידעה עליהם.
          </li>
          <li>
            <strong>התוכן.</strong> תמונות בלי טקסט חלופי וקישורים שנקראים
            &quot;לחצו כאן&quot;. את זה מתקנים בעורך, בלי מפתח.
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          דוגמאות לתיקונים שהבדיקה מוצאת
        </h2>
        <p className="mt-3 text-slate-700">
          אלה סוגי ממצאים אופייניים, והתיקון שלהם בדרך כלל קצר:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-start text-sm text-slate-700">
            <caption className="sr-only">
              ממצאים נפוצים ואיך מתקנים אותם
            </caption>
            <thead>
              <tr className="border-b border-slate-300 bg-white">
                <th scope="col" className="p-3 text-start font-semibold text-slate-900">
                  הממצא
                </th>
                <th scope="col" className="p-3 text-start font-semibold text-slate-900">
                  איך מתקנים
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200">
                <td className="p-3">
                  טקסט בשדה טופס באפור בהיר, למשל <bdi>#7a7a7a</bdi> על רקע לבן
                  (ניגודיות 4.29:1, והמינימום הוא 4.5:1)
                </td>
                <td className="p-3">
                  להכהות את צבע הטקסט, למשל ל-<bdi>#767676</bdi> או כהה יותר.
                  ב-Elementor: Style ← Field ← Text Color
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-3">
                  נקודות הניווט של סליידר קטנות מ-24×24 פיקסלים (WCAG 2.2,
                  קריטריון 2.5.8)
                </td>
                <td className="p-3">
                  להגדיל אותן או להגדיל את הרווח ביניהן בהגדרות הסליידר
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-3">
                  קישור בצבע בהיר על רקע צבעוני (ניגודיות נמוכה)
                </td>
                <td className="p-3">
                  לשנות את צבע הקישור או הרקע, ולבדוק גם את מצב ה-hover
                </td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-3">תמונה בלי טקסט חלופי</td>
                <td className="p-3">
                  להוסיף טקסט חלופי בספריית המדיה. לתמונה דקורטיבית משאירים אותו
                  ריק
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">ואחרי התיקונים?</h2>
        <ul className="mt-4 list-disc space-y-3 ps-6 text-slate-700">
          <li>
            <strong>הצהרת נגישות.</strong> אתר שנותן שירות לציבור בישראל אמור
            לכלול הצהרת נגישות (יש פטורים). יש לנו{" "}
            <Link href="/statement?utm_source=he-wp-page" className="underline">
              מחולל חינמי בעברית
            </Link>{" "}
            שמכין טיוטה. כדאי לוודא מול יועץ משפטי מה חל עליכם.
          </li>
          <li>
            <strong>מדריך התקנות.</strong> סקירה של מה שצריך לדעת:{" "}
            <Link href="/he/takana-35" className="underline">
              מדריך תקנה 35 לנגישות אתרים
            </Link>
            .
          </li>
          {siteEnabled ? (
            <li>
              <strong>הצעת תיקון לכל בעיה.</strong> במסלול{" "}
              <Link
                href="/pricing?utm_source=he-wp-page"
                className="underline"
              >
                Site ($19 לחודש)
              </Link>{" "}
              כפתור &quot;Generate AI fix&quot; בתוסף מציע שינוי קוד לכל ממצא,
              בלי מפתח משלכם. ההצעה היא טיוטה: בודקים אותה לפני שמיישמים.
            </li>
          ) : null}
        </ul>
      </section>
    </HeArticle>
  );
}
