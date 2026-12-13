/**
 * @fileoverview Test cases of "src/js/polyfill.js"
 */
const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

describe('Polyfill', () => {
    // the package used to bring svgxuse: a MutationObserver on the whole page that measured every <use> element 100 ms after each change
    it('does not watch the page for <use> elements, which modern browsers resolve themselves', done => {
        const svg = document.createElementNS(SVG_NAMESPACE, 'svg');
        const use = document.createElementNS(SVG_NAMESPACE, 'use');
        use.setAttribute('href', '#icon');
        spyOn(use, 'getBoundingClientRect').and.callThrough();
        svg.appendChild(use);
        document.body.appendChild(svg);

        setTimeout(() => {
            expect(use.getBoundingClientRect).not.toHaveBeenCalled();
            expect(use.hasAttribute('xlink:href')).toBe(false);
            document.body.removeChild(svg);
            done();
        }, 300);
    });
});
