// Screen 3: unified offer form (employer view) with automatic department suggestion.

import * as data from '../../services/dataService.js';
import { pageHeader, card, tag, btn, inputCls, labelCls, toast } from '../../shared/components/ui.js';

export function renderNewOffer(root) {
  root.innerHTML = `
    ${pageHeader('הצעה חדשה', 'טופס אחיד לכל סוגי ההצעות. ההצעה תישלח לאישור הרכז המתאים.')}
    <form id="offer-form" class="grid gap-6 lg:grid-cols-3">
      ${card(`
        <div class="grid gap-4 sm:grid-cols-2">
          <div><label class="${labelCls}" for="type">סוג הצעה</label>
            <select id="type" class="${inputCls}" required>
              ${data.getOfferTypes().map((t) => `<option>${t}</option>`).join('')}</select></div>
          <div><label class="${labelCls}" for="company">חברה</label>
            <select id="company" class="${inputCls}">
              ${data.getCompanies().map((c) => `<option value="${c.id}" ${data.getRole() === 'employer' && c.id === data.getEmployerUser().companyId ? 'selected' : ''}>${c.name}</option>`).join('')}</select></div>
          <div class="sm:col-span-2"><label class="${labelCls}" for="title">כותרת</label>
            <input id="title" class="${inputCls}" required placeholder="לדוגמה: מערכת בקרה לקו ייצור" /></div>
          <div class="sm:col-span-2"><label class="${labelCls}" for="desc">תיאור הצורך ההנדסי</label>
            <textarea id="desc" rows="4" class="${inputCls}" placeholder="מה הבעיה שהמפעל רוצה לפתור?"></textarea></div>
          <div class="sm:col-span-2">
            <span class="${labelCls}">תחומים (מתוך הרשימה האחידה)</span>
            <div id="fields" class="flex flex-wrap gap-2">
              ${data.getFields().map((f) => `
                <label class="cursor-pointer">
                  <input type="checkbox" value="${f.id}" class="peer sr-only" />
                  <span class="inline-block rounded-full border border-slate-300 px-3 py-1 text-sm peer-checked:border-brand-600 peer-checked:bg-brand-600 peer-checked:text-white">${f.name}</span>
                </label>`).join('')}
            </div>
          </div>
          <div><label class="${labelCls}" for="students">מספר סטודנטים</label>
            <input id="students" type="number" min="1" value="1" class="${inputCls}" /></div>
          <div><label class="${labelCls}" for="paid">שכר</label>
            <select id="paid" class="${inputCls}"><option>כן</option><option>לא</option><option>לפי הסכם</option></select></div>
        </div>`, 'lg:col-span-2')}

      <div class="grid content-start gap-4">
        ${card(`
          <h2 class="mb-2 font-semibold text-brand-900">מחלקות מוצעות</h2>
          <p class="mb-3 text-xs text-slate-500">המערכת מציעה מחלקות לפי התחומים שנבחרו. אפשר לבחור יותר ממחלקה אחת לפרויקט בין-תחומי.</p>
          <div id="suggested" class="grid gap-2"></div>`)}
        <button type="submit" class="${btn.primary} w-full py-3">שלח לאישור</button>
      </div>
    </form>
  `;

  const form = root.querySelector('#offer-form');
  const suggested = root.querySelector('#suggested');
  const selectedFields = () => [...form.querySelectorAll('#fields input:checked')].map((i) => i.value);

  function drawSuggestions() {
    const deps = data.suggestDepartments(selectedFields());
    suggested.innerHTML = deps.length
      ? deps.map((id, i) => `
          <label class="flex items-center gap-2 rounded-lg border border-slate-200 p-2 text-sm">
            <input type="checkbox" value="${id}" ${i === 0 ? 'checked' : ''} />
            ${data.departmentName(id)} ${i === 0 ? tag('מחלקה ראשית') : ''}
          </label>`).join('')
      : '<p class="text-sm text-slate-400">בחרו תחום כדי לקבל הצעה.</p>';
  }

  form.querySelector('#fields').addEventListener('change', drawSuggestions);
  drawSuggestions();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const departmentIds = [...suggested.querySelectorAll('input:checked')].map((i) => i.value);
    if (!departmentIds.length) {
      toast('יש לבחור לפחות תחום ומחלקה אחת');
      return;
    }
    data.addOffer({
      title: form.querySelector('#title').value,
      type: form.querySelector('#type').value,
      companyId: form.querySelector('#company').value,
      fieldIds: selectedFields(),
      departmentIds,
      students: Number(form.querySelector('#students').value),
      paid: form.querySelector('#paid').value,
    });
    toast('ההצעה נשלחה לאישור הרכז. נשלחה התראה במייל.');
    location.hash = data.getRole() === 'employer' ? '#/employer' : '#/offers';
  });
}
