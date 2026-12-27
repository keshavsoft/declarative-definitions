const showSubKeys = (inDefinition) => {
    const keys = Object.keys(inDefinition);

    window.ks.jsonRenderers.build.simple.render({
        type: 'selectOptionsOnly',
        raka: keys,
        targetHtmlId: 'subKeySelect'
    });
};

const showSubKeysButton = (editorInstances, definitions) => {
    const renderButton = document.getElementById('showSubKeysButtonId');

    renderButton.addEventListener('click', () => {
        const select = document.getElementById('mainKeySelect');
        const mainKeyJson = definitions?.[select.value];
        if (!mainKeyJson) return;

        showSubKeys(mainKeyJson);

        editorInstances.definitions.setValue(JSON.stringify(mainKeyJson, null, 2));
    });
};

const showDefinitionsButton = (editorInstances, definitions) => {
    const renderButton = document.getElementById('showDefinitionsButtonId');

    renderButton.addEventListener('click', () => {
        const mainKey = document.getElementById('mainKeySelect')?.value;
        const subKey = document.getElementById('subKeySelect')?.value;

        const toShowDefinition = definitions?.[mainKey]?.[subKey];
        if (!toShowDefinition) return;

        editorInstances.definitions.setValue(JSON.stringify(toShowDefinition, null, 2));
    });
};

const startFunc = (editorInstances, definitions) => {
    showSubKeysButton(editorInstances, definitions);
    showDefinitionsButton(editorInstances, definitions);
};

export default startFunc;
