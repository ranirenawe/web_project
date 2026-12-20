// App shell: top bar + side navigation, shared by all screens.

import { getCurrentUser, departmentName, getRole, getEmployerUser, company } from '../../services/dataService.js';

// Each role sees only its own menu.
const navByRole = {
  staff: [
    { hash: '#/dashboard', label: 'לוח בית', icon: '🏠' },
    { hash: '#/offers', label: 'הצעות', icon: '📋' },
    { hash: '#/referrals', label: 'הפניות', icon: '🔁' },
  ],
  employer: [
    { hash: '#/employer', label: 'בית', icon: '🏠' },
    { hash: '#/new-offer', label: 'הצעה חדשה', icon: '➕' },
  ],
};

export function renderShell(activeHash) {
  const role = getRole();
  const staff = getCurrentUser();
  const emp = getEmployerUser();
  const who = role === 'staff'
    ? { name: staff.name, sub: `${staff.role} · ${departmentName(staff.departmentId)}` }
    : { name: emp.name, sub: `${emp.role} · ${company(emp.companyId).name}` };
  const links = [...navByRole[role], { hash: '#/login', label: 'יציאה', icon: '↩' }].map((item) => {
    const active = activeHash.startsWith(item.hash);
    return `
      <a href="${item.hash}" class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${active
        ? 'bg-brand-600 font-semibold text-white'
        : 'text-slate-600 hover:bg-slate-100'}">
        <span aria-hidden="true">${item.icon}</span>${item.label}
      </a>`;
  }).join('');

  return `
    <header class="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div class="flex items-center gap-3">
          <div class="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 font-bold text-white">ב</div>
          <div>
            <p class="font-bold leading-tight text-brand-900">מערכת לניהול סטאג' ופרויקטי גמר עם התעשייה</p>
            <p class="text-xs text-slate-500">המכללה האקדמית להנדסה בראודה</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button class="relative rounded-full p-2 text-lg hover:bg-slate-100" aria-label="התראות">🔔
            <span class="absolute -top-0.5 -left-0.5 grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">3</span>
          </button>
          <div class="hidden text-left sm:block">
            <p class="text-sm font-semibold">${who.name}</p>
            <p class="text-xs text-slate-500">${who.sub}</p>
          </div>
        </div>
      </div>
    </header>
    <div class="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row">
      <nav class="flex gap-1 overflow-x-auto md:w-56 md:shrink-0 md:flex-col" aria-label="ניווט ראשי">${links}</nav>
      <main id="screen" class="min-w-0 flex-1"></main>
    </div>`;
}
