// Simple hash router: maps a URL hash to a screen render function.

import { renderShell } from './shared/components/layout.js';
import { renderDashboard } from './features/dashboard/dashboardScreen.js';
import { renderOffersList } from './features/offers/offersListScreen.js';
import { renderNewOffer } from './features/offers/newOfferScreen.js';
import { renderReferForm } from './features/referrals/referFormScreen.js';
import { renderReferrals } from './features/referrals/referralsScreen.js';
import { renderLogin } from './features/auth/loginScreen.js';
import { renderEmployerHome } from './features/employer/employerHomeScreen.js';

const routes = [
  { pattern: /^#\/employer$/, render: (el) => renderEmployerHome(el) },
  { pattern: /^#\/dashboard$/, render: (el) => renderDashboard(el) },
  { pattern: /^#\/offers$/, render: (el) => renderOffersList(el) },
  { pattern: /^#\/new-offer$/, render: (el) => renderNewOffer(el) },
  { pattern: /^#\/refer\/(\w+)$/, render: (el, m) => renderReferForm(el, m[1]) },
  { pattern: /^#\/referrals(?:\/(incoming|sent))?$/, render: (el, m) => renderReferrals(el, m[1] ?? 'incoming') },
];

export function startRouter(app) {
  const go = () => {
    const hash = location.hash || '#/login';
    if (hash === '#/login') {
      // The login screen has no menu: the user has not said who they are yet.
      renderLogin(app);
      window.scrollTo(0, 0);
      return;
    }
    app.innerHTML = renderShell(hash);
    const screen = app.querySelector('#screen');
    const route = routes.find((r) => r.pattern.test(hash));
    if (!route) {
      location.hash = '#/login';
      return;
    }
    route.render(screen, hash.match(route.pattern));
    window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', go);
  go();
}
