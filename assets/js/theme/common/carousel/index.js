import 'slick-carousel';
import { getTorontoDate, isSlideScheduled } from '../../tegs/carousel-schedule';
import { getCarouselTransition } from '../../tegs/carousel-transition';

import {
    activatePlayPauseButton,
    analizeSlides,
    arrowAriaLabling,
    dotsSetup,
    getActiveSlideIdxAndSlidesQuantity,
    handleImageAspectRatio,
    handleImageLoad,
    refreshFocus,
    updateTextWithLiveData,
} from './utils';

export const setCarouselState = ({ delegateTarget }, carouselObj) => {
    const carouselObjCurrent = carouselObj || delegateTarget.slick;
    const { $slider } = carouselObjCurrent;

    $slider.data('state', getActiveSlideIdxAndSlidesQuantity(carouselObjCurrent));
};

export const onUserCarouselChange = ({ data }, context, $slider) => {
    const $activeSlider = $slider || data;
    const $parentContainer = $activeSlider.hasClass('productView-thumbnails') ? $activeSlider.parent('.productView-images') : $activeSlider;
    const { activeSlideIdx, slidesQuantity } = $activeSlider.data('state');
    const $carouselContentElement = $('[data-carousel-content-change-message]', $parentContainer);
    const carouselContentAnnounceMessage = updateTextWithLiveData(context.carouselContentAnnounceMessage, (activeSlideIdx + 1), slidesQuantity);

    $carouselContentElement.text(carouselContentAnnounceMessage);
};

export const onSlickCarouselChange = (e, carouselObj, context) => {
    const {
        $dots,
        $slider,
        $prevArrow,
        $nextArrow,
        options: { infinite },
    } = carouselObj;

    const { activeSlideIdx, slidesQuantity } = $slider.data('state') || getActiveSlideIdxAndSlidesQuantity(carouselObj);

    dotsSetup($dots, activeSlideIdx, slidesQuantity, context);
    arrowAriaLabling($prevArrow, $nextArrow, activeSlideIdx, slidesQuantity, infinite, context.carouselArrowAndDotAriaLabel);
    analizeSlides($slider.find('.slick-slide'));
    refreshFocus($prevArrow, $nextArrow, $dots, $slider, activeSlideIdx, slidesQuantity, infinite);

    $slider.data('state', null);
};

export default function (context) {
    $('[data-slick]').each((idx, carousel) => {
        // getting element using find to pass jest test
        const $carousel = $(document).find(carousel);
        if ($carousel.hasClass('tegsCarousel')) {
            if (context.tegsCarouselShowPlayPause !== true) {
                $carousel.find('[data-play-pause-button]').remove();
            }

            // Remove unconfigured banners before Slick initializes.
            $carousel.children('[data-tegs-empty-slide]').remove();

            // Remove future, expired or invalid scheduled banners.
            const today = getTorontoDate();

            $carousel.children('[data-tegs-slide]').each((index, slide) => {
                const $slide = $(slide);
                const startDate = $slide.attr('data-tegs-start-date') || '';
                const endDate = $slide.attr('data-tegs-end-date') || '';

                if (!isSlideScheduled(startDate, endDate, today)) {
                    $slide.remove();
                } else {
                    $slide.removeAttr('data-tegs-schedule-pending');
                }
            });

            const $slides = $carousel.children('[data-tegs-slide]');

            // Do not initialize an empty carousel.
            if (!$slides.length) {
                $carousel.hide();
                return;
            }

            // Prioritize the first valid banner.
            $slides.find('.tegsCarousel-image')
                .attr('loading', 'lazy')
                .removeAttr('fetchpriority');

            $slides.first().find('.tegsCarousel-image')
                .attr('loading', 'eager')
                .attr('fetchpriority', 'high');
        }

        $carousel.on('init breakpoint swipe', setCarouselState);
        $carousel.on('click', '.slick-arrow, .slick-dots', setCarouselState);

        $carousel.on('init breakpoint', (e, carouselObj) => activatePlayPauseButton(e, carouselObj, context));
        $carousel.on('init afterChange', (e, carouselObj) => onSlickCarouselChange(e, carouselObj, context));
        $carousel.on('click', '.slick-arrow, .slick-dots', $carousel, e => onUserCarouselChange(e, context));
        $carousel.on('swipe', (e, carouselObj) => onUserCarouselChange(e, context, carouselObj.$slider));

        if ($carousel.hasClass('heroCarousel')) {
            $carousel.on('init afterChange', handleImageLoad);
            $carousel.on('swipe', handleImageAspectRatio);
            $carousel.on('click', '.slick-arrow, .slick-dots', handleImageAspectRatio);

            // Alternative image styling for IE, which doesn't support objectfit
            if (typeof document.documentElement.style.objectFit === 'undefined') {
                $carousel.find('.heroCarousel-slide').each((index, slide) => {
                    $(slide).addClass('compat-object-fit');
                });
            }
        }

        const isTegsCarousel = $carousel.hasClass('tegsCarousel');

        const isMultipleSlides = isTegsCarousel
            ? $carousel.children('[data-tegs-slide]').length > 1
            : $carousel.children().length > 1;

        const customPaging = isMultipleSlides
            ? () => ('<button data-carousel-dot type="button"></button>')
            : () => {};

        if (isTegsCarousel) {
            const settings = $carousel.data('slick') || {};
            const rawSpeed = Number($carousel.attr('data-tegs-autoplay-speed'));

            settings.autoplaySpeed = Number.isFinite(rawSpeed) && rawSpeed > 0
                ? Math.min(60000, Math.max(3000, rawSpeed))
                : 5000;

            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            // Configure the transition type and duration.
            Object.assign(settings, getCarouselTransition(
                $carousel.attr('data-tegs-transition-type'),
                $carousel.attr('data-tegs-transition-speed'),
                prefersReducedMotion,
            ));

            settings.autoplay = isMultipleSlides
                && settings.autoplay === true
                && !prefersReducedMotion;

            if (prefersReducedMotion) {
                $carousel.find('[data-play-pause-button]')
                    .text(context.carouselPlayPauseButtonPlay)
                    .attr('aria-label', context.carouselPlayPauseButtonAriaPlay);
            }

            settings.arrows = isMultipleSlides && settings.arrows === true;
            settings.dots = isMultipleSlides && settings.dots === true;

            $carousel.data('slick', settings);
        }

        $carousel.slick({
            accessibility: false,
            arrows: isMultipleSlides,
            customPaging,
            dots: isMultipleSlides,
        });
    });
}
