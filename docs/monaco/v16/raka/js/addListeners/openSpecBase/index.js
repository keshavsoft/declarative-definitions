const DECLARATIVE_SPEC_BASE_URL = 'https://keshavsoft.github.io/declarative-spec-base/monaco/v6/raka/';

const openSpecBase = (editorInstances) => {
    try {
        const selectedJson = JSON.parse(editorInstances?.selectedJson?.getValue() || '{}');
        const baseFromSpec = selectedJson?.baseFromSpec?.trim();
        if (!baseFromSpec) return;

        const url = `${DECLARATIVE_SPEC_BASE_URL}?mainKey=${encodeURIComponent(baseFromSpec)}`;
        window.open(url, '_blank', 'noopener');
    } catch (error) {
        console.error(error);
    }
};

export default openSpecBase;
