import copyToClipboard from '../copyToClipboard/index.js';

const copySelectedJson = (editorInstances) => {
    const value = editorInstances?.selectedJson?.getValue();
    const copyButton = document.getElementById('copySelectedJsonButtonId');

    return copyToClipboard(value, copyButton);
};

export default copySelectedJson;
