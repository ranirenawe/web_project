// The only module that touches the data source.
// Screens never import fakeData directly, so replacing the fake data with a
// real API (Node + Express) later changes this file only.

import * as db from '../data/fakeData.js';

const state = {
  offers: structuredClone(db.offers),
  referrals: structuredClone(db.referrals),
  companies: structuredClone(db.companies),
  invitations: structuredClone(db.invitations),
  registeredEvents: new Set(['e1']),
  role: 'staff', // 'staff' or 'employer', chosen on the login screen
};

export const getCurrentUser = () => db.currentUser;
export const getDepartments = () => db.departments;
export const getFields = () => db.fields;
export const getOfferTypes = () => db.offerTypes;
export const getCompanies = () => state.companies;
export const getStatusMaps = () => ({ statuses: db.statuses, referralStatuses: db.referralStatuses });

export function departmentName(id) {
  if (id === 'career') return 'מרכז הקריירה';
  return db.departments.find((d) => d.id === id)?.name ?? id;
}

export const fieldName = (id) => db.fields.find((f) => f.id === id)?.name ?? id;
export const company = (id) => state.companies.find((c) => c.id === id);

// ---------- offers ----------
export const getOffers = () => state.offers;
export const getOffer = (id) => state.offers.find((o) => o.id === id);

export function filterOffers({ text = '', type = '', departmentId = '', status = '' }) {
  return state.offers.filter((o) => {
    const comp = company(o.companyId);
    const matchesText = !text || o.title.includes(text) || comp.name.includes(text);
    return matchesText
      && (!type || o.type === type)
      && (!departmentId || o.departmentIds.includes(departmentId))
      && (!status || o.status === status);
  });
}

export function approveOffer(id) {
  const offer = getOffer(id);
  if (offer) offer.status = 'active';
}

export function addOffer(offer) {
  const id = `o${state.offers.length + 1}`;
  state.offers.unshift({ ...offer, id, status: 'pending', source: 'מעסיק', updated: today() });
  return id;
}

// Suggest departments from the selected fields (main + secondary), ordered by weight.
export function suggestDepartments(fieldIds) {
  const score = {};
  fieldIds.forEach((fid) => {
    const f = db.fields.find((x) => x.id === fid);
    if (!f) return;
    score[f.main] = (score[f.main] ?? 0) + 2;
    f.secondary.forEach((d) => { score[d] = (score[d] ?? 0) + 1; });
  });
  return Object.entries(score).sort((a, b) => b[1] - a[1]).map(([id]) => id);
}

// ---------- referrals ----------
export const getReferrals = (direction) => state.referrals.filter((r) => r.direction === direction);

export function setReferralStatus(id, status) {
  const r = state.referrals.find((x) => x.id === id);
  if (r) r.status = status;
}

export function addReferral({ offerId, to, note }) {
  state.referrals.unshift({
    id: `r${state.referrals.length + 1}`,
    offerId,
    from: db.currentUser.departmentId,
    to,
    note,
    status: 'sent',
    date: today(),
    direction: 'sent',
  });
}

// ---------- matching (anonymous supply vs open offers) ----------
export function getMatchesForMyDepartment() {
  const dep = db.currentUser.departmentId;
  const mySupply = db.supply.filter((s) => s.departmentId === dep && s.status === 'פתוח');
  return state.offers.filter((o) => o.status === 'active'
    && o.departmentIds.includes(dep)
    && mySupply.some((s) => o.fieldIds.includes(s.fieldId)));
}

export const getSupply = () => db.supply.filter((s) => s.departmentId === db.currentUser.departmentId);

function today() {
  return new Date().toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// ---------- login / role ----------
export const getRole = () => state.role;
export const setRole = (role) => { state.role = role; };
export const getEmployerUser = () => db.employerUser;

// ---------- employer side ----------
export const getInvolvementLabels = () => db.involvementLabels;
export const getEvents = () => db.events;
export const isRegistered = (eventId) => state.registeredEvents.has(eventId);
export function toggleEventRegistration(eventId) {
  if (state.registeredEvents.has(eventId)) state.registeredEvents.delete(eventId);
  else state.registeredEvents.add(eventId);
}
export function setInvolvement(companyId, key, value) {
  const c = company(companyId);
  if (c) c.involvement[key] = value;
}
export const getOffersOfCompany = (companyId) => state.offers.filter((o) => o.companyId === companyId);

// ---------- staff tools from the interview ----------
// Companies willing to host a student tour, optionally for one department (exported to Excel).
export const getTourCompanies = (departmentId = '') => state.companies.filter((c) => c.involvement.tours
  && (!departmentId || c.tourDepartments.includes(departmentId)));

export const getInvitations = () => state.invitations;
export function inviteEmployer({ companyName, email }) {
  state.invitations.unshift({
    id: `i${state.invitations.length + 1}`, company: companyName, email,
    by: db.currentUser.name, date: today(), status: 'נשלחה',
  });
}

// Builds a CSV file (opens in Excel) from rows of plain values.
export function toCsv(header, rows) {
  const esc = (v) => `"${String(v).replaceAll('"', '""')}"`;
  return '\uFEFF' + [header, ...rows].map((r) => r.map(esc).join(',')).join('\n');
}
