<!-- gitnexus:start -->
# GitNexus — Code Intelligence

This project is indexed by GitNexus as **background-ui-pro** (8188 symbols, 14586 relationships, 203 execution flows). Use the GitNexus MCP tools to understand code, assess impact, and navigate safely.

> If any GitNexus tool warns the index is stale, run `npx gitnexus analyze` in terminal first.

## Always Do

- **MUST run impact analysis before editing any symbol.** Before modifying a function, class, or method, run `gitnexus_impact({target: "symbolName", direction: "upstream"})` and report the blast radius (direct callers, affected processes, risk level) to the user.
- **MUST run `gitnexus_detect_changes()` before committing** to verify your changes only affect expected symbols and execution flows.
- **MUST warn the user** if impact analysis returns HIGH or CRITICAL risk before proceeding with edits.
- When exploring unfamiliar code, use `gitnexus_query({query: "concept"})` to find execution flows instead of grepping. It returns process-grouped results ranked by relevance.
- When you need full context on a specific symbol — callers, callees, which execution flows it participates in — use `gitnexus_context({name: "symbolName"})`.

## Never Do

- NEVER edit a function, class, or method without first running `gitnexus_impact` on it.
- NEVER ignore HIGH or CRITICAL risk warnings from impact analysis.
- NEVER rename symbols with find-and-replace — use `gitnexus_rename` which understands the call graph.
- NEVER commit changes without running `gitnexus_detect_changes()` to check affected scope.

## Resources

| Resource | Use for |
|----------|---------|
| `gitnexus://repo/background-ui-pro/context` | Codebase overview, check index freshness |
| `gitnexus://repo/background-ui-pro/clusters` | All functional areas |
| `gitnexus://repo/background-ui-pro/processes` | All execution flows |
| `gitnexus://repo/background-ui-pro/process/{name}` | Step-by-step execution trace |

## CLI

| Task | Read this skill file |
|------|---------------------|
| Understand architecture / "How does X work?" | `.claude/skills/gitnexus/gitnexus-exploring/SKILL.md` |
| Blast radius / "What breaks if I change X?" | `.claude/skills/gitnexus/gitnexus-impact-analysis/SKILL.md` |
| Trace bugs / "Why is X failing?" | `.claude/skills/gitnexus/gitnexus-debugging/SKILL.md` |
| Rename / extract / split / refactor | `.claude/skills/gitnexus/gitnexus-refactoring/SKILL.md` |
| Tools, resources, schema reference | `.claude/skills/gitnexus/gitnexus-guide/SKILL.md` |
| Index, status, clean, wiki CLI commands | `.claude/skills/gitnexus/gitnexus-cli/SKILL.md` |

<!-- gitnexus:end -->

# Agent Guide: Background UI Pro

## מהות התכנית

מטרת הפרויקט היא לבנות מאגר רכיבי UI/Animation נוח לניווט, בדיקה ושימוש חוזר. המאגר מיועד לשמש גם אדם וגם סוכן חכם שבונה אתרים מתוך רכיבים מוכנים.

המאגר אינו מוגבל לרקעים או ל-ReactBits. הוא צריך להיות בנוי להרחבה עתידית עם סוגי אלמנטים נוספים, לדוגמה:

- Backgrounds
- Animations
- Text Animations
- Components
- Cards
- Galleries
- Buttons
- Sidebars
- Navigation
- Forms
- Layouts
- Sections
- Effects
- Any future UI element category

כל הרחבה עתידית צריכה להשתלב באותו מבנה: מקור, קטגוריה, metadata, preview, controls, בדיקת תקינות ותיעוד שימוש.

## עקרונות עבודה

1. המאגר צריך להיות ברור לסוכן.
   כל רכיב חייב להיות מתואר בצורה שמאפשרת להבין מתי להשתמש בו, באיזה הקשר, מה התלויות שלו, ומה מגבלותיו.

2. כל רכיב חייב להיות ניתן לבדיקה.
   אין להוסיף רכיב רק כקובץ קוד. לכל רכיב צריך להיות preview פעיל שמציג אותו במצב שימוש סביר.

3. כל רכיב חייב להיות רשום ב-registry מרכזי.
   ה-registry הוא מקור האמת של הקטלוג. ממנו הדשבורד, הבדיקות והסוכן לומדים אילו רכיבים קיימים.

4. כל רכיב צריך להיות ממויין לפי קטגוריה ו-tags.
   המיון צריך לשרת בחירה עתידית של רכיבים לפי צורך: hero background, cursor effect, pricing card, sidebar, CTA button, gallery, dashboard widget וכו'.

5. אין לבנות פתרון חד פעמי.
   כל קוד חדש צריך להקל על הוספת רכיבים נוספים בעתיד ממקורות חדשים.

## מבנה מומלץ

