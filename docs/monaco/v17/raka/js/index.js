import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import renderEditorFooter from './addListeners/dom/renderEditorFooter.js';
import summarizeDefinitions from './addListeners/summarize/definitionsSummary.js';
import { summarizeEmptySelection } from './addListeners/summarize/selectionSummary.js';

const DEFINITIONS_URL = 'https://keshavsoft.github.io/declarative-definitions/json/v13/definitions.json';

const showSourceUrl = (url) => {
    const linkEl = document.getElementById('definitionsSourceLink');
    if (!linkEl) return;

    linkEl.href = url;
    linkEl.textContent = url;
};

const showMainKeys = (definitions) => {
    const keys = Object.keys(definitions);

    window.ks.jsonRenderers.build.simple.render({
        type: 'selectOptionsOnly',
        raka: keys,
        targetHtmlId: 'mainKeySelect'
    });
};

const start = async () => {
    try {
        showSourceUrl(DEFINITIONS_URL);

        const { default: definitions } = await import(DEFINITIONS_URL, { with: { type: 'json' } });

        showMainKeys(definitions);
        renderEditorFooter('definitionsEditorFooter', summarizeDefinitions(definitions));
        renderEditorFooter('selectedEditorFooter', summarizeEmptySelection());

        const editorInstances = await editors(definitions);

        addListeners(editorInstances, definitions);
    } catch (error) {
        console.error(error);
    }
};

start().then();
