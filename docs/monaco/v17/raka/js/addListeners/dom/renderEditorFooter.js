const renderEditorFooter = (elementId, { label, details } = {}) => {
    const footerEl = document.getElementById(elementId);
    if (!footerEl) return;

    const labelEl = document.createElement('strong');
    labelEl.textContent = label || '';

    const detailsEl = document.createElement('span');
    detailsEl.textContent = details || '';

    footerEl.replaceChildren(labelEl, detailsEl);
};

export default renderEditorFooter;
