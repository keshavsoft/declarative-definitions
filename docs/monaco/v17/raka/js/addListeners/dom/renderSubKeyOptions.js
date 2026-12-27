const PLACEHOLDER_TEXT = 'Choose a key…';

const createPlaceholderOption = () => {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = PLACEHOLDER_TEXT;
    return option;
};

const renderSubKeyOptions = (definition) => {
    const selectEl = document.getElementById('subKeySelect');
    if (!selectEl) return;

    if (!definition) {
        selectEl.replaceChildren(createPlaceholderOption());
        selectEl.value = '';
        selectEl.disabled = true;
        return;
    }

    const keys = Object.keys(definition);

    window.ks.jsonRenderers.build.simple.render({
        type: 'selectOptionsOnly',
        raka: keys,
        targetHtmlId: 'subKeySelect'
    });

    const hasPlaceholder = Array.from(selectEl.options).some((opt) => opt.value === '');
    if (!hasPlaceholder) {
        selectEl.prepend(createPlaceholderOption());
    }

    selectEl.value = '';
    selectEl.disabled = keys.length === 0;
};

export default renderSubKeyOptions;
