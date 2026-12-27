import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async () => {
    const selectedEditor = new MonacoEditor({
        elementId: 'columnsEditorId',
        language: 'json',
        value: '{}'
    });

    return selectedEditor.initialize();
};

export default startFunc;
