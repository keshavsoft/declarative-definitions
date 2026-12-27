import readSelectedKeys from './dom/readSelectedKeys.js';
import renderSelectedHeading from './dom/renderSelectedHeading.js';
import renderSubKeyOptions from './dom/renderSubKeyOptions.js';
import renderEditorFooter from './dom/renderEditorFooter.js';
import setOpenSpecBaseState from './dom/setOpenSpecBaseState.js';
import setCopyJsonState from './dom/setCopyJsonState.js';
import {
    summarizeEmptySelection,
    summarizeMainKey,
    summarizeDefinition
} from './summarize/selectionSummary.js';
import copySelectedJson from './copySelectedJson/index.js';
import openSpecBase from './openSpecBase/index.js';
import {
    clearInstructionTypeButtons,
    renderInstructionTypeButtons
} from './instructionTypeButtons/index.js';

export const createActions = (editorInstances, definitions) => {
    const resetToEmpty = () => {
        renderSelectedHeading();
        clearInstructionTypeButtons();
        renderSubKeyOptions(null);
        setOpenSpecBaseState(false);
        setCopyJsonState(false);
        editorInstances.selectedJson.setValue('{}');
        renderEditorFooter('selectedEditorFooter', summarizeEmptySelection());
    };

    const showMainKeyOverview = (mainKey, mainKeyJson) => {
        renderSelectedHeading(mainKey);
        clearInstructionTypeButtons();
        setOpenSpecBaseState(false);
        setCopyJsonState(true);
        editorInstances.selectedJson.setValue(JSON.stringify(mainKeyJson, null, 2));
        renderEditorFooter('selectedEditorFooter', summarizeMainKey(mainKey, mainKeyJson));
    };

    return {
        showSubKeys: () => {
            const { mainKey } = readSelectedKeys();
            const mainKeyJson = definitions?.[mainKey];

            if (!mainKeyJson) {
                resetToEmpty();
                return;
            }

            renderSubKeyOptions(mainKeyJson);
            showMainKeyOverview(mainKey, mainKeyJson);
        },

        showDefinition: () => {
            const { mainKey, subKey } = readSelectedKeys();
            const mainKeyJson = definitions?.[mainKey];

            if (!mainKeyJson) {
                resetToEmpty();
                return;
            }

            const definition = mainKeyJson?.[subKey];

            if (!definition) {
                showMainKeyOverview(mainKey, mainKeyJson);
                return;
            }

            renderSelectedHeading(mainKey, subKey);
            setOpenSpecBaseState(Boolean(definition?.baseFromSpec?.trim()));
            setCopyJsonState(true);
            editorInstances.selectedJson.setValue(JSON.stringify(definition, null, 2));
            renderInstructionTypeButtons(definition['instructions-type']);
            renderEditorFooter('selectedEditorFooter', summarizeDefinition(mainKey, subKey, definition));
        },

        copySelectedJson: () => copySelectedJson(editorInstances),
        openSpecBase: () => openSpecBase(editorInstances)
    };
};

export default createActions;
