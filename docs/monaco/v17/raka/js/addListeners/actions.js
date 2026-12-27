import readSelectedKeys from './dom/readSelectedKeys.js';
import renderSelectedHeading from './dom/renderSelectedHeading.js';
import renderSubKeyOptions from './dom/renderSubKeyOptions.js';
import copyHeadingLabel from './copyHeadingLabel/index.js';
import copySelectedJson from './copySelectedJson/index.js';
import openSpecBase from './openSpecBase/index.js';
import {
    clearInstructionTypeButtons,
    renderInstructionTypeButtons
} from './instructionTypeButtons/index.js';

export const createActions = (editorInstances, definitions) => ({
    showSubKeys: () => {
        const { mainKey } = readSelectedKeys();
        const mainKeyJson = definitions?.[mainKey];
        if (!mainKeyJson) return;

        renderSelectedHeading(mainKey);
        clearInstructionTypeButtons();
        renderSubKeyOptions(mainKeyJson);
        editorInstances.selectedJson.setValue(JSON.stringify(mainKeyJson, null, 2));
    },

    showDefinition: () => {
        const { mainKey, subKey } = readSelectedKeys();
        const definition = definitions?.[mainKey]?.[subKey];
        if (!definition) return;

        renderSelectedHeading(mainKey, subKey);
        editorInstances.selectedJson.setValue(JSON.stringify(definition, null, 2));
        renderInstructionTypeButtons(definition['instructions-type']);
    },

    copyHeadingLabel: (event) => copyHeadingLabel(event),
    copySelectedJson: () => copySelectedJson(editorInstances),
    openSpecBase: () => openSpecBase(editorInstances)
});

export default createActions;
