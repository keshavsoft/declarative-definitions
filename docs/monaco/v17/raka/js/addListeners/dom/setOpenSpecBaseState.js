const setOpenSpecBaseState = (hasBaseFromSpec) => {
    const openButton = document.getElementById('openSpecBaseButtonId');
    if (!openButton) return;

    openButton.disabled = !hasBaseFromSpec;
};

export default setOpenSpecBaseState;