המבנה המדויק יכול להשתנות לפי הפריימוורק שייבחר, אבל ההפרדה הלוגית צריכה להישמר:

```txt
src/
  app/
    App.tsx
    routes/
  catalog/
    registry.ts
    categories.ts
    types.ts
  components/
    dashboard/
    preview/
    controls/
    health/
  library/
    backgrounds/
    animations/
    text-animations/
    components/
    cards/
    galleries/
    buttons/
    sidebars/
    navigation/
    forms/
    layouts/
    sections/
    effects/
  previews/
    backgrounds/
    animations/
    text-animations/
    components/
    cards/
    galleries/
    buttons/
    sidebars/
  tests/
```

## חוזה רישום רכיב

כל רכיב במאגר צריך לקבל רשומה ב-registry. רשומה טיפוסית צריכה לכלול:

```ts
type CatalogItem = {
  id: string;
  name: string;
  category: string;
  source: {
    label: string;
    url?: string;
    localPath?: string;
  };
  tags: string[];
  useCases: string[];
  dependencies: string[];
  status: "ready" | "missing-demo" | "missing-dependency" | "render-error" | "needs-review";
  component: React.ComponentType<any>;
  preview: React.ComponentType<any>;
  controls?: ControlDefinition[];
  notes?: string;
};
```

שדות חשובים לסוכן:

- `tags`: תיאור פונקציונלי ועיצובי, לדוגמה `hero`, `interactive`, `dark`, `glass`, `pricing`, `sidebar`, `cta`.
- `useCases`: מתי כדאי להשתמש ברכיב.
- `dependencies`: ספריות שצריך להתקין או תנאי סביבה.
- `notes`: מגבלות, התאמות, בעיות ידועות או הנחיות שימוש.

## Preview ו-controls

לכל רכיב צריך להיות preview ייעודי שמדגים שימוש אמיתי.

דוגמאות controls לפי סוג:

- Backgrounds: צבעים, מהירות, צפיפות, opacity, interaction on/off.
- Text Animations: טקסט, מהירות, delay, trigger, font size.
- Cards: תוכן, תמונה, hover mode, glow, tilt, radius.
- Galleries: מספר פריטים, autoplay, spacing, direction.
- Buttons: variant, size, icon, loading, disabled, intent.
- Sidebars: collapsed state, active item, width, placement, theme.
- Forms: validation state, disabled state, field count, layout.

אין צורך להוסיף controls מלאכותיים. יש להוסיף רק פקדים שמאפשרים לבדוק את ההתנהגות המרכזית של הרכיב.

## מערכת בדיקות והתראות

המאגר צריך לכלול בדיקות בסיסיות שלא מסבכות את הפיתוח:

1. Error Boundary סביב כל preview.
   אם רכיב קורס בזמן render, הדשבורד מציג התראה במקום להפיל את כל האפליקציה.

2. Health status בדשבורד.
   הדשבורד מציג לכל רכיב סטטוס ברור: ready, render error, missing demo, missing dependency, needs review.

3. בדיקת Playwright כללית.
   הבדיקה עוברת על כל הרכיבים הרשומים, פותחת את preview שלהם, בודקת שאין console errors, מוודאת שקיים preview container גלוי, ומדווחת אילו רכיבים נכשלו.

4. בדיקת metadata.
   רכיב ללא category, preview, source או tags צריך להופיע כבעיה בדשבורד.

אין צורך בשלב ראשון בבדיקות screenshot מתקדמות או השוואות ויזואליות קשיחות, אלא אם יתבקש במפורש.

## תהליך הוספת רכיבים חדשים

כאשר המשתמש מספק מקורות חדשים, יש לפעול כך:

1. לקרוא את המקורות והתיעוד.
2. לזהות את סוגי הרכיבים והקטגוריות המתאימות.
3. לבדוק dependencies נדרשות.
4. להוסיף או לעדכן category אם הסוג חדש.
5. לייבא את הקוד לתיקיית `library` המתאימה.
6. ליצור preview עם controls רלוונטיים.
7. לרשום את הרכיב ב-registry.
8. להריץ build/test.
9. להריץ בדיקת preview אוטומטית.
10. לסמן סטטוס בדשבורד ולתעד notes אם יש מגבלה.

## תכנית היישום הנוכחית

מקור התחלתי:

- `local-backgrounds/animation-sources.md`
- `local-backgrounds/DatalinesWithGrid.tsx`
- `local-backgrounds/Hexagons.tsx`
- `local-backgrounds/HolographicTerrain.tsx`

הקובץ `animation-sources.md` מכיל 110 פריטים. שלושה מהם ציינו במקור שאין להם slug זמין, ולכן הם לא רשומים בקטלוג הפעיל עד שיסופק להם מקור תקין:

