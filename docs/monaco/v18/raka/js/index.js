import definitions from "../../../../json/v13/definitions.json" with { type: "json" };

const initialColumns = [
    { columnName: "Patient", width: "50%" },
    { columnName: "Phone", width: "50%" }
];
const allowedSteps = new Set(["buildColgroup", "buildHeader", "buildFooter"]);

const setStatus = (message, isError = false) => {
    const status = document.getElementById("status");
    status.textContent = message;
    status.classList.toggle("text-danger", isError);
};

const loadMonaco = () => new Promise((resolve, reject) => {
    window.require(["vs/editor/editor.main"], () => resolve(window.monaco), reject);
});

const start = async () => {
    const definitionSelect = document.getElementById("definitionSelect");
    const renderButton = document.getElementById("renderButton");
    const keys = Object.keys(definitions.table).filter((key) => {
        const recipe = definitions.table[key];
        return recipe.baseFromSpec &&
            recipe["instructions-type"]?.some((step) => allowedSteps.has(step.key));
    });

    for (const key of keys) {
        const option = document.createElement("option");
        option.value = key;
        option.textContent = `table.${key}`;
        definitionSelect.append(option);
    }
    definitionSelect.value = keys.includes("withFooter") ? "withFooter" : keys[0];

    try {
        const monaco = await loadMonaco();
        monaco.languages.json.jsonDefaults.setDiagnosticsOptions({
            validate: true,
            allowComments: false,
            enableSchemaRequest: false
        });

        const definitionEditor = monaco.editor.create(document.getElementById("definitionEditor"), {
            value: "",
            language: "json",
            theme: "vs",
            automaticLayout: true,
            minimap: { enabled: false },
            readOnly: true,
            scrollBeyondLastLine: false,
            formatOnPaste: true
        });
        const columnsEditor = monaco.editor.create(document.getElementById("columnsEditor"), {
            value: JSON.stringify(initialColumns, null, 2),
            language: "json",
            theme: "vs",
            automaticLayout: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            formatOnPaste: true
        });

        const updateDefinition = () => {
            definitionEditor.setValue(JSON.stringify(definitions.table[definitionSelect.value], null, 2));
            setStatus(`Selected table.${definitionSelect.value}`);
        };
        definitionSelect.addEventListener("change", updateDefinition);
        updateDefinition();

        renderButton.disabled = false;
        renderButton.addEventListener("click", () => {
            let columns;
            try {
                columns = JSON.parse(columnsEditor.getValue());
                if (!Array.isArray(columns) || columns.length === 0) {
                    throw new Error("Columns must be a non-empty JSON array.");
                }
                if (columns.some((column) =>
                    !column || typeof column.columnName !== "string" || typeof column.width !== "string"
                )) {
                    throw new Error('Each column needs string "columnName" and "width" values.');
                }
            } catch (error) {
                setStatus(error.message, true);
                return;
            }

            const recipe = definitions.table[definitionSelect.value];
            const steps = recipe["instructions-type"].filter((step) => allowedSteps.has(step.key));
            if (!recipe.baseFromSpec || steps.length === 0) {
                setStatus("The selected recipe has no supported table section steps.", true);
                return;
            }

            const channelId = `declarative-table-v18-${crypto.randomUUID()}`;
            const channel = new BroadcastChannel(channelId);
            const pokaUrl = new URL("../poka/", window.location.href);
            pokaUrl.searchParams.set("channel", channelId);
            const poka = window.open(pokaUrl, "_blank");
            if (!poka) {
                channel.close();
                setStatus("The Poka window was blocked. Allow pop-ups and try again.", true);
                return;
            }

            const payload = {
                type: "table-v18-render",
                recipeKey: `table.${definitionSelect.value}`,
                baseFromSpec: recipe.baseFromSpec,
                steps,
                data: { columns }
            };
            const timeout = window.setTimeout(() => {
                setStatus("Poka did not respond. Keep both tabs on the same origin and try again.", true);
                channel.close();
            }, 10000);

            channel.addEventListener("message", (event) => {
                if (event.data?.type !== "poka-ready") return;
                window.clearTimeout(timeout);
                channel.postMessage(payload);
                setStatus(`Sent ${steps.length} table steps to Poka.`);
                window.setTimeout(() => channel.close(), 15000);
            }, { once: true });
        });

        setStatus("Ready — choose a recipe and render it in Poka.");
    } catch (error) {
        setStatus(`Unable to initialize Monaco: ${error.message}`, true);
        console.error(error);
    }
};

start();
