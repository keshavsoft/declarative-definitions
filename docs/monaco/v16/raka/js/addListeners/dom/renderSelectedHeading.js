const renderSelectedHeading = (mainKey, subKey) => {
    const headingEl = document.getElementById('showSelectedJsonId');
    if (!headingEl) return;

    const parts = [mainKey, subKey].filter(Boolean);
    const nodes = [];

    parts.forEach((part, index) => {
        if (index > 0) {
            nodes.push(document.createTextNode(' - '));
        }

        const span = document.createElement('span');
        span.className = 'copy-key-label';
        span.setAttribute('role', 'button');
        span.setAttribute('tabindex', '0');
        span.style.cursor = 'pointer';
        span.title = 'Click to copy';
        span.textContent = part;
        nodes.push(span);
    });

    headingEl.replaceChildren(...nodes);
};

export default renderSelectedHeading;
