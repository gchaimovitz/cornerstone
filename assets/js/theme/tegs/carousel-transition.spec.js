import { getCarouselTransition } from './carousel-transition';

describe('TEGS carousel transitions', () => {
    describe('Transition types', () => {
        test.each([
            ['fade', true, 600],
            ['slide', false, 600],
            ['none', false, 0],
            [undefined, true, 600],
            ['', true, 600],
            ['invalid', true, 600],
        ])('Transition type: %s', (type, fade, speed) => {
            expect(getCarouselTransition(type, '600')).toEqual({
                fade,
                speed,
                cssEase: 'ease-in-out',
            });
        });
    });

    describe('Transition duration validation', () => {
        test.each([
            ['0', 0],
            ['300', 300],
            ['600', 600],
            ['1000', 1000],
            ['2000', 2000],
            ['3000', 2000],
            ['-100', 600],
            ['invalid', 600],
            ['Infinity', 600],
            ['', 600],
            ['   ', 600],
            [undefined, 600],
            [null, 600],
            [750, 750],
        ])('Transition duration: %s', (input, expected) => {
            expect(getCarouselTransition('fade', input).speed)
                .toBe(expected);
        });
    });

    describe('Reduced motion', () => {
        test.each([
            'fade',
            'slide',
            'none',
            undefined,
        ])('Reduced motion with transition: %s', (type) => {
            expect(getCarouselTransition(type, '600', true))
                .toEqual({
                    fade: false,
                    speed: 0,
                    cssEase: 'ease-in-out',
                });
        });
    });

    describe('Instant transitions', () => {
        test.each([
            '600',
            '2000',
            'invalid',
            undefined,
        ])('None ignores transition duration: %s', (duration) => {
            expect(getCarouselTransition('none', duration))
                .toEqual({
                    fade: false,
                    speed: 0,
                    cssEase: 'ease-in-out',
                });
        });
    });
});