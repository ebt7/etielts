import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURATED_BAND_UPGRADES,
  detectLiveBandUpgrades,
  getCuratedUpgradesByCategory,
} from './bandUpgradeDiff';

test('CURATED_BAND_UPGRADES contains 15 transformations across Task 1, Task 2, and Speaking', () => {
  assert.ok(CURATED_BAND_UPGRADES.length >= 15);
  assert.equal(getCuratedUpgradesByCategory('writing_task_1').length, 5);
  assert.equal(getCuratedUpgradesByCategory('writing_task_2').length, 5);
  assert.equal(getCuratedUpgradesByCategory('speaking').length, 5);
  assert.equal(getCuratedUpgradesByCategory('all').length, CURATED_BAND_UPGRADES.length);

  for (const item of CURATED_BAND_UPGRADES) {
    assert.ok(item.band7Segments.some((s) => s.highlight === 'weak'));
    assert.ok(item.band9Segments.some((s) => s.highlight === 'strong'));
    assert.ok(item.whyHigher.length > 10);
  }
});

test('detectLiveBandUpgrades scans user essay sentences and replaces multiple Band 6-7 phrases cleanly', () => {
  const sampleEssay =
    'Nowadays, public transport is very important for big cities. In my opinion, a lot of cars cause a big problem and because of this air quality suffers. More and more commuters need reliable trains that are good for the environment.';

  const pairs = detectLiveBandUpgrades(sampleEssay, 'writing_task_2');
  assert.equal(pairs.length, 3);

  // Sentence 1: Nowadays + very important
  assert.equal(pairs[0].source, 'live');
  assert.match(pairs[0].band9Plain, /^In the contemporary era, public transport is paramount for big cities\.$/);
  assert.deepEqual(
    pairs[0].band7Segments.filter((s) => s.highlight === 'weak').map((s) => s.text),
    ['Nowadays', 'very important']
  );
  assert.deepEqual(
    pairs[0].band9Segments.filter((s) => s.highlight === 'strong').map((s) => s.text),
    ['In the contemporary era', 'paramount']
  );

  // Sentence 2: In my opinion + a lot of + a big problem + because of this
  assert.match(pairs[1].band9Plain, /^From my perspective, a substantial number of cars cause a pressing challenge and consequently air quality suffers\.$/);

  // Sentence 3: More and more + good for
  assert.match(pairs[2].band9Plain, /^An increasing number of commuters need reliable trains that are conducive to the environment\.$/);
});

test('detectLiveBandUpgrades handles Task 1 trends and Speaking idiomatic phrasing without duplicating identical sentences', () => {
  const task1Text =
    'Solar power went up from 10% to 45%, while coal decreased a lot. Solar power went up from 10% to 45%, while coal decreased a lot.';
  const wt1Pairs = detectLiveBandUpgrades(task1Text, 'writing_task_1');
  assert.equal(wt1Pairs.length, 1);
  assert.match(wt1Pairs[0].band9Plain, /surged markedly/);
  assert.match(wt1Pairs[0].band9Plain, /declined precipitously/);

  const speakingText =
    'I very like listening to podcasts when I travel. Also, I think that learning languages is very good for your career.';
  const spPairs = detectLiveBandUpgrades(speakingText, 'speaking');
  assert.equal(spPairs.length, 2);
  assert.match(spPairs[0].band9Plain, /I have a genuine passion for listening to podcasts/);
  assert.match(spPairs[1].band9Plain, /I would argue that learning languages is highly beneficial for your career/);
});

test('detectLiveBandUpgrades returns empty array for empty or clean advanced prose', () => {
  assert.deepEqual(detectLiveBandUpgrades('', 'writing_task_2'), []);
  assert.deepEqual(
    detectLiveBandUpgrades(
      'Notwithstanding the proliferation of autonomous transit, metropolitan policymakers face formidable infrastructural constraints.',
      'writing_task_2'
    ),
    []
  );
});
