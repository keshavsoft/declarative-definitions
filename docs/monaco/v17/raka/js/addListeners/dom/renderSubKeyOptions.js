const renderSubKeyOptions = (definition) => {
    const keys = Object.keys(definition);

    window.ks.jsonRenderers.build.simple.render({
        type: 'selectOptionsOnly',
        raka: keys,
        targetHtmlId: 'subKeySelect'
    });
};

export default renderSubKeyOptions;
