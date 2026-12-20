// Screen 2: search, filter and approve offers.

import * as data from '../../services/dataService.js';
import { pageHeader, card, badge, tag, btn, inputCls, escapeHtml, toast } from '../../shared/components/ui.js';

const filters = { text: '', type: '', departmentId: '', status: '' };

export function renderOffersList(root) {
  const statusOptions = Object.entries(data.getStatusMaps().statuses)
    .map(([id, s]) => `<option value="${id}">${s.label}</option>`).join('');

  root.innerHTML = `
    ${pageHeader('הצעות', 'פרויקטים, סטאז׳ים ומשרות מכל המחלקות',
      `<button class="${btn.secondary}" id="export">⬇ ייצוא לאקסל</button>`)}

    ${card(`
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input id="f-text" class="${inputCls}" placeholder="חיפוש לפי כותרת או חברה" value="${escapeHtml(filters.text)}" />
        <select id="f-type" class="${inputCls}"><option value="">כל הסוגים</option>
          ${data.getOfferTypes().map((t) => `<option>${t}</option>`).join('')}</select>
        <select id="f-dep" class="${inputCls}"><option value="">כל המחלקות</option>
          ${data.getDepartments().map((d) => `<option value="${d.id}">${d.name}</option>`).join('')}</select>
        <select id="f-status" class="${inputCls}"><option value="">כל הסטטוסים</option>${statusOptions}</select>
      </div>`)}

    <div id="results" class="mt-4 grid gap-4"></div>
  `;

  const sel = (id) => root.querySelector(id);
  sel('#f-type').value = filters.type;
  sel('#f-dep').value = filters.departmentId;
  sel('#f-status').value = filters.status;

  const bind = (id, key, evt = 'change') => sel(id).addEventListener(evt, (e) => {
    filters[key] = e.target.value;
    drawResults(root);
  });
  bind('#f-text', 'text', 'input');
  bind('#f-type', 'type');
  bind('#f-dep', 'departmentId');
  bind('#f-status', 'status');
  sel('#export').addEventListener('click', () => toast('בגרסה המלאה: ייצוא הרשימה לקובץ אקסל (SheetJS)'));

  drawResults(root);
}

function drawResults(root) {
  const list = data.filterOffers(filters);
  const results = root.querySelector('#results');
  if (!list.length) {
    results.innerHTML = card('<p class="text-center text-sm text-slate-500">לא נמצאו הצעות לפי הסינון.</p>');
    return;
  }
  results.innerHTML = list.map((o) => {
    const comp = data.company(o.companyId);
    return card(`
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="font-semibold text-brand-900">${escapeHtml(o.title)}</h2>
            ${badge(o.status)}
          </div>
          <p class="mt-1 text-sm text-slate-500">${comp.name} · ${comp.region} (${comp.distanceKm} ק״מ מכרמיאל) · ${o.type} · ${o.students} סטודנטים · שכר: ${o.paid}</p>
          <div class="mt-2 flex flex-wrap gap-1">${o.fieldIds.map((f) => tag(data.fieldName(f))).join('')}</div>
          <p class="mt-2 text-xs text-slate-400">מחלקות: ${o.departmentIds.map(data.departmentName).join(', ')} · הוזן ע״י ${o.source} · בעל הקשר: ${comp.owner}</p>
        </div>
        <div class="flex shrink-0 gap-2">
          ${o.status === 'pending' ? `<button class="${btn.success}" data-approve="${o.id}">אשר הצעה</button>` : ''}
          <a class="${btn.primary}" href="#/refer/${o.id}">🔁 הפנה</a>
        </div>
      </div>`);
  }).join('');

  results.querySelectorAll('[data-approve]').forEach((b) => b.addEventListener('click', () => {
    data.approveOffer(b.dataset.approve);
    toast('ההצעה אושרה ועברה לסטטוס "פעיל"');
    drawResults(root);
  }));
}
