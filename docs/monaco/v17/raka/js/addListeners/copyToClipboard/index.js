const copyToClipboard = async (text, feedbackEl, feedbackText = 'Copied!', stateEl = feedbackEl) => {
    if (!text) return;

    await navigator.clipboard.writeText(text);

    if (!feedbackEl) return;

    if (!feedbackEl.dataset.originalText) {
        feedbackEl.dataset.originalText = feedbackEl.textContent;
    }

    clearTimeout(Number(feedbackEl.dataset.copyTimerId));
    feedbackEl.textContent = feedbackText;
    stateEl?.classList.add('is-copied');

    feedbackEl.dataset.copyTimerId = String(setTimeout(() => {
        feedbackEl.textContent = feedbackEl.dataset.originalText;
        delete feedbackEl.dataset.originalText;
        delete feedbackEl.dataset.copyTimerId;
        stateEl?.classList.remove('is-copied');
    }, 1200));
};

export default copyToClipboard;
