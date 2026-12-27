import bindings from './bindings.json' with { type: 'json' };
import createActions from './actions.js';

const startFunc = (editorInstances, definitions) => {
    const boundActions = createActions(editorInstances, definitions);

    bindings.forEach(({ targetId, event, action }) => {
        window.ks.domPrimitive.bindings.bindEvents(
            targetId,
            [{ event, action }],
            boundActions
        );
    });
};

export default startFunc;
