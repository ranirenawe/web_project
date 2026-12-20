// Screen 4: refer an offer to another department (or to the career center).

import * as data from '../../services/dataService.js';
import { pageHeader, card, tag, btn, inputCls, labelCls, escapeHtml, toast } from '../../shared/components/ui.js';

export function renderReferForm(root, offerId) {
  const offer = data.getOffer(offerId) ?? data.getOffers()[0];
  const comp = data.company(offer.companyId);
  const me = data.getCurrentUser().departmentId;
  const suggested = data.suggestDepartments(offer.fieldIds).filter((d) => d !== me);
  const options = [...data.getDepartments().filter((d) => d.id !== me), { id: 'career', name: 'מרכז הקריירה' }];

  root.innerHTML = `
    ${pageHeader('הפניית הצעה', 'העברת הצעה לרכז במחלקה אחרת, עם הערה')}
    <div class="grid gap-6 lg:grid-cols-3">
      ${card(`
        <form id="refer-form" class="grid gap-4">
          <div>
            <span class="${labelCls}">הפנה אל</span>
            <div class="grid gap-2 sm:grid-cols-2">
              ${options.map((d) => `
                <label class="flex items-center gap-2 rounded-lg border border-slate-200 p-2 text-sm hover:bg-slate-50">
                  <input type="checkbox" name="to" value="${d.id}" ${d.id === suggested[0] ? 'checked' : ''} />
                  ${d.name} ${suggested.includes(d.id) ? tag('מוצע') : ''}
                </label>`).join('')}
            </div>
          </div>
          <div>
            <label class="${labelCls}" for="note">הערה לרכז המקבל</label>
            <textarea id="note" rows="4" class="${inputCls}" placeholder="למשל: חצי מהפרויקט זה קוד, מתאים לצוות משולב"></textarea>
          </div>
          <div class="flex gap-2">
            <button type="submit" class="${btn.primary}">🔁 הפנה</button>
            <a href="#/offers" class="${btn.secondary}">ביטול</a>
          </div>
        </form>`, 'lg:col-span-2')}

      ${card(`
        <h2 class="mb-3 font-semibold text-brand-900">פרטי ההצעה</h2>
        <p class="font-medium">${escapeHtml(offer.title)}</p>
        <p class="mt-1 text-sm text-slate-500">${comp.name} · ${offer.type}</p>
        <div class="mt-2 flex flex-wrap gap-1">${offer.fieldIds.map((f) => tag(data.fieldName(f))).join('')}</div>
        <div class="mt-4 rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
          👤 <strong>בעל הקשר עם החברה: ${comp.owner}</strong><br/>
          הבעלות על הקשר נשארת אצלו גם אחרי ההפניה, כדי למנוע פניות כפולות לחברה.
        </div>`)}
    </div>
  `;

  root.querySelector('#refer-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const targets = [...root.querySelectorAll('input[name="to"]:checked')].map((i) => i.value);
    if (!targets.length) {
      toast('יש לבחור לפחות יעד אחד');
      return;
    }
    const note = root.querySelector('#note').value;
    targets.forEach((to) => data.addReferral({ offerId: offer.id, to, note }));
    toast(`ההצעה הופנתה ל-${targets.length} יעדים. נשלחה התראה במייל.`);
    location.hash = '#/referrals/sent';
  });
}
