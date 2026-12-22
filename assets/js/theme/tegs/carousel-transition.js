export function getCarouselTransition(
    rawType,
    rawSpeed,
    prefersReducedMotion = false,
) {
    const type = ['fade', 'slide', 'none'].includes(rawType)
        ? rawType
        : 'fade';

    const duration = rawSpeed !== undefined
        && rawSpeed !== null
        && String(rawSpeed).trim() !== ''
        ? Number(rawSpeed)
        : 600;

    const speed = Number.isFinite(duration) && duration >= 0
        ? Math.min(2000, duration)
        : 600;

    return {
        fade: type === 'fade' && !prefersReducedMotion,
        speed: type === 'none' || prefersReducedMotion ? 0 : speed,
        cssEase: 'ease-in-out',
    };
}