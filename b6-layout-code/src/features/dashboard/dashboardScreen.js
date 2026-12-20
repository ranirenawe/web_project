// Screen 1: coordinator home dashboard.

import * as data from '../../services/dataService.js';
import { pageHeader, card, badge, statTile, tag, btn, escapeHtml, inputCls, labelCls, toast } from '../../shared/components/ui.js';

let tourDep = '';

export function renderDashboard(root) {
  const user = data.getCurrentUser();
  const pending = data.getOffers().filter((o) => o.status === 'pending' && o.departmentIds.includes(user.departmentId));
  const incoming = data.getReferrals('incoming').filter((r) => r.status === 'sent' || r.status === 'seen');
  const matches = data.getMatchesForMyDepartment();
  const supply = data.getSupply();
  const supplyTotal = supply.reduce((sum, s) => sum + s.count, 0);

  root.innerHTML = `
    ${pageHeader(`שלום, ${user.name}`, `${user.role} · ${data.departmentName(user.departmentId)}`,
      `<button id="open-invite" class="${btn.primary}">✉️ הזמנת מעסיק חדש</button>`)}

    <div id="invite-box" class="mb-6 hidden"></div>

    <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      ${statTile('הצעות ממתינות לאישור', pending.length, 'הצעות של מעסיקים')}
      ${statTile('הפניות נכנסות פתוחות', incoming.length, 'ממחלקות אחרות')}
      ${statTile('התאמות פתוחות', matches.length, 'הצעות שמתאימות להיצע שלך')}
      ${statTile('סטודנטים בהיצע', supplyTotal, 'היצע אנונימי בלבד')}
    </div>

    <div class="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
      ✨ <strong>${matches.length} הצעות פתוחות מתאימות לסטודנטים שלך.</strong>
      <a href="#/offers" class="font-semibold underline">לצפייה בהצעות</a>
    </div>

    <div class="mt-6 grid gap-6 lg:grid-cols-2">
      ${card(`
        <div class="mb-3 flex items-center justify-between">
          <h2 class="font-semibold text-brand-900">ממתינות לאישור שלך</h2>
          <a href="#/offers" class="text-sm text-brand-600 hover:underline">לכל ההצעות</a>
        </div>
        <ul class="divide-y divide-slate-100">
          ${pending.map((o) => `
            <li class="flex items-center justify-between gap-3 py-3">
              <div>
                <p class="font-medium">${escapeHtml(o.title)}</p>
                <p class="text-xs text-slate-500">${data.company(o.companyId).name} · ${o.type} · עודכן ${o.updated}</p>
              </div>
              <button class="${btn.success}" data-approve="${o.id}">אשר</button>
            </li>`).join('') || '<li class="py-3 text-sm text-slate-500">אין הצעות ממתינות 🎉</li>'}
        </ul>`)}

      ${card(`
        <div class="mb-3 flex items-center justify-between">
          <h2 class="font-semibold text-brand-900">הפניות נכנסות</h2>
          <a href="#/referrals" class="text-sm text-brand-600 hover:underline">לטיפול</a>
        </div>
        <ul class="divide-y divide-slate-100">
          ${incoming.map((r) => {
            const o = data.getOffer(r.offerId);
            return `
            <li class="flex items-center justify-between gap-3 py-3">
              <div>
                <p class="font-medium">${escapeHtml(o.title)}</p>
                <p class="text-xs text-slate-500">מ: ${data.departmentName(r.from)} · ${r.date}</p>
              </div>
              ${badge(r.status, 'referral')}
            </li>`;
          }).join('')}
        </ul>`)}
    </div>

    ${card(`
      <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-semibold text-brand-900">חברות שמוכנות לארח סיור סטודנטים</h2>
          <p class="text-xs text-slate-500">לפי מה שהחברות סימנו בעצמן</p>
        </div>
        <div class="flex gap-2">
          <select id="tour-dep" class="${inputCls} w-auto">
            <option value="">כל המחלקות</option>
            ${data.getDepartments().map((d) => `<option value="${d.id}" ${d.id === tourDep ? 'selected' : ''}>${d.name}</option>`).join('')}
          </select>
          <button id="tour-export" class="${btn.secondary}">⬇ ייצוא לאקסל</button>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-right text-sm">
          <thead class="text-xs text-slate-500"><tr>
            <th class="py-2 font-medium">חברה</th><th class="font-medium">אזור</th>
            <th class="font-medium">מרחק מכרמיאל</th><th class="font-medium">מחלקות לסיור</th>
          </tr></thead>
          <tbody class="divide-y divide-slate-100">
            ${data.getTourCompanies(tourDep).map((c) => `
              <tr><td class="py-2 font-medium">${c.name}</td><td>${c.region}</td><td>${c.distanceKm} ק״מ</td>
              <td>${c.tourDepartments.map((d) => tag(data.departmentName(d))).join(' ')}</td></tr>`).join('')
              || '<tr><td colspan="4" class="py-3 text-slate-500">אין חברות מתאימות.</td></tr>'}
          </tbody>
        </table>
      </div>`, 'mt-6')}

    ${card(`
      <h2 class="mb-3 font-semibold text-brand-900">ההיצע של המחלקה (אנונימי)</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-right text-sm">
          <thead class="text-xs text-slate-500"><tr>
            <th class="py-2 font-medium">מספר סטודנטים</th><th class="font-medium">סוג</th>
            <th class="font-medium">תחום</th><th class="font-medium">זמינות</th><th class="font-medium">סטטוס</th>
          </tr></thead>
          <tbody class="divide-y divide-slate-100">
            ${supply.map((s) => `
              <tr><td class="py-2 font-semibold">${s.count}</td><td>${s.type}</td>
              <td>${tag(data.fieldName(s.fieldId))}</td><td>${s.available}</td><td>${s.status}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="mt-3 text-xs text-slate-400">🔒 אין במערכת שמות או פרטים מזהים של סטודנטים.</p>`, 'mt-6')}
  `;

  root.querySelectorAll('[data-approve]').forEach((b) => b.addEventListener('click', () => {
    data.approveOffer(b.dataset.approve);
    renderDashboard(root);
  }));

  root.querySelector('#tour-dep').addEventListener('change', (e) => {
    tourDep = e.target.value;
    renderDashboard(root);
  });

  // One click: a ready Excel file of the companies willing to host a tour.
  root.querySelector('#tour-export').addEventListener('click', () => {
    const rows = data.getTourCompanies(tourDep).map((c) => [c.name, c.region, c.distanceKm,
      c.tourDepartments.map(data.departmentName).join(' / '), c.owner]);
    const csv = data.toCsv(['חברה', 'אזור', 'מרחק מכרמיאל (ק"מ)', 'מחלקות לסיור', 'רכז אחראי'], rows);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'companies-tours.csv';
    a.click();
    toast(`יוצאו ${rows.length} חברות לקובץ אקסל`);
  });

  // Staff issue a personal user to a company. There is no open registration.
  root.querySelector('#open-invite').addEventListener('click', () => {
    const box = root.querySelector('#invite-box');
    box.classList.remove('hidden');
    box.innerHTML = card(`
      <h2 class="mb-1 font-semibold text-brand-900">הזמנת מעסיק חדש</h2>
      <p class="mb-4 text-xs text-slate-500">המעסיק יקבל קישור אישי למייל, ויוכל להוסיף עוד משתמשים מאותה חברה.</p>
      <form id="invite-form" class="grid gap-3 sm:grid-cols-3 sm:items-end">
        <div><label class="${labelCls}" for="inv-company">שם החברה</label>
          <input id="inv-company" class="${inputCls}" required placeholder="לדוגמה: מתכת הגליל" /></div>
        <div><label class="${labelCls}" for="inv-email">דוא"ל של איש הקשר</label>
          <input id="inv-email" type="email" class="${inputCls}" required placeholder="name@company.example" /></div>
        <div class="flex gap-2"><button class="${btn.primary} flex-1" type="submit">שלח הזמנה</button>
          <button class="${btn.secondary}" type="button" id="inv-cancel">ביטול</button></div>
      </form>`);
    box.querySelector('#inv-cancel').addEventListener('click', () => box.classList.add('hidden'));
    box.querySelector('#invite-form').addEventListener('submit', (e) => {
      e.preventDefault();
      data.inviteEmployer({ companyName: box.querySelector('#inv-company').value, email: box.querySelector('#inv-email').value });
      box.classList.add('hidden');
      toast('נשלח קישור הצטרפות אישי לחברה');
    });
  });
}
