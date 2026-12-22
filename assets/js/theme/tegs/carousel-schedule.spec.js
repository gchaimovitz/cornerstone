import {
    getTorontoDate,
    isValidScheduleDate,
    isSlideScheduled,
} from './carousel-schedule';

describe('TEGS carousel scheduling', () => {
    const today = '2026-12-26';

    describe('Slide eligibility', () => {
        test.each([
            ['No scheduling dates', '', '', true],
            ['Future start date', '2026-12-27', '', false],
            ['Start date is today', today, '', true],
            ['Past start date', '2026-12-25', '', true],
            ['Future end date', '', '2026-12-31', true],
            ['End date is today', '', today, true],
            ['Expired yesterday', '', '2026-12-25', false],
            ['Within date range', '2026-12-24', '2026-12-31', true],
            ['Single-day promotion', today, today, true],
            ['Reversed date range', '2026-12-31', today, false],
            ['Invalid start date', 'invalid', '', false],
            ['Invalid end date', '', '2026-02-30', false],
            ['Whitespace only', ' ', ' ', true],
            ['Surrounding whitespace', ` ${today} `, '', true],
        ])('%s', (description, start, end, expected) => {
            expect(isSlideScheduled(start, end, today)).toBe(expected);
        });
    });

    describe('Date validation', () => {
        test.each([
            ['2028-02-29', true],
            ['2026-02-29', false],
            ['2026-02-30', false],
            ['2026-04-31', false],
            ['2026-13-01', false],
            ['2026-00-01', false],
            ['2026-12-00', false],
            ['2026-12-32', false],
            ['2026-12-26', true],
            ['2026-1-01', false],
            ['12/26/2026', false],
            ['', false],
        ])('%s is valid: %s', (date, expected) => {
            expect(isValidScheduleDate(date)).toBe(expected);
        });
    });

    describe('Toronto timezone', () => {
        test.each([
            ['2026-12-26T04:59:59Z', '2026-12-25'],
            ['2026-12-26T05:00:00Z', '2026-12-26'],
            ['2026-07-01T03:59:59Z', '2026-06-30'],
            ['2026-07-01T04:00:00Z', '2026-07-01'],
        ])('%s resolves to %s', (timestamp, expected) => {
            expect(getTorontoDate(new Date(timestamp))).toBe(expected);
        });
    });
});