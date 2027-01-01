import specBase from "https://keshavsoft.github.io/declarative-spec-base/json/v5/spec.json" with { type: "json" };

const channelId = new URLSearchParams(window.location.search).get("channel");
const channel = channelId ? new BroadcastChannel(channelId) : null;
const allowedSteps = new Set(["buildColgroup", "buildHeader", "buildFooter", "buildBody"]);
const stepLabels = {
    buildColgroup: "Column widths",
    buildHeader: "Header",
    buildFooter: "Footer",
    buildBody: "Body rows"
};
const status = document.getElementById("status");
const stepButtons = document.getElementById("stepButtons");
const resetButton = document.getElementById("resetButton");
const tablePreview = document.getElementById("tablePreview");

let payload = null;
let base = null;
let appliedSteps = [];

const setStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle("text-danger", isError);
};

const renderBase = () => {
    window.ks.jsonToDom.appendToDom({
        jsonSpec: base,
        targetHtmlId: "tablePreview",
        appendPosition: "replace",
        showLog: false
    });
};

const resetTable = () => {
    base = structuredClone(specBase[payload.baseFromSpec]);
    appliedSteps = [];
    for (const button of stepButtons.querySelectorAll("button")) {
        button.disabled = false;
        button.classList.remove("is-applied");
    }
    renderBase();
    setStatus("Starter table ready. Apply a section to begin.");
};

const applyStep = (step, button) => {
    try {
        const result = window.ks.jsonRenderers.runInstructions.steps.runInstructions({
            instructions: [step],
            base,
            data: payload.data,
            showLog: false
        });
        if (!result || typeof result !== "object") {
            throw new Error(`The ${step.key} instruction returned no table.`);
        }
        base = result;
        appliedSteps = [...appliedSteps, step.key];
        renderBase();
        button.disabled = true;
        button.classList.add("is-applied");
        setStatus(`${stepLabels[step.key]} applied (${appliedSteps.length}/${payload.steps.length}).`);
    } catch (error) {
        setStatus(`Unable to apply ${step.key}: ${error.message}`, true);
        console.error(error);
    }
};

const receiveRecipe = (message) => {
    if (message?.type !== "table-v19-render") return;
    if (!Array.isArray(message.steps)) {
        setStatus("The received recipe does not contain a valid step list.", true);
        return;
    }
    const steps = message.steps.filter((step) =>
        step?.type === "single" && allowedSteps.has(step.key)
    );
    if (!specBase[message.baseFromSpec] || steps.length === 0) {
        setStatus("The received recipe has no supported table base or section steps.", true);
        return;
    }
    if (!window.ks?.jsonRenderers?.runInstructions?.steps?.runInstructions ||
        !window.ks?.jsonToDom?.appendToDom) {
        setStatus("The rendering scripts are unavailable. Reload this tab and retry from Raka.", true);
        return;
    }

    payload = { ...message, steps };
    document.getElementById("recipeLabel").textContent = `Recipe: ${payload.recipeKey} · base: ${payload.baseFromSpec}`;
    stepButtons.replaceChildren();
    for (const step of steps) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "btn btn-outline-primary btn-sm";
        button.textContent = stepLabels[step.key];
        button.addEventListener("click", () => applyStep(step, button));
        stepButtons.append(button);
    }
    resetButton.disabled = false;
    resetTable();
};

if (!channel) {
    setStatus("Open this page using Render in Poka from the V19 Raka studio.", true);
} else {
    channel.addEventListener("message", (event) => receiveRecipe(event.data));
    channel.postMessage({ type: "poka-ready" });
}

resetButton.addEventListener("click", resetTable);
