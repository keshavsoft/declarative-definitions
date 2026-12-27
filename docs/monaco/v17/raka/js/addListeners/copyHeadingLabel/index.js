import copyToClipboard from '../copyToClipboard/index.js';

const copyHeadingLabel = (event) => {
    const labelEl = event?.target?.closest('.copy-key-label');
    if (!labelEl) return;

    return copyToClipboard(labelEl.textContent.trim(), labelEl);
};

export default copyHeadingLabel;
