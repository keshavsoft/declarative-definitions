import definitions from "../../../../json/v13/definitions.json" with { type: "json" };

const initialData = {
    columns: [
        { columnName: "patientName", width: "50%" },
        { columnName: "mobile", width: "50%" }
    ],
    data: [
        { patientName: "Aarav Shah", mobile: "98765 43210" },
        { patientName: "Mira Patel", mobile: "98765 12340" },
        { patientName: "Kabir Rao", mobile: "98765 67890" }
    ]
};
const allowedSteps = new Set(["buildColgroup", "buildHeader", "buildFooter", "buildBody"]);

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
        const dataEditor = monaco.editor.create(document.getElementById("dataEditor"), {
            value: JSON.stringify(initialData, null, 2),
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
            let data;
            try {
                data = JSON.parse(dataEditor.getValue());
                if (!data || typeof data !== "object" || Array.isArray(data)) {
                    throw new Error("Table input must be a JSON object with columns and data arrays.");
                }
                if (!Array.isArray(data.columns) || data.columns.length === 0) {
                    throw new Error("Table input needs a non-empty columns array.");
                }
                if (!Array.isArray(data.data) || data.data.some((row) =>
                    !row || typeof row !== "object" || Array.isArray(row)
                )) {
                    throw new Error("Table input data must be an array of row objects.");
                }
                if (data.columns.some((column) =>
                    !column ||
                    typeof column.columnName !== "string" ||
                    !column.columnName.trim() ||
                    typeof column.width !== "string" ||
                    !column.width.trim()
                )) {
                    throw new Error('Each column needs non-empty string "columnName" and "width" values.');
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

            const channelId = `declarative-table-v19-${crypto.randomUUID()}`;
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
                type: "table-v19-render",
                recipeKey: `table.${definitionSelect.value}`,
                baseFromSpec: recipe.baseFromSpec,
                steps,
                data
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
