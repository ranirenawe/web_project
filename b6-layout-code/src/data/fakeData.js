// Fake data for the layout stage (no server yet).
// All names, companies and numbers are invented. There is no identifying
// data about students: supply records are anonymous counts only.

export const departments = [
  { id: 'sw', name: 'הנדסת תוכנה' },
  { id: 'ee', name: 'הנדסת חשמל ואלקטרוניקה' },
  { id: 'me', name: 'הנדסת מכונות' },
  { id: 'ie', name: 'הנדסת תעשייה וניהול' },
  { id: 'bio', name: 'הנדסת ביוטכנולוגיה' },
  { id: 'is', name: 'מערכות מידע' },
];

// Unified field list: every sub-field maps to a main department and secondary ones.
export const fields = [
  { id: 'embedded', name: 'מערכות משובצות', main: 'ee', secondary: ['sw'] },
  { id: 'web', name: 'פיתוח Web', main: 'sw', secondary: ['is'] },
  { id: 'data', name: 'נתונים ו-AI', main: 'sw', secondary: ['is', 'ie'] },
  { id: 'power', name: 'מערכות הספק', main: 'ee', secondary: [] },
  { id: 'mech-design', name: 'תכנון מכני', main: 'me', secondary: [] },
  { id: 'robotics', name: 'רובוטיקה ואוטומציה', main: 'me', secondary: ['ee', 'sw'] },
  { id: 'ops', name: 'תפעול ולוגיסטיקה', main: 'ie', secondary: [] },
  { id: 'quality', name: 'הבטחת איכות', main: 'ie', secondary: ['me', 'bio'] },
  { id: 'bioproc', name: 'תהליכים ביולוגיים', main: 'bio', secondary: [] },
];

export const offerTypes = ['פרויקט גמר', 'פרויקט מחקרי', 'סטאז׳', 'משרה לבוגרים', 'משרה לסטודנטים'];

export const statuses = {
  draft: { label: 'טיוטה', color: 'bg-slate-100 text-slate-600' },
  pending: { label: 'ממתין לאישור', color: 'bg-amber-100 text-amber-800' },
  active: { label: 'פעיל', color: 'bg-emerald-100 text-emerald-800' },
  assigned: { label: 'שובץ', color: 'bg-sky-100 text-sky-800' },
  done: { label: 'הושלם', color: 'bg-violet-100 text-violet-800' },
  archived: { label: 'ארכיון', color: 'bg-slate-200 text-slate-600' },
};

export const referralStatuses = {
  sent: { label: 'נשלחה', color: 'bg-slate-100 text-slate-700' },
  seen: { label: 'נצפתה', color: 'bg-sky-100 text-sky-800' },
  accepted: { label: 'אושרה', color: 'bg-emerald-100 text-emerald-800' },
  rejected: { label: 'נדחתה', color: 'bg-rose-100 text-rose-800' },
  later: { label: 'לא רלוונטי כרגע', color: 'bg-amber-100 text-amber-800' },
};

export const companies = [
  { id: 'c1', name: 'גליל אוטומציה', region: 'כרמיאל', distanceKm: 4, owner: 'סמדר גולן',
    involvement: { tours: true, jobFairs: true, lectures: false, interns: true }, tourDepartments: ['ee', 'sw', 'me'] },
  { id: 'c2', name: 'טכנו-פלסט', region: 'תפן', distanceKm: 12, owner: 'אורי לוי',
    involvement: { tours: true, jobFairs: false, lectures: true, interns: true }, tourDepartments: ['me', 'ie'] },
  { id: 'c3', name: 'אגרו-סנס', region: 'עכו', distanceKm: 22, owner: 'סמדר גולן',
    involvement: { tours: false, jobFairs: true, lectures: false, interns: true }, tourDepartments: [] },
  { id: 'c4', name: 'נובה מדיקל', region: 'יקנעם', distanceKm: 45, owner: 'מירב כהן',
    involvement: { tours: true, jobFairs: true, lectures: true, interns: false }, tourDepartments: ['bio', 'ee'] },
  { id: 'c5', name: 'מערכות צפון', region: 'חיפה', distanceKm: 38, owner: 'רכז הקריירה',
    involvement: { tours: false, jobFairs: true, lectures: false, interns: true }, tourDepartments: [] },
];

export const involvementLabels = {
  tours: 'מוכנים לארח סיור סטודנטים',
  jobFairs: 'השתתפות בימי תעסוקה',
  lectures: 'הרצאה או וובינר במכללה',
  interns: 'קליטת סטאז\'רים ופרויקטים',
};

