const setCopyJsonState = (canCopy) => {
    const copyButton = document.getElementById('copySelectedJsonButtonId');
    if (!copyButton) return;

    copyButton.disabled = !canCopy;
};

export default setCopyJsonState;
