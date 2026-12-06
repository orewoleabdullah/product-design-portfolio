import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACHIEVEMENT_HIGHLIGHTS,
  COMMUNITY_LEADERSHIP,
  MARQUEE_BOTTOM_ROW_NAMES,
  MARQUEE_TOP_ROW_NAMES,
  MORE_EXPLORATIONS,
  PERSONAL_INFO,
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
  formatSlideCounter,
  getFlagshipProjects,
  getProjectImages,
  getVisibleProjects,
  validateContactForm,
} from './portfolioLogic';
import { buildPhysicsShapeDescriptors } from './physicsShapes';

test('filterProjects supports All and all 4 archive categories', () => {
  const all = filterProjects(PROJECTS, 'All');
  assert.equal(all.length, 9);
  assert.equal(all[0].id, 'gradepoint');

  assert.deepEqual(
    filterProjects(PROJECTS, 'Web & Full-Stack').map((p) => p.id),
    ['gradepoint', 'campuspath', 'kopo', 'konect']
  );

  assert.deepEqual(
    filterProjects(PROJECTS, 'Mobile Apps').map((p) => p.id),
    ['dhikr-counter']
  );

  assert.deepEqual(
    filterProjects(PROJECTS, 'UI/UX Design').map((p) => p.id),
    ['shopee', 'smart-trackboard']
  );

  const graphics = filterProjects(PROJECTS, 'Graphic & Brand Design');
  assert.deepEqual(
    graphics.map((p) => p.id),
    ['orion-brand-identity', 'sheikh-shafii-lecture-app-posters']
  );
  assert.equal(graphics[0].images.length, 4);
  assert.equal(graphics[1].images.length, 7);
});

test('getFlagshipProjects returns strictly the 4 homepage flagship projects', () => {
  const flagship = getFlagshipProjects(PROJECTS);
  assert.deepEqual(
    flagship.map((p) => p.id),
    ['gradepoint', 'dhikr-counter', 'campuspath', 'kopo']
  );

  const visible = getVisibleProjects(PROJECTS, 'All', false);
  assert.equal(visible.length, 4);
});

test('getProjectImages and formatSlideCounter handle multi-slide and single-slide entries', () => {
  const orion = PROJECTS.find((p) => p.id === 'orion-brand-identity');
  assert.ok(orion);
  assert.equal(getProjectImages(orion).length, 4);
  assert.equal(formatSlideCounter(0, 4), '01 / 04');
  assert.equal(formatSlideCounter(2, 4), '03 / 04');
  assert.equal(formatSlideCounter(9, 4), '04 / 04');
});

test('MORE_EXPLORATIONS includes 3 balanced cards (AI/ML, Mobile Applications, Full-Stack Systems) and excludes removed items', () => {
  assert.equal(MORE_EXPLORATIONS.length, 3);

  const [aiml, mobile, fullstack] = MORE_EXPLORATIONS;
  assert.match(aiml.title, /AI\/ML Exploration/i);
  assert.equal(aiml.metadata, 'Artificial Intelligence · Machine Learning');
  assert.deepEqual(aiml.tags, [
    'AI Chatbots',
    'Computer Vision',
    'Big Data ML (Apache Spark)',
    'Deep Learning',
    'MLOps',
  ]);

  assert.match(mobile.title, /Mobile Applications/i);
  assert.equal(mobile.metadata, 'Mobile Development · Android');
  assert.deepEqual(mobile.tags, [
    'Kotlin',
    'Jetpack Compose',
    'Android SDK',
    'Offline-First',
  ]);

  assert.match(fullstack.title, /Full-Stack Systems/i);
  assert.equal(fullstack.metadata, 'Full-Stack · Backend & Databases');
  assert.deepEqual(fullstack.tags, [
    'Python',
    'Flask',
    'SQLite',
    'Next.js',
    'API Design',
  ]);

  const allTitles = MORE_EXPLORATIONS.map((entry) => entry.title).join(' ');
  assert.ok(!/ilé|konect|campushub|money wise/i.test(allTitles));
});

