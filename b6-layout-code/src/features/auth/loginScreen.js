// Entry screen: the user first identifies who they are.
// From the interview: the first screen is split between Braude staff and external employers,
// and every user is then sent to the home screen of their own role.

import * as data from '../../services/dataService.js';
import { btn, inputCls, labelCls, toast } from '../../shared/components/ui.js';

export function renderLogin(root) {
  root.innerHTML = `
    <div class="min-h-screen bg-gradient-to-b from-brand-900 to-brand-700 px-4 py-10">
      <div class="mx-auto max-w-4xl">
        <div class="mb-8 text-center text-white">
          <div class="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-white text-xl font-bold text-brand-700">ב</div>
          <h1 class="text-3xl font-bold">מערכת לניהול סטאג' ופרויקטי גמר עם התעשייה</h1>
          <p class="mt-2 text-brand-100">המכללה האקדמית להנדסה בראודה · מערכת סגורה למשתמשים מורשים בלבד</p>
        </div>

        <div class="grid gap-6 md:grid-cols-2">
          <section class="rounded-2xl bg-white p-6 shadow-lg">
            <h2 class="text-xl font-bold text-brand-900">🎓 צוות בראודה</h2>
            <p class="mt-1 text-sm text-slate-500">רכזי מחלקות, מרכז הקריירה והמרכז לחינוך הנדסי</p>
            <label class="${labelCls} mt-5" for="staff-role">התפקיד שלי</label>
            <select id="staff-role" class="${inputCls}">
              <option>רכז/ת סטאז' ופרויקטים במחלקה</option>
              <option>רכז/ת קריירה</option>
              <option>המרכז לחינוך הנדסי</option>
            </select>
            <button id="staff-login" class="${btn.primary} mt-5 w-full py-3">כניסה עם חשבון המכללה</button>
            <p class="mt-3 text-xs text-slate-400">כניסת סגל דרך חשבון המכללה (SSO)</p>
          </section>

          <section class="rounded-2xl bg-white p-6 shadow-lg">
            <h2 class="text-xl font-bold text-brand-900">🏭 מעסיק / חברה</h2>
            <p class="mt-1 text-sm text-slate-500">משאבי אנוש ומהנדסי מפעל</p>
            <label class="${labelCls} mt-5" for="emp-email">דוא"ל</label>
            <input id="emp-email" type="email" class="${inputCls}" value="hr@galil-automation.example" />
            <button id="emp-login" class="${btn.primary} mt-5 w-full py-3">כניסה + קוד אימות</button>
            <p class="mt-3 text-xs text-slate-400">אין לכם משתמש? משתמש אישי ניתן רק על ידי צוות המכללה. פנו לרכז שעובד איתכם.</p>
          </section>
        </div>
      </div>
    </div>`;

  root.querySelector('#staff-login').addEventListener('click', () => {
    data.setRole('staff');
    location.hash = '#/dashboard';
  });
  root.querySelector('#emp-login').addEventListener('click', () => {
    data.setRole('employer');
    toast('קוד אימות נשלח למייל (הדמיה)');
    location.hash = '#/employer';
  });
}
