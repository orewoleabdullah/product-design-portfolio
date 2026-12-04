import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolio';
import {
  buildFormSubmitPayload,
  buildMailtoHref,
  computeOrbitPosition,
  filterProjects,
  formatProjectMetadata,
  validateContactForm,
} from './portfolioLogic';

test('filterProjects returns all projects when category is All', () => {
  const result = filterProjects(PROJECTS, 'All');
  assert.equal(result.length, 4);
  assert.equal(result[0].id, 'gradepoint');
});

test('filterProjects narrows down to matching category', () => {
  const frontend = filterProjects(PROJECTS, 'Frontend Development');
  assert.equal(frontend.length, 1);
  assert.equal(frontend[0].id, 'gradepoint');

  const fintech = filterProjects(PROJECTS, 'Fintech');
  assert.equal(fintech.length, 1);
  assert.equal(fintech[0].id, 'kopo');

  const ecom = filterProjects(PROJECTS, 'E-Commerce');
  assert.equal(ecom.length, 1);
  assert.equal(ecom[0].id, 'shopee');
});

test('formatProjectMetadata formats clean unboxed metadata line', () => {
  assert.equal(
    formatProjectMetadata(PROJECTS[0]),
    'Frontend Development · HTML · CSS · JavaScript'
  );
  assert.equal(
    formatProjectMetadata(PROJECTS[1]),
    'Fintech · May 2026 · Figma File'
  );
});

test('validateContactForm rejects empty or invalid inputs', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    message: 'short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);
});

test('validateContactForm accepts complete valid inputs', () => {
  const valid = validateContactForm({
    name: 'Tunde Adeyemi',
    email: 'tunde@example.com',
    message: 'Would love to collaborate on a fintech product design sprint.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildFormSubmitPayload formats _subject, _replyto, optional project_type, and honeypot', () => {
  const payload = buildFormSubmitPayload({
    name: '  Tunde Adeyemi ',
    email: ' tunde@example.com ',
    subject: ' UI/UX Design Sprint ',
    message: ' Looking to redesign our student fintech mobile app. ',
    botcheck: false,
  });
  assert.equal(payload._subject, 'New Portfolio Inquiry from Tunde Adeyemi');
  assert.equal(payload._replyto, 'tunde@example.com');
  assert.equal(payload.name, 'Tunde Adeyemi');
  assert.equal(payload.email, 'tunde@example.com');
  assert.equal(payload.project_type, 'UI/UX Design Sprint');
  assert.equal(
    payload.message,
    'Looking to redesign our student fintech mobile app.'
  );
  assert.equal(payload._honey, '');
  assert.equal(payload._template, 'table');

  const withoutSubject = buildFormSubmitPayload({
    name: 'Ada',
    email: 'ada@example.com',
    subject: '   ',
    message: 'Checking availability for next month.',
  });
  assert.equal('project_type' in withoutSubject, false);
});

test('buildMailtoHref constructs properly encoded mailto link', () => {
  const href = buildMailtoHref('orewoleabdullah@gmail.com', {
    name: 'Tunde',
    email: 'tunde@example.com',
    message: 'Let us work together.',
  });
  assert.ok(href.startsWith('mailto:orewoleabdullah@gmail.com?subject='));
  assert.ok(href.includes('Tunde'));
  assert.ok(href.includes('tunde%40example.com'));
});

test('computeOrbitPosition places badges equidistantly along the circular ring', () => {
  const top = computeOrbitPosition(0, 7, 42, -90);
  assert.equal(top.leftPercent, 50);
  assert.equal(top.topPercent, 8);

  const positions = Array.from({ length: 7 }, (_, i) =>
    computeOrbitPosition(i, 7, 42, -90)
  );
  for (const pos of positions) {
    const dx = pos.leftPercent - 50;
    const dy = pos.topPercent - 50;
    const radius = Math.hypot(dx, dy);
    assert.ok(Math.abs(radius - 42) < 0.05);
  }
});
