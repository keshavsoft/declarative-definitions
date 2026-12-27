import leftEditor from './left/index.js';
import columnsEditor from './columns/index.js';

const startFunc = async (definitions) => {
    const [definitionsEditor, columns] = await Promise.all([
        leftEditor(definitions),
        columnsEditor()
    ]);

    return { definitions: definitionsEditor, columns };
};

export default startFunc;
