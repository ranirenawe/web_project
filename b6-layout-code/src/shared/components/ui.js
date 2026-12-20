// Reusable UI building blocks. Every screen uses the same pieces so the
// design language stays consistent (same cards, badges, buttons, headers).

import { getStatusMaps } from '../../services/dataService.js';

const { statuses, referralStatuses } = getStatusMaps();

export const escapeHtml = (s = '') => String(s)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function pageHeader(title, subtitle = '', action = '') {
  return `
    <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold text-brand-900">${title}</h1>
        ${subtitle ? `<p class="mt-1 text-sm text-slate-500">${subtitle}</p>` : ''}
      </div>
      ${action}
    </div>`;
}

export const card = (content, extra = '') =>
  `<section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${extra}">${content}</section>`;

export function badge(status, kind = 'offer') {
  const map = kind === 'offer' ? statuses : referralStatuses;
  const s = map[status];
  return `<span class="inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${s.color}">${s.label}</span>`;
}

export const tag = (text) =>
  `<span class="inline-block whitespace-nowrap rounded-md bg-brand-50 px-2 py-0.5 text-xs text-brand-700">${escapeHtml(text)}</span>`;

const btnBase = 'inline-flex whitespace-nowrap items-center justify-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition cursor-pointer';
export const btn = {
  primary: `${btnBase} bg-brand-600 text-white hover:bg-brand-700`,
  secondary: `${btnBase} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50`,
  success: `${btnBase} bg-emerald-600 text-white hover:bg-emerald-700`,
  danger: `${btnBase} border border-rose-300 bg-white text-rose-700 hover:bg-rose-50`,
  warn: `${btnBase} border border-amber-300 bg-white text-amber-800 hover:bg-amber-50`,
};

export const inputCls = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100';
export const labelCls = 'mb-1 block text-sm font-medium text-slate-700';

export function statTile(label, value, hint = '') {
  return card(`
    <p class="text-sm text-slate-500">${label}</p>
    <p class="mt-1 text-3xl font-bold text-brand-900">${value}</p>
    ${hint ? `<p class="mt-1 text-xs text-slate-400">${hint}</p>` : ''}`);
}

export function toast(message) {
  const el = document.createElement('div');
  el.className = 'fixed bottom-6 left-6 z-50 rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg';
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}
