const readSelectedKeys = () => ({
    mainKey: document.getElementById('mainKeySelect')?.value?.trim() || '',
    subKey: document.getElementById('subKeySelect')?.value?.trim() || ''
});

export default readSelectedKeys;
