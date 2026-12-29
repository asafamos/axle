import type { Metadata } from "next";
import Link from "next/link";
import FreeScanForm from "../../free-scan/form";
import { HeArticle, type HeFaq } from "../he-article";

export const metadata: Metadata = {
  title: "תוסף נגישות לאתר: מה הוא עושה ומה לא",
  description:
    "מה כפתור נגישות באתר נותן למבקרים, מה הוא לא יכול לתקן בקוד, ומה כן עושה את ההבדל: בדיקה, תיקון במקור והצהרת נגישות. בלי הבטחות מוגזמות.",
  keywords: [
    "תוסף נגישות",
    "תוסף נגישות לאתר",
    "כפתור נגישות",
    "כפתור נגישות לאתר",
    "תוסף נגישות לוורדפרס",
    "overlay נגישות",
    "נגישות אתרים",
  ],
  openGraph: {
    title: "תוסף נגישות לאתר: מה הוא עושה ומה לא",
    description:
      "מה כפתור נגישות נותן, מה הוא לא מתקן, ומה כן עושה את ההבדל.",
    type: "article",
    locale: "he_IL",
  },
  alternates: { canonical: "/he/tosef-negishut" },
};

const FAQ: HeFaq[] = [
  {
    q: "האם כדאי להסיר כפתור נגישות שכבר מותקן?",
    a: "לא חייבים. הכפתור יכול לתת למבקרים התאמות נוחות, כמו הגדלת טקסט או שינוי ניגודיות. השאלה החשובה היא אם הוא מחליף תיקון של האתר עצמו, והתשובה היא שלא. כדאי לבדוק את האתר ולתקן את מה שנמצא, ואז להחליט אם לשמור גם את הכפתור.",
  },
  {
    q: "האם כפתור נגישות מספיק כדי לעמוד בדרישות?",
    a: "זו שאלה לייעוץ משפטי, ואנחנו לא נותנים ייעוץ כזה. מה שאפשר לומר הוא שכפתור לא משנה את הקוד של האתר, ולכן בעיות כמו טקסט חלופי חסר, שדות בלי תווית או תפריט שאי אפשר להפעיל במקלדת נשארות כמו שהן.",
  },
  {
    q: "האם axle מוכרת כפתור נגישות?",
    a: "לא. הסורק והתוסף שלנו בודקים ומציעים תיקונים, ולא מוסיפים לאתר שלכם שום קוד או כפתור.",
  },
  {
    q: "האם בדיקה אוטומטית תופסת הכול?",
    a: "לא. לפי מחקר של Deque משנת 2021, בדיקה אוטומטית תופסת בממוצע כ-57% מתקלות הנגישות (לפי כמות), והשאר דורש בדיקה אנושית. הבדיקה כאן היא נקודת פתיחה ולא אישור תאימות.",
  },
];

