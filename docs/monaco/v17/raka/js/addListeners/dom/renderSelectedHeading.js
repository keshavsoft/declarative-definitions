import copyToClipboard from '../copyToClipboard/index.js';

const createCopyIcon = () => {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.4');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('copy-key-pill-icon');

    const back = document.createElementNS(svgNS, 'path');
    back.setAttribute('d', 'M5.5 4.5V3.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-2');

    const front = document.createElementNS(svgNS, 'rect');
    front.setAttribute('x', '2.5');
    front.setAttribute('y', '4.5');
    front.setAttribute('width', '8');
    front.setAttribute('height', '9');
    front.setAttribute('rx', '1.5');

    svg.append(back, front);
    return svg;
};

const createKeyPill = (keyText) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-key-pill';
    button.title = `Click to copy "${keyText}"`;
    button.setAttribute('aria-label', `Copy ${keyText} to clipboard`);

    const labelSpan = document.createElement('span');
    labelSpan.textContent = keyText;

    button.append(labelSpan, createCopyIcon());
    button.addEventListener('click', () => {
        copyToClipboard(keyText, labelSpan, 'Copied!', button);
    });

    return button;
};

const renderSelectedHeading = (mainKey, subKey) => {
    const headingEl = document.getElementById('showSelectedJsonId');
    if (!headingEl) return;

    const parts = [mainKey, subKey].filter(Boolean);
    if (parts.length === 0) {
        headingEl.textContent = 'selected content';
        return;
    }

    const nodes = [];

    parts.forEach((part, index) => {
        if (index > 0) {
            const sep = document.createElement('span');
            sep.className = 'copy-key-separator';
            sep.textContent = '›';
            sep.setAttribute('aria-hidden', 'true');
            nodes.push(sep);
        }

        nodes.push(createKeyPill(part));
    });

    headingEl.replaceChildren(...nodes);
};

export default renderSelectedHeading;