- `ghost-cursor-studio`
- `strands-new`
- `border-glow-new`

הקטלוג הפעיל מכיל 107 רכיבים:

- 18 Backgrounds
- 30 Animations
- 23 Text Animations
- 20 Components
- 10 Cards
- 6 Galleries

היישום צריך להתחיל בשלד מאגר כללי, ולאחר מכן לייבא רכיבים בקבוצות.

סדר עבודה מומלץ:

1. הקמת אפליקציית קטלוג, registry, dashboard, preview shell ו-Error Boundary.
2. הוספת categories כלליות ויכולת הרחבה לקטגוריות עתידיות.
3. ייבוא שלושת הרקעים המקומיים ובדיקתם ידנית ואוטומטית.
4. הוספת בדיקת Playwright בסיסית לכל preview רשום.
5. ייבוא Backgrounds מ-ReactBits.
6. ייבוא Cards ו-Components.
7. ייבוא Text Animations.
8. ייבוא Galleries.
9. ייבוא Animations אינטראקטיביות כמו cursors/trails/click effects.
10. סיכום סטטוסים, רכיבים תקינים, רכיבים שדורשים review, ותלויות חסרות.

## סטטוס ייבוא נוכחי

נכון לסבב היישום הנוכחי:

- שלושת הרקעים המקומיים יובאו כקוד מקור פעיל עם previews ו-controls.
- קוד ReactBits יובא מהמקור הרשמי `DavidHDev/react-bits`, מתוך `src/ts-default`.
- רכיבי ReactBits נשמרים תחת `src/library/reactbits`.
- כל קובץ ReactBits מסומן כ-vendor code עם `@ts-nocheck`, כדי שטיפוסי הספרייה החיצונית לא ישברו את הטיפוס הקשיח של הקטלוג עצמו.
- ה-registry, הדשבורד, ה-preview harness והבדיקות נשארים תחת TypeScript strict.
- נכסי 3D ציבוריים הדרושים ל-FluidGlass נשמרים תחת `public/assets/3d`.
- קבצי GLB/PNG מקומיים הדרושים ל-Lanyard ו-ModelViewer מנוהלים כנכסי Vite.

סטטוס הרכיבים:

- 107 רכיבים רשומים בקטלוג הפעיל.
- כל 107 הרכיבים מחוברים ל-preview פעיל עם controls.
- אין פריטי `missing-demo` ב-registry הפעיל.

כאשר יתווסף מקור חדש עבור אחד משלושת הפריטים שהוסרו, יש להוסיף אותו ל-`src/previews/reactbits/ReactBitsPreview.tsx` או לקטגוריה המתאימה החדשה, ואז לעדכן את ה-registry.

## כלל עבודה עם קוד חיצוני

כאשר מייבאים ספריית רכיבי copy-paste חיצונית:

1. לשמור את קוד המקור בתיקיית vendor ייעודית תחת `src/library`.
2. לא לשנות את קוד המקור החיצוני מעבר להתאמות הכרחיות להרצה.
3. לבנות wrapper מקומי תחת `src/previews` שמגדיר props מדגמיים, stage, ומסגרת בדיקה.
4. לסמן `ready` רק רכיב שעובר build ובדיקת preview אוטומטית.
5. אם רכיב דורש נכסים ציבוריים, לשמור אותם תחת `public/assets` או לייבא אותם כנכסי Vite.
6. אם רכיב דורש dependency חדשה, להתקין אותה ולתעד אותה ב-registry או ב-notes.

## סטנדרט איכות לפני סיום סבב

לפני שמסיימים סבב עבודה, יש לוודא:

- כל רכיב שיובא מופיע בדשבורד.
- לכל רכיב יש preview גלוי.
- כל preview עטוף ב-Error Boundary.
- אין שגיאות build.
- בדיקת Playwright הכללית עברה או מדווחת כשלון ברור לפי רכיב.
- רכיבים שלא הושלמו לא מסומנים כ-ready.
- קטגוריות ו-tags נשארים עקביים ונוחים לסוכן.

## הנחיות חשובות לסוכן

- לא להניח שרכיב עובד רק כי הקוד הועתק. צריך להריץ ולבדוק.
- לא לערבב רכיבים מקטגוריות שונות בתיקיות לא מתאימות.
- לא להוסיף dependency כבדה בלי סיבה ברורה.
- לא לשבור מבנה קיים כדי להוסיף רכיב חדש.
- להעדיף פתרון registry גמיש על פני hardcoding של רשימות בתצוגה.
- כאשר מקור חיצוני חסר או קישור לא מספק קוד, לסמן את הרכיב כ-needs-review ולא להציגו כ-ready.
- לשמור על התאמה עתידית לכפתורים, סיידברים, טפסים, ניווט ורכיבי layout נוספים.
