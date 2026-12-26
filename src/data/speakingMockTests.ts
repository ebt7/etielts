import type { SpeakingTest } from '../types/ielts';
import {
  SPEAKING_MOCK_TEST_1,
  SPEAKING_MOCK_TEST_2,
  SPEAKING_MOCK_TEST_3,
  SPEAKING_MOCK_TEST_4,
  SPEAKING_MOCK_TEST_5,
  SPEAKING_MOCK_TESTS_1_TO_5,
} from './speakingMockTests1to5';
import {
  SPEAKING_MOCK_TEST_6,
  SPEAKING_MOCK_TEST_7,
  SPEAKING_MOCK_TEST_8,
  SPEAKING_MOCK_TEST_9,
  SPEAKING_MOCK_TEST_10,
  SPEAKING_MOCK_TESTS_6_TO_10,
} from './speakingMockTests6to10';

export {
  SPEAKING_MOCK_TEST_1,
  SPEAKING_MOCK_TEST_2,
  SPEAKING_MOCK_TEST_3,
  SPEAKING_MOCK_TEST_4,
  SPEAKING_MOCK_TEST_5,
  SPEAKING_MOCK_TEST_6,
  SPEAKING_MOCK_TEST_7,
  SPEAKING_MOCK_TEST_8,
  SPEAKING_MOCK_TEST_9,
  SPEAKING_MOCK_TEST_10,
  SPEAKING_MOCK_TESTS_1_TO_5,
  SPEAKING_MOCK_TESTS_6_TO_10,
};

/**
 * All 10 Serial Speaking Mock Tests extracted verbatim from the real exam PDF
 * paired with verbatim IELTS Speaking V3 (1) (1).pdf answers and natural Band 9 models.
 */
export const SPEAKING_MOCK_TESTS: SpeakingTest[] = [
  ...SPEAKING_MOCK_TESTS_1_TO_5,
  ...SPEAKING_MOCK_TESTS_6_TO_10,
];