test('formatProjectMetadata formats clean unboxed metadata line', () => {
  assert.equal(
    formatProjectMetadata(PROJECTS[0]),
    'Live Project · Web Application'
  );
  assert.equal(
    formatProjectMetadata(PROJECTS[1]),
    'Mobile Development · Android'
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

test('Skill cards align with marquee, achievements include dates and exclude Aspire/TDN, and community omits removed entries', () => {
  const allMarqueeTools = [...MARQUEE_TOP_ROW_NAMES, ...MARQUEE_BOTTOM_ROW_NAMES];
  const result = checkSkillMarqueeAlignment(allMarqueeTools, SKILL_GROUPS);

  assert.equal(result.isAligned, true);
  assert.deepEqual(result.missingFromSkillCards, []);
  assert.equal(SKILL_GROUPS.length, 4);

  assert.equal(ACHIEVEMENT_HIGHLIGHTS.length, 3);
  for (const achievement of ACHIEVEMENT_HIGHLIGHTS) {
    assert.ok(achievement.date.trim().length > 0);
    assert.ok(!/aspire|design network|tdn/i.test(achievement.title + ' ' + achievement.summary));
  }

  assert.equal(COMMUNITY_LEADERSHIP.length, 3);
  const gdg = COMMUNITY_LEADERSHIP.find((item) => item.id === 'gdg-oau');
  assert.ok(gdg);
  assert.equal(gdg.organization, 'GDG OAU');
  assert.equal(gdg.role, 'Build With AI Volunteer (BWAI)');

  const communityText = COMMUNITY_LEADERSHIP.map(
    (item) => `${item.role} ${item.organization}`
  ).join(' ');
  assert.ok(!/markazud|assembly of muslim|pre-series/i.test(communityText));
});

test('stepMarqueeProgress wraps seamlessly in [-50, 0) and accelerates with scroll velocity', async () => {
  const { stepMarqueeProgress } = await import('./portfolioLogic');

  const baseStep = stepMarqueeProgress(0, 'left', 50, 28, 0);
  const boostedStep = stepMarqueeProgress(0, 'left', 50, 28, 2);
  assert.ok(baseStep < 0 && baseStep > -50);
  assert.ok(Math.abs(boostedStep) > Math.abs(baseStep));

  const wrappedLeft = stepMarqueeProgress(-49.98, 'left', 50, 28, 1);
  assert.ok(wrappedLeft <= 0 && wrappedLeft > -50);

  const wrappedRight = stepMarqueeProgress(-0.01, 'right', 50, 32, 1);
  assert.ok(wrappedRight < 0 && wrappedRight >= -50);
});

test('computeTimelineDotThreshold returns monotonically increasing normalized thresholds', async () => {
  const { computeTimelineDotThreshold } = await import('./portfolioLogic');
  const first = computeTimelineDotThreshold(0, 3);
  const second = computeTimelineDotThreshold(1, 3);
  const third = computeTimelineDotThreshold(2, 3);
  assert.ok(first > 0 && first < second && second < third && third < 1);
  assert.equal(computeTimelineDotThreshold(0, 1), 0.12);
});

test('PERSONAL_INFO exposes valid WhatsApp direct chat link', () => {
  assert.equal(PERSONAL_INFO.whatsappUrl, 'https://wa.link/e1yayv');
  assert.equal(PERSONAL_INFO.whatsappLabel, 'WhatsApp');
});

test('computeActiveProcessCardIndex highlights centered stacked card on mobile and progresses across desktop row', async () => {
  const { computeActiveProcessCardIndex } = await import('./portfolioLogic');

  // Stacked mobile cards inside an 844px viewport: card index 1 is centered near 422px
  const stackedMobile = [
    { top: 20, height: 260 },
    { top: 300, height: 260 },
    { top: 580, height: 260 },
    { top: 860, height: 260 },
  ];
  assert.equal(computeActiveProcessCardIndex(stackedMobile, 844), 1);

  // Desktop 4-column row: sweeps 0 -> 3 as row travels upward through viewport
  const desktopEarly = [
    { top: 540, height: 260 },
    { top: 540, height: 260 },
    { top: 540, height: 260 },
    { top: 540, height: 260 },
  ];
  const desktopLate = [
    { top: 120, height: 260 },
    { top: 120, height: 260 },
    { top: 120, height: 260 },
    { top: 120, height: 260 },
  ];
  assert.equal(computeActiveProcessCardIndex(desktopEarly, 900), 0);
  assert.equal(computeActiveProcessCardIndex(desktopLate, 900), 3);

  // Off-screen cards return null
  assert.equal(
    computeActiveProcessCardIndex([{ top: 980, height: 260 }], 900),
    null
  );
});

test('resolveAppRoute resolves /, /projects, and /story routes including trailing slashes', async () => {
  const { resolveAppRoute } = await import('./portfolioLogic');
  assert.equal(resolveAppRoute('/'), '/');
  assert.equal(resolveAppRoute('/projects'), '/projects');
  assert.equal(resolveAppRoute('/projects/'), '/projects');
  assert.equal(resolveAppRoute('/story'), '/story');
  assert.equal(resolveAppRoute('/story/'), '/story');
  assert.equal(resolveAppRoute('/unknown-path'), '/');
});

test('computeActiveStoryChapter returns the deepest chapter at or above the activation offset', async () => {
  const { computeActiveStoryChapter } = await import('./portfolioLogic');
  const offsets = [
    { id: 'chapter-introduction', top: -420 },
    { id: 'chapter-academic-journey', top: 90 },
    { id: 'chapter-design-development', top: 380 },
  ];
  assert.equal(computeActiveStoryChapter(offsets, 160), 'chapter-academic-journey');
  assert.equal(
    computeActiveStoryChapter([{ id: 'chapter-introduction', top: 300 }], 160),
    'chapter-introduction'
  );
});

test('Story data defines all 10 chapters, 6 beliefs, closing quote, and excludes omitted entities', async () => {
  const story = await import('../data/story');
  assert.equal(story.STORY_CHAPTERS.length, 10);
  assert.equal(story.STORY_BELIEFS.length, 6);
  assert.equal(story.STORY_PROJECT_MILESTONES.length, 4);
  assert.ok(story.STORY_INTRO_PARAGRAPHS[0].includes("I'm Abdullah Maruf Orewole"));
  assert.ok(story.STORY_CLOSING_QUOTE.quote.includes("I'm not trying to have everything figured out"));

  const serialized = JSON.stringify(story);
  assert.equal(/campushub|aspire leaders|design network|\btdn\b|markazud/i.test(serialized), false);
});

test('Site-wide corrections apply cleanly across portfolio and story data', async () => {
  const story = await import('../data/story');

  const ncdmbHome = ACHIEVEMENT_HIGHLIGHTS.find((item) => item.id === 'ncdmb-essay');
  assert.ok(ncdmbHome);
  assert.equal(
    ncdmbHome.title,
    'Top 10 Finalist — NCDMB Annual National Undergraduate Essay Competition (10th Edition, 2026)'
  );
  assert.ok(
    ncdmbHome.summary.includes(
      'Promoting Manufacturing for Sustainable Local Content Development in Nigeria'
    )
  );
  assert.equal(/Impact of 15 Years of Local Content Policy/i.test(ncdmbHome.summary), false);

  const ncdmbStory = story.STORY_COMPETITIONS.find((item) => item.id === 'ncdmb');
  assert.ok(ncdmbStory);
  assert.equal(
    ncdmbStory.title,
    'Top 10 Finalist — NCDMB Annual National Undergraduate Essay Competition (10th Edition, 2026)'
  );
  assert.ok(
    ncdmbStory.detail.includes(
      '"Promoting Manufacturing for Sustainable Local Content Development in Nigeria,"'
    )
  );
  assert.equal(/From Local Content to Local Capability/i.test(ncdmbStory.detail), false);

  const fatemsaHome = ACHIEVEMENT_HIGHLIGHTS.find((item) => item.id === 'fatemsa-chargevault');
  assert.ok(fatemsaHome);
  assert.equal(fatemsaHome.date, 'July 2026');

  const fatemsaStory = story.STORY_COMPETITIONS.find((item) => item.id === 'fatemsa');
  assert.ok(fatemsaStory);
  assert.ok(fatemsaStory.badge.includes('July 2026'));

  const dtaHome = ACHIEVEMENT_HIGHLIGHTS.find((item) => item.id === 'dta-aiml-scholarship');
  assert.ok(dtaHome);
  for (const term of ['Apache Spark', 'TensorFlow', 'PyTorch', 'Cloud ML', 'MLOps']) {
    assert.ok(dtaHome.summary.includes(term), `Missing ${term} in home DTA summary`);
    assert.ok(
      story.STORY_AI_PARAGRAPHS[1].includes(term),
      `Missing ${term} in story AI paragraph`
    );
  }

  const frontendCard = SKILL_GROUPS.find((g) => g.id === 'frontend-frameworks');
  assert.ok(frontendCard);
  assert.ok(frontendCard.items.some((i) => i.name === 'TypeScript'));
  assert.ok(MARQUEE_TOP_ROW_NAMES.includes('TypeScript'));
  assert.ok(story.STORY_LEARNING_STACK.includes('TypeScript'));

  const techcrushHome = COMMUNITY_LEADERSHIP.find((c) => c.id === 'techcrush');
  assert.ok(techcrushHome);
  assert.equal(techcrushHome.role, 'TechCrush Campus Innovator');

  const techcrushStory = story.STORY_COMMUNITY_ITEMS.find((c) => c.id === 'techcrush');
  assert.ok(techcrushStory);
  assert.equal(techcrushStory.role, 'TechCrush Campus Innovator');

  const combinedText = `${JSON.stringify(ACHIEVEMENT_HIGHLIGHTS)} ${JSON.stringify(COMMUNITY_LEADERSHIP)} ${JSON.stringify(story)}`;
  assert.equal(/Campus Innovators 14-Day Challenge Participant/i.test(combinedText), false);
});

test('CampusPath uses attached screenshot inside browser showcase frame', () => {
  const campuspath = PROJECTS.find((p) => p.id === 'campuspath');
  assert.ok(campuspath);
  assert.equal(campuspath.coverImage, '/assets/aistudio/image_620bffe2.png');
  assert.deepEqual(campuspath.images, ['/assets/aistudio/image_620bffe2.png']);
  assert.equal(campuspath.showcaseVariant, 'browser');
  assert.equal(campuspath.browserUrl, 'campuspath.app');
});

test('Dhikr Counter uses Dark and Light screenshots inside dual-phone showcase and 2-slide modal gallery', () => {
  const dhikr = PROJECTS.find((p) => p.id === 'dhikr-counter');
  assert.ok(dhikr);
  assert.equal(dhikr.coverImage, '/assets/aistudio/image_238e10c2.png');
  assert.deepEqual(dhikr.images, [
    '/assets/aistudio/image_238e10c2.png',
    '/assets/aistudio/image_03ffa61b.png',
  ]);
  assert.equal(dhikr.showcaseVariant, 'dual-phone');
});

test('Ilé project is completely removed while Ile-Ife location remains preserved', () => {
  assert.equal(PROJECTS.some((p) => p.id === 'ile' || /\bilé\b/i.test(p.title)), false);
  assert.equal(/project_ile_showcase/i.test(JSON.stringify(PROJECTS)), false);
  assert.ok(PERSONAL_INFO.location.includes('Ile-Ife'));
});

test('Kopo uses attached landing screenshot inside kopo.app browser frame and updated Figma prototype URL site-wide', async () => {
  const story = await import('../data/story');
  const expectedUrl =
    'https://www.figma.com/proto/y6zMd0K2FrVZKXRf7UlyC3/KOPO---Abdullah---NACOS-Bootcamp?node-id=66-2&t=YdSCXI1SkkZnaMja-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1';
  const expectedImage =
    '/assets/aistudio/_250D82A6-2FB7-4CA6-851E-9A7D7A1A3C90__ef113bea.png';

  const kopo = PROJECTS.find((p) => p.id === 'kopo');
  assert.ok(kopo);
  assert.equal(kopo.coverImage, expectedImage);
  assert.deepEqual(kopo.images, [expectedImage]);
  assert.equal(kopo.showcaseVariant, 'browser');
  assert.equal(kopo.browserUrl, 'kopo.app');
  assert.equal(Boolean(kopo.browserCropScrollbar), false);
  assert.equal(kopo.primaryUrl, expectedUrl);
  assert.equal(kopo.primaryLabel, 'View Prototype');
  assert.equal(kopo.figmaUrl, expectedUrl);

  const kopoMilestone = story.STORY_PROJECT_MILESTONES.find(
    (m) => m.id === 'kopo'
  );
  assert.ok(kopoMilestone);
  assert.equal(kopoMilestone.url, expectedUrl);
  assert.equal(kopoMilestone.linkLabel, 'View Prototype');

  const combined = `${JSON.stringify(PROJECTS)} ${JSON.stringify(story)}`;
  assert.equal(/project_kopo_showcase/i.test(combined), false);
  assert.equal(/figma\.com\/design\/y6zMd0K2FrVZKXRf7UlyC3/i.test(combined), false);
});

test('GradePoint preserves existing artwork inside unified dark browser showcase frame', () => {
  const gradepoint = PROJECTS.find((p) => p.id === 'gradepoint');
  assert.ok(gradepoint);
  assert.equal(
    gradepoint.coverImage,
    '/assets/aistudio/GPA_Calculator_Free_42ffb770.png'
  );
  assert.deepEqual(gradepoint.images, [
    '/assets/aistudio/GPA_Calculator_Free_42ffb770.png',
  ]);
  assert.equal(gradepoint.showcaseVariant, 'browser');
  assert.equal(gradepoint.browserUrl, 'gradepoint');
  assert.equal(gradepoint.browserViewportBgClass, 'bg-[#0C1226]');
});

test('Sheikh Shafii 7-slide campaign uses all 7 posters, captions, and uncropped object-contain framing', () => {
  const campaign = PROJECTS.find(
    (p) => p.id === 'sheikh-shafii-lecture-app-posters'
  );
  assert.ok(campaign);
  assert.equal(campaign.category, 'Graphic & Brand Design');
  assert.equal(campaign.featured, false);
  assert.equal(campaign.images.length, 7);
  assert.equal(campaign.slideCaptions?.length, 7);
  assert.equal(campaign.coverImage, campaign.images[0]);
  assert.ok(campaign.imageFitClass?.includes('object-contain'));
  assert.equal(formatSlideCounter(0, 7), '01 / 07');
  assert.equal(formatSlideCounter(6, 7), '07 / 07');
});




