// Employer home screen.
// From the interview: an employer should see what is happening at the college (events, tours),
// mark how they want to be involved, and enter needs quickly. It must be very simple,
// and it never shows information about students.

import * as data from '../../services/dataService.js';
import { pageHeader, card, badge, btn, escapeHtml, toast } from '../../shared/components/ui.js';

export function renderEmployerHome(root) {
  const user = data.getEmployerUser();
  const comp = data.company(user.companyId);
  const offers = data.getOffersOfCompany(comp.id);
  const labels = data.getInvolvementLabels();

  root.innerHTML = `
    ${pageHeader(`שלום, ${user.name}`, `${user.role} · ${comp.name}`,
      `<a href="#/new-offer" class="${btn.primary} py-2.5">➕ הצעה חדשה</a>`)}

    <div class="grid gap-6 lg:grid-cols-2">
      ${card(`
        <h2 class="mb-3 font-semibold text-brand-900">ההצעות שלנו</h2>
        <ul class="divide-y divide-slate-100">
          ${offers.map((o) => `
            <li class="flex items-center justify-between gap-3 py-3">
              <div>
                <p class="font-medium">${escapeHtml(o.title)}</p>
                <p class="text-xs text-slate-500">${o.type} · עודכן ${o.updated}</p>
              </div>
              ${badge(o.status)}
            </li>`).join('') || '<li class="py-3 text-sm text-slate-500">עוד לא פרסמתם הצעות.</li>'}
        </ul>`)}

      ${card(`
        <h2 class="mb-1 font-semibold text-brand-900">איך תרצו לעבוד עם המכללה?</h2>
        <p class="mb-3 text-xs text-slate-500">סמנו פעם אחת, והרכזים יראו את זה מיד.</p>
        <div class="grid gap-2">
          ${Object.entries(labels).map(([key, label]) => `
            <label class="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 p-3 text-sm hover:bg-slate-50">
              <span>${label}</span>
              <input type="checkbox" class="h-5 w-5 accent-brand-600" data-inv="${key}" ${comp.involvement[key] ? 'checked' : ''} />
            </label>`).join('')}
        </div>`)}
    </div>

    ${card(`
      <h2 class="mb-3 font-semibold text-brand-900">מה קורה במכללה</h2>
      <ul class="divide-y divide-slate-100">
        ${data.getEvents().map((e) => {
          const reg = data.isRegistered(e.id);
          return `
          <li class="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <p class="font-medium">${escapeHtml(e.title)}</p>
              <p class="text-xs text-slate-500">📅 ${e.date}</p>
            </div>
            <button class="${reg ? btn.secondary : btn.success}" data-event="${e.id}">${reg ? '✓ רשומים · ביטול' : 'להירשם'}</button>
          </li>`;
        }).join('')}
      </ul>`, 'mt-6')}

    <p class="mt-4 text-xs text-slate-400">🔒 במערכת אין מידע אישי על סטודנטים. אחרי שנמצאת התאמה, רכז המחלקה יוצר איתכם קשר.</p>
  `;

  root.querySelectorAll('[data-inv]').forEach((cb) => cb.addEventListener('change', () => {
    data.setInvolvement(comp.id, cb.dataset.inv, cb.checked);
    toast('נשמר. הרכזים במכללה רואים את העדכון.');
  }));
  root.querySelectorAll('[data-event]').forEach((b) => b.addEventListener('click', () => {
    data.toggleEventRegistration(b.dataset.event);
    renderEmployerHome(root);
  }));
}
