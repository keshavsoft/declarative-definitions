const pluralize = (count, singular, plural = `${singular}s`) =>
    `${count} ${count === 1 ? singular : plural}`;

const summarizeEmptySelection = () => ({
    label: 'No selection',
    details: 'Choose a main key to inspect'
});

const summarizeMainKey = (mainKey, mainKeyJson) => {
    const subKeys = Object.keys(mainKeyJson || {});
    const withBaseCount = subKeys.filter((key) => Boolean(mainKeyJson[key]?.baseFromSpec?.trim())).length;

    return {
        label: mainKey,
        details: `${pluralize(subKeys.length, 'sub-key')} · ${withBaseCount} with baseFromSpec`
    };
};

const summarizeDefinition = (mainKey, subKey, definition) => {
    const baseFromSpec = definition?.baseFromSpec?.trim();
    const baseLabel = baseFromSpec ? `baseFromSpec: ${baseFromSpec}` : 'no baseFromSpec';

    const instructionTypes = Array.isArray(definition?.['instructions-type'])
        ? definition['instructions-type']
        : [];

    let instructionLabel;
    if (instructionTypes.length > 0) {
        const singleCount = instructionTypes.filter((item) => item?.type?.trim() === 'single').length;
        const multiCount = instructionTypes.filter((item) => item?.type?.trim() === 'multi').length;
        instructionLabel = `${pluralize(instructionTypes.length, 'instruction')} (${singleCount} single, ${multiCount} multi)`;
    } else {
        const rawCount = Array.isArray(definition?.instructions) ? definition.instructions.length : 0;
        instructionLabel = pluralize(rawCount, 'instruction');
    }

    return {
        label: `${mainKey}.${subKey}`,
        details: `${baseLabel} · ${instructionLabel}`
    };
};

export { summarizeEmptySelection, summarizeMainKey, summarizeDefinition };