export default function TosefNegishutPage() {
  return (
    <HeArticle
      eyebrow="תוסף נגישות · כפתור נגישות · overlay"
      title="תוסף נגישות לאתר: מה הוא עושה ומה לא"
      intro={
        <p>
          רוב מי שמחפש &quot;תוסף נגישות&quot; מתכוון לכפתור שצף בפינת האתר
          ופותח תפריט של התאמות. זה כלי שימושי לחלק מהמבקרים, אבל הוא לא מתקן את
          הבעיות שמתחת. הנה ההבדל, בלי הגזמות לשום כיוון.
        </p>
      }
      faq={FAQ}
      updated="דצמבר 2026"
    >
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          מה כפתור נגישות נותן
        </h2>
        <p className="mt-3 text-slate-700">
          בדרך כלל התפריט מאפשר למבקר להגדיל טקסט, לשנות ניגודיות, להדגיש
          קישורים או לעצור אנימציות. עבור מי שמעדיף את ההתאמות האלה זה נוח, והוא
          לא דורש מכם לשנות את האתר.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          מה הוא לא יכול לעשות
        </h2>
        <p className="mt-3 text-slate-700">
          הכפתור פועל מעל הדף ולא בתוכו, ולכן הוא לא יודע מה האתר שלכם אמור
          לעשות. כלי אוטומטי שמזריק קוד לדף לא יכול לדעת מה מתאר תמונה, מה
          מטרת כפתור שאין עליו טקסט, או באיזה סדר נכון לעבור בין חלקי הדף.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-start text-sm text-slate-700">
            <caption className="sr-only">
              השוואה בין כפתור נגישות לבין תיקון במקור
            </caption>
            <thead>
              <tr className="border-b border-slate-300 bg-white">
                <th scope="col" className="p-3 text-start font-semibold text-slate-900">
                  בעיה
                </th>
                <th scope="col" className="p-3 text-start font-semibold text-slate-900">
                  כפתור נגישות
                </th>
                <th scope="col" className="p-3 text-start font-semibold text-slate-900">
                  תיקון במקור
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200">
                <th scope="row" className="p-3 text-start font-normal">
                  תמונה בלי טקסט חלופי
                </th>
                <td className="p-3">לא יודע מה בתמונה</td>
                <td className="p-3">מוסיפים טקסט חלופי בעורך</td>
              </tr>
              <tr className="border-b border-slate-200">
                <th scope="row" className="p-3 text-start font-normal">
                  שדה טופס בלי תווית
                </th>
                <td className="p-3">לא מתקן את הטופס עצמו</td>
                <td className="p-3">מוסיפים תווית מקושרת לשדה</td>
              </tr>
              <tr className="border-b border-slate-200">
                <th scope="row" className="p-3 text-start font-normal">
                  תפריט שלא נפתח במקלדת
                </th>
                <td className="p-3">לא משנה את הקוד של התפריט</td>
                <td className="p-3">מתקנים את הרכיב או מחליפים אותו</td>
              </tr>
              <tr className="border-b border-slate-200">
                <th scope="row" className="p-3 text-start font-normal">
                  ניגודיות נמוכה בעיצוב
                </th>
                <td className="p-3">המבקר יכול לבחור ניגודיות גבוהה</td>
                <td className="p-3">משנים את הצבעים בעיצוב עצמו</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 rounded-lg border-s-4 border-amber-400 bg-amber-50 p-5">
        <h3 className="font-semibold text-amber-900">למה מדברים על זה</h3>
        <p className="mt-2 text-sm text-amber-900">
          בינואר 2025 הגיעה ועדת הסחר הפדרלית האמריקאית (FTC) להסדר של מיליון דולר עם
          חברת accessiBe, אחת מיצרניות הכפתורים הגדולות. לפי ה-FTC, הפרסום של
          החברה על כך שהכלי שלה הופך אתרים לעומדים בתקן היה מטעה. זה לא אומר
          שכל כפתור כזה חסר ערך, אלא שכדאי לא להאמין להבטחה שכפתור לבדו פותר
          את הבעיה.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          מה כן עושה את ההבדל
        </h2>
        <ol className="mt-4 list-decimal space-y-3 ps-6 text-slate-700">
          <li>
            <strong>בודקים.</strong> בדיקה אוטומטית מראה, לפי חומרה, את הבעיות
            שאפשר לזהות אוטומטית. אפשר להריץ אותה כאן בחינם, על דף אחד בכל פעם:
          </li>
        </ol>
        <div className="mt-4 rounded-lg border border-emerald-200 bg-white p-6 shadow-sm">
          <FreeScanForm locale="he" source="free-scan-he-toolbar" />
        </div>
        <ol start={2} className="mt-6 list-decimal space-y-3 ps-6 text-slate-700">
          <li>
            <strong>מתקנים במקור.</strong> בערכה, בעורך, בטפסים ובתוספים. אם
            האתר בוורדפרס, ראו{" "}
            <Link href="/he/nagishut-wordpress" className="underline">
              בדיקת נגישות לאתר וורדפרס
            </Link>
            .
          </li>
          <li>
            <strong>בודקים ידנית.</strong> מקלדת, זום וקורא מסך חושפים מה
            שכלי אוטומטי מחמיץ:{" "}
            <Link href="/he/bdikat-negishut-yadanit" className="underline">
              מדריך לבדיקה ידנית
            </Link>
            .
          </li>
          <li>
            <strong>מפרסמים הצהרת נגישות.</strong>{" "}
            <Link href="/statement?utm_source=he-toolbar-page" className="underline">
              מחולל חינמי בעברית
            </Link>
            , ו
            <Link href="/he/takana-35" className="underline">
              מדריך התקנות
            </Link>
            . מה חל עליכם ומה מספיק הוא עניין לייעוץ משפטי.
          </li>
        </ol>
      </section>
    </HeArticle>
  );
}
