import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MARQUEE_BOTTOM_ROW_NAMES,
  MARQUEE_TOP_ROW_NAMES,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';
import {
  buildFormSubmitPayload,
  buildMailtoHref,
  checkSkillMarqueeAlignment,
  computeOrbitPosition,
  filterProjects,
  formatProjectMetadata,
  validateContactForm,
} from './portfolioLogic';
import { buildPhysicsShapeDescriptors } from './physicsShapes';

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

test('buildPhysicsShapeDescriptors creates 14 corner-clustered glossy shapes on desktop', () => {
  const shapes = buildPhysicsShapeDescriptors(1440, 800);
  assert.equal(shapes.length, 14);

  const kinds = new Set(shapes.map((s) => s.kind));
  assert.deepEqual(
    [...kinds].sort(),
    ['capsule', 'cube', 'sphere', 'torus']
  );

  const finishes = new Set(shapes.map((s) => s.finish));
  assert.deepEqual(
    [...finishes].sort(),
    ['obsidian', 'orange', 'silver', 'white']
  );

  for (const s of shapes) {
    assert.ok(s.dropY < 0, `expected ${s.id} to start above top edge`);
    assert.equal(s.restitution, 0.78);
    if (s.cluster === 'left') {
      assert.ok(s.dropX < 1440 * 0.42, `${s.id} should spawn in left cluster`);
    } else {
      assert.ok(s.dropX > 1440 * 0.58, `${s.id} should spawn in right cluster`);
    }
  }
});

test('buildPhysicsShapeDescriptors scales down cleanly and stays inside mobile bounds', () => {
  const desktop = buildPhysicsShapeDescriptors(1440, 800);
  const mobile = buildPhysicsShapeDescriptors(390, 700);
  assert.ok(mobile.length >= 10 && mobile.length <= 12);
  assert.ok(mobile[0].width < desktop[0].width);

  for (const s of mobile) {
    assert.ok(s.dropX > 0 && s.dropX < 390);
    assert.ok(s.settledY > 0 && s.settledY < 700);
  }
});

test('computeMagneticOffset clamps cursor pull strictly within maxOffset bounds', async () => {
  const { computeMagneticOffset } = await import('./portfolioLogic');
  const rect = { left: 100, top: 200, width: 120, height: 40 };

  assert.deepEqual(computeMagneticOffset(160, 220, rect, 4), { x: 0, y: 0 });
  assert.deepEqual(computeMagneticOffset(220, 240, rect, 4), { x: 4, y: 4 });
  assert.deepEqual(computeMagneticOffset(40, 140, rect, 4), { x: -4, y: -4 });
  assert.deepEqual(computeMagneticOffset(190, 210, rect, 4), { x: 2, y: -2 });
  assert.deepEqual(
    computeMagneticOffset(150, 210, { left: 0, top: 0, width: 0, height: 40 }, 4),
    { x: 0, y: 0 }
  );
});

test('Languages & Development skill card aligns 100% with marquee developer tools without duplicating design tools', () => {
  const allMarqueeTools = [...MARQUEE_TOP_ROW_NAMES, ...MARQUEE_BOTTOM_ROW_NAMES];
  const result = checkSkillMarqueeAlignment(allMarqueeTools, SKILL_GROUPS);

  assert.equal(result.isAligned, true);
  assert.deepEqual(result.missingFromDevCard, []);
  assert.deepEqual(result.duplicatedDesignTools, []);

  const devGroup = SKILL_GROUPS.find((g) => g.id === 'languages-development');
  assert.deepEqual(
    devGroup?.items.map((item) => item.name),
    [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Python',
      'Kotlin',
      'Java',
      'Git',
      'GitHub',
      'Vercel',
    ]
  );

  const designGroup = SKILL_GROUPS.find((g) => g.id === 'design-prototyping');
  assert.deepEqual(
    designGroup?.items.map((item) => item.name),
    ['Figma', 'Canva']
  );
});

