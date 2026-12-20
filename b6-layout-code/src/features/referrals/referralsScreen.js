// Screen 5: incoming and sent referrals, with status tracking.

import * as data from '../../services/dataService.js';
import { pageHeader, card, badge, btn, escapeHtml, toast } from '../../shared/components/ui.js';

export function renderReferrals(root, tab = 'incoming') {
  const tabBtn = (id, label, count) => `
    <a href="#/referrals/${id}" class="rounded-lg px-4 py-2 text-sm font-medium ${tab === id
      ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}">${label} (${count})</a>`;

  root.innerHTML = `
    ${pageHeader('הפניות', 'הצעות שהופנו בין המחלקות')}
    <div class="mb-4 inline-flex gap-1 rounded-xl bg-slate-200 p-1">
      ${tabBtn('incoming', 'נכנסות', data.getReferrals('incoming').length)}
      ${tabBtn('sent', 'שנשלחו', data.getReferrals('sent').length)}
    </div>
    <div id="list" class="grid gap-4"></div>
  `;
  draw(root, tab);
}

function draw(root, tab) {
  const list = root.querySelector('#list');
  list.innerHTML = data.getReferrals(tab).map((r) => {
    const o = data.getOffer(r.offerId);
    const comp = data.company(o.companyId);
    const who = tab === 'incoming' ? `הופנתה מ: ${data.departmentName(r.from)}` : `הופנתה אל: ${data.departmentName(r.to)}`;
    const open = r.status === 'sent' || r.status === 'seen';

    const actions = tab === 'incoming' && open ? `
      <div class="flex flex-wrap gap-2">
        <button class="${btn.success}" data-id="${r.id}" data-s="accepted">אשר</button>
        <button class="${btn.warn}" data-id="${r.id}" data-s="later">לא רלוונטי כרגע</button>
        <button class="${btn.danger}" data-id="${r.id}" data-s="rejected">דחה</button>
      </div>` : '';

    return card(`
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="font-semibold text-brand-900">${escapeHtml(o.title)}</h2>
            ${badge(r.status, 'referral')}
          </div>
          <p class="mt-1 text-sm text-slate-500">חברה: ${comp.name} · ${who} · ${r.date}</p>
          ${r.note ? `<p class="mt-2 rounded-lg bg-slate-50 p-2 text-sm">💬 ${escapeHtml(r.note)}</p>` : ''}
          ${tab === 'sent' ? timeline(r.status) : ''}
        </div>
        ${actions}
      </div>`);
  }).join('') || card('<p class="text-center text-sm text-slate-500">אין הפניות.</p>');

  list.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => {
    data.setReferralStatus(b.dataset.id, b.dataset.s);
    toast('הסטטוס עודכן והרכז המפנה קיבל עדכון');
    draw(root, tab);
  }));
}

// Small status timeline: sent -> seen -> final decision.
function timeline(status) {
  const final = ['accepted', 'rejected', 'later'].includes(status);
  const steps = [
    { label: 'נשלחה', done: true },
    { label: 'נצפתה', done: status !== 'sent' },
    { label: final ? data.getStatusMaps().referralStatuses[status].label : 'החלטה', done: final },
  ];
  return `
    <ol class="mt-3 flex items-center gap-2 text-xs">
      ${steps.map((s, i) => `
        <li class="flex items-center gap-2">
          <span class="grid h-5 w-5 place-items-center rounded-full ${s.done ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'}">${s.done ? '✓' : i + 1}</span>
          <span class="${s.done ? 'text-slate-700' : 'text-slate-400'}">${s.label}</span>
          ${i < steps.length - 1 ? '<span class="h-px w-6 bg-slate-300"></span>' : ''}
        </li>`).join('')}
    </ol>`;
}
