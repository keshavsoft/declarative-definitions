const pluralize = (count, singular, plural = `${singular}s`) =>
    `${count} ${count === 1 ? singular : plural}`;

const summarizeDefinitions = (definitions) => {
    const mainKeys = Object.keys(definitions || {});
    const subKeyCount = mainKeys.reduce((total, key) => {
        const entry = definitions[key];
        const isPlainObject = entry !== null && typeof entry === 'object' && !Array.isArray(entry);
        return total + (isPlainObject ? Object.keys(entry).length : 0);
    }, 0);
    const lineCount = JSON.stringify(definitions, null, 4).split('\n').length;

    return {
        label: `${pluralize(mainKeys.length, 'main key')} · ${pluralize(subKeyCount, 'sub-key')}`,
        details: pluralize(lineCount, 'line')
    };
};

export default summarizeDefinitions;
