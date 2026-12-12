const checkboxes = document.querySelectorAll("#security-checklist input");
const progressText = document.querySelector("#progress-text");
const storageKey = "cyber-basics-checklist";

function updateProgress() {
    const checkedItems = [];

    for (const checkbox of checkboxes) {
        if (checkbox.checked) {
            checkedItems.push(checkbox.id);
        }
    }

    progressText.textContent = checkedItems.length + " of " + checkboxes.length + " complete";
    return checkedItems;
}

try {
    const savedItems = JSON.parse(localStorage.getItem(storageKey)) || [];

    for (const checkbox of checkboxes) {
        checkbox.checked = savedItems.includes(checkbox.id);
    }
} catch {
    // The checklist still works if browser storage is unavailable.
}

updateProgress();
progressText.hidden = false;

for (const checkbox of checkboxes) {
    checkbox.addEventListener("change", function () {
        const checkedItems = updateProgress();

        try {
            localStorage.setItem(storageKey, JSON.stringify(checkedItems));
        } catch {
            // Progress can still be shown for this visit.
        }
    });
}
