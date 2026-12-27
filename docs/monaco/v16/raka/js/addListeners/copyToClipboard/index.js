const copyToClipboard = async (text, targetEl, feedbackText = 'Copied!') => {
    if (!text) return;

    await navigator.clipboard.writeText(text);

    if (!targetEl) return;

    const originalText = targetEl.textContent;
    targetEl.textContent = feedbackText;
    setTimeout(() => {
        targetEl.textContent = originalText;
    }, 1200);
};

export default copyToClipboard;