// The employer who is logged in on the employer screens.
export const employerUser = { name: 'דנה אברהם', role: 'משאבי אנוש', companyId: 'c1' };

// College events shown to employers (job fairs, open days, tours).
export const events = [
  { id: 'e1', title: 'יום תעסוקה: תוכנה, חשמל ותעשייה וניהול', date: '14.01.2027' },
  { id: 'e2', title: 'יום פתוח למעסיקים: הצגת פרויקטי גמר', date: '03.02.2027' },
  { id: 'e3', title: 'כנס תעשייה אזורי – גליל', date: '17.03.2027' },
];

// Staff can issue a personal user to a company. Open registration is not allowed.
export const invitations = [
  { id: 'i1', company: 'ביו-גליל', email: 'hr@bio-galil.example', by: 'סמדר גולן', date: '11.12.2026', status: 'נשלחה' },
];

export const currentUser = {
  name: 'סמדר גולן',
  role: 'רכזת סטאז׳ ופרויקטים',
  departmentId: 'ee',
};

export const offers = [
  { id: 'o1', title: 'פיתוח תוכנה למערכת בקרה', companyId: 'c1', type: 'פרויקט גמר', fieldIds: ['embedded', 'robotics'], departmentIds: ['ee', 'sw'], students: 2, paid: 'כן', status: 'active', source: 'רכז', updated: '28.11.2026' },
  { id: 'o2', title: 'תכנון מעגלי הספק לקו ייצור', companyId: 'c2', type: 'סטאז׳', fieldIds: ['power'], departmentIds: ['ee'], students: 1, paid: 'לפי הסכם', status: 'pending', source: 'מעסיק', updated: '01.12.2026' },
  { id: 'o3', title: 'מערכת IoT לחקלאות מדייקת', companyId: 'c3', type: 'פרויקט גמר', fieldIds: ['embedded', 'data'], departmentIds: ['ee', 'sw'], students: 3, paid: 'לא', status: 'active', source: 'מעסיק', updated: '25.11.2026' },
  { id: 'o4', title: 'בדיקות חומרה למכשור רפואי', companyId: 'c4', type: 'משרה לבוגרים', fieldIds: ['quality', 'embedded'], departmentIds: ['ee'], students: 1, paid: 'כן', status: 'pending', source: 'מעסיק', updated: '02.12.2026' },
  { id: 'o5', title: 'דשבורד ניטור קו ייצור', companyId: 'c5', type: 'סטאז׳', fieldIds: ['web', 'data'], departmentIds: ['sw', 'is'], students: 2, paid: 'כן', status: 'active', source: 'המרכז לחינוך הנדסי', updated: '20.11.2026' },
  { id: 'o6', title: 'אופטימיזציה של מחסן חכם', companyId: 'c2', type: 'פרויקט גמר', fieldIds: ['ops'], departmentIds: ['ie'], students: 2, paid: 'לא', status: 'assigned', source: 'רכז', updated: '10.11.2026' },
];

export const referrals = [
  { id: 'r1', offerId: 'o1', from: 'ee', to: 'sw', note: 'חצי מהפרויקט זה קוד, מתאים לצוות משולב', status: 'accepted', date: '29.11.2026', direction: 'sent' },
  { id: 'r2', offerId: 'o6', from: 'ie', to: 'ee', note: 'יש חלק של חיישנים ובקרה', status: 'seen', date: '30.11.2026', direction: 'incoming' },
  { id: 'r3', offerId: 'o3', from: 'ee', to: 'sw', note: '', status: 'seen', date: '01.12.2026', direction: 'sent' },
  { id: 'r4', offerId: 'o4', from: 'ee', to: 'career', note: 'משרה לבוגרים, מתאים יותר למרכז הקריירה', status: 'rejected', date: '02.12.2026', direction: 'sent' },
  { id: 'r5', offerId: 'o5', from: 'sw', to: 'ee', note: 'אולי מתאים לסטודנטים שלכם בתחום הבקרה', status: 'sent', date: '03.12.2026', direction: 'incoming' },
];

// Anonymous supply: counts only, never names or CVs.
export const supply = [
  { id: 's1', departmentId: 'ee', count: 4, type: 'פרויקט גמר', fieldId: 'embedded', available: 'סמסטר אביב', status: 'פתוח' },
  { id: 's2', departmentId: 'ee', count: 2, type: 'סטאז׳', fieldId: 'power', available: 'ינואר 2027', status: 'פתוח' },
  { id: 's3', departmentId: 'ee', count: 3, type: 'עבודה', fieldId: 'quality', available: 'מיידי', status: 'בתהליך' },
];
