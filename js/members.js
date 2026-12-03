// Member Portal script: PIN login, 60-hour tracker, volunteer sign-ups, presentations, and suggestion box

const PORTAL_PIN = "GSLT2026";
const STORAGE_KEY = "gslt_portal_state_v2";
const SESSION_KEY = "gslt_portal_logged_in";

let portalData = null;
let hoursChart = null;

// Formats YYYY-MM-DD dates into a readable format like Nov 16, 2026
function formatDate(dateStr) {
    if (!dateStr || !dateStr.includes("-")) return dateStr;
    const [y, m, d] = dateStr.split("-");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[Number(m) - 1]} ${Number(d)}, ${y}`;
}

// Loads saved data from localStorage or simulates an async load from data.js
async function loadPortalData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);

    return await new Promise(resolve => {
        setTimeout(() => resolve(JSON.parse(JSON.stringify(defaultPortalData))), 150);
    });
}

// Saves any dashboard changes in localStorage so they stay after reload
function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(portalData));
}

// Shows a short confirmation message at the top of the dashboard
function showNotice(text) {
    const box = document.getElementById("portal-notice");
    box.textContent = text;
    setTimeout(() => { if (box.textContent === text) box.textContent = ""; }, 3000);
}

// Checks if the entered PIN matches GSLT2026
function checkPin(pin) {
    return pin.trim() === PORTAL_PIN;
}

// Hides login card, reveals dashboard, and loads portal data
async function loginPortal() {
    document.getElementById("pin-gate").style.display = "none";
    document.getElementById("member-dashboard").style.display = "block";
    sessionStorage.setItem(SESSION_KEY, "true");

    portalData = await loadPortalData();
    renderAll();
}

// Logs out of the portal and returns to the PIN screen
function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    document.getElementById("member-dashboard").style.display = "none";
    document.getElementById("pin-gate").style.display = "flex";
    document.getElementById("pin-input").value = "";
    document.getElementById("pin-status").textContent = "";
}

// Switches between the 4 dashboard tabs
function openTab(panelId, btn) {
    document.querySelectorAll(".portal-panel").forEach(p => p.classList.remove("active-panel"));
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active-tab"));

    document.getElementById(panelId).classList.add("active-panel");
    btn.classList.add("active-tab");

    if (panelId === "hours-panel") renderChart();
}

// Refreshes every section of the dashboard
function renderAll() {
    renderAnnouncements();
    renderChecklist();
    renderHours();
    renderShifts();
    renderTalks();
    renderIdeas();
}

// Tab 1: Renders pinned announcements
function renderAnnouncements() {
    document.getElementById("announcements-list").innerHTML = portalData.announcements.map(item => `
        <div style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
            <strong style="color: var(--navy);">${item.title}</strong>
            <span style="display:block; font-size:0.82rem; color:var(--text-muted); margin: 2px 0 6px 0;">${item.date}</span>
            <p style="margin:0; font-size:0.95rem;">${item.body}</p>
        </div>
    `).join("");
}

// Tab 1: Renders the 3-presentation checklist
function renderChecklist() {
    document.getElementById("checklist-box").innerHTML = portalData.checklist.map((item, i) => `
        <label class="checklist-row">
            <input type="checkbox" data-idx="${i}" ${item.done ? "checked" : ""}>
            <span>${item.label}</span>
        </label>
    `).join("");
}

// Adds up all logged service hours
function getTotalHours(list) {
    return list.reduce((sum, entry) => sum + Number(entry.hours), 0);
}

// Tab 2: Updates progress bar, service log table, and Chart.js chart
function renderHours() {
    const total = getTotalHours(portalData.hoursLog);
    const pct = Math.min((total / 60) * 100, 100);

    document.getElementById("hours-summary").textContent = `${total} / 60 hours completed (${Math.round(pct)}%)`;
    document.getElementById("hours-bar").style.width = `${pct}%`;

    document.getElementById("hours-table-body").innerHTML = portalData.hoursLog.map(item => `
        <tr>
            <td>${formatDate(item.date)}</td>
            <td>${item.event}</td>
            <td>${item.category}</td>
            <td><strong>${item.hours}</strong></td>
            <td><button type="button" class="delete-btn" data-id="${item.id}">Remove</button></td>
        </tr>
    `).join("");

    renderChart();
}

// Draws the Chart.js doughnut chart for completed vs. remaining hours
function renderChart() {
    const canvas = document.getElementById("hours-chart");
    if (!canvas || typeof Chart === "undefined") return;

    const total = getTotalHours(portalData.hoursLog);
    const remaining = Math.max(60 - total, 0);

    if (hoursChart) hoursChart.destroy();
    hoursChart = new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: ["Completed Hours", "Remaining Hours"],
            datasets: [{ data: [total, remaining], backgroundColor: ["#002855", "#FDB913"], borderWidth: 2 }]
        },
        options: { responsive: true, plugins: { legend: { position: "bottom" } } }
    });
}

// Downloads the logged service hours as a CSV spreadsheet
function exportCsv() {
    const rows = [["Date", "Activity", "Category", "Hours"]];
    portalData.hoursLog.forEach(i => rows.push([formatDate(i.date), `"${i.event}"`, i.category, i.hours]));

    const blob = new Blob([rows.map(r => r.join(",")).join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "GSLT_Service_Hours.csv";
    link.click();
}

// Tab 3: Displays Ram Closet, Ram Pantry, and campus volunteer shifts
function renderShifts() {
    document.getElementById("shifts-container").innerHTML = portalData.volunteerShifts.map(shift => {
        const count = shift.volunteers.length;
        const full = count >= shift.maxSpots && !shift.joined;
        const label = shift.joined ? "Cancel Sign-Up" : (full ? "Shift Full" : "Sign Up");
        const style = shift.joined ? "background:#dc2626; border-color:#dc2626; color:#fff;" : "";

        return `
            <article class="shift-card">
                <h4>${shift.title}</h4>
                <p class="shift-meta"><strong>Date:</strong> ${shift.date} | ${shift.time}</p>
                <p class="shift-meta"><strong>Location:</strong> ${shift.location}</p>
                <p class="shift-meta"><strong>Signed Up:</strong> ${shift.volunteers.join(", ")}</p>
                <span class="spot-pill">${count} / ${shift.maxSpots} spots filled</span>
                <div>
                    <button type="button" class="btn-navy shift-btn" data-id="${shift.id}" style="${style}" ${full ? "disabled" : ""}>${label}</button>
                </div>
            </article>
        `;
    }).join("");
}

// Adds or removes the member from a selected volunteer shift
function toggleShift(id) {
    const shift = portalData.volunteerShifts.find(s => s.id === id);
    if (!shift) return;

    if (shift.joined) {
        shift.joined = false;
        shift.volunteers = shift.volunteers.filter(v => v !== "You");
        showNotice(`Removed sign-up for ${shift.title}.`);
    } else if (shift.volunteers.length < shift.maxSpots) {
        shift.joined = true;
        shift.volunteers.push("You");
        showNotice(`Signed up for ${shift.title}!`);
    }

    saveData();
    renderShifts();
}

// Tab 4: Displays scheduled presentations
function renderTalks() {
    document.getElementById("talks-table-body").innerHTML = portalData.presentations.map(t => `
        <tr>
            <td>${formatDate(t.date)}</td>
            <td>${t.member}</td>
            <td>${t.type}</td>
            <td>${t.topic}</td>
        </tr>
    `).join("");
}

// Tab 4: Displays submitted member suggestions
function renderIdeas() {
    document.getElementById("ideas-list").innerHTML = portalData.ideas.map(idea => `
        <div class="idea-card">
            <span class="idea-tag">${idea.category}</span>
            <p style="margin: 6px 0; font-weight: 600; color: var(--navy);">${idea.text}</p>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Submitted by: ${idea.author}</span>
        </div>
    `).join("");
}

// Resets localStorage back to default mock data for demos
function resetDemo() {
    localStorage.removeItem(STORAGE_KEY);
    portalData = JSON.parse(JSON.stringify(defaultPortalData));
    saveData();
    renderAll();
    showNotice("Portal data reset to defaults.");
}

// Sets up all form and button event listeners once the page loads
document.addEventListener("DOMContentLoaded", () => {
    // Keeps member logged in during the current browser tab session
    if (sessionStorage.getItem(SESSION_KEY) === "true") loginPortal();

    // Handles PIN login submit
    document.getElementById("pin-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const pin = document.getElementById("pin-input").value;
        if (checkPin(pin)) {
            document.getElementById("pin-status").textContent = "";
            loginPortal();
        } else {
            document.getElementById("pin-status").textContent = "Incorrect PIN. Please try again.";
        }
    });

    // Handles checklist checkboxes using event delegation
    document.getElementById("checklist-box").addEventListener("change", (e) => {
        if (e.target.type === "checkbox") {
            portalData.checklist[Number(e.target.dataset.idx)].done = e.target.checked;
            saveData();
        }
    });

    // Handles adding a new service-hour entry
    document.getElementById("hours-form").addEventListener("submit", (e) => {
        e.preventDefault();
        portalData.hoursLog.unshift({
            id: Date.now(),
            date: document.getElementById("log-date").value,
            event: document.getElementById("log-event").value.trim(),
            category: document.getElementById("log-category").value,
            hours: Number(document.getElementById("log-hours").value)
        });
        saveData();
        renderHours();
        e.target.reset();
        showNotice("Service hours added.");
    });

    // Handles removing a service-hour row using event delegation
    document.getElementById("hours-table-body").addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            const id = Number(e.target.dataset.id);
            portalData.hoursLog = portalData.hoursLog.filter(item => item.id !== id);
            saveData();
            renderHours();
            showNotice("Entry removed.");
        }
    });

    // Handles Sign Up / Cancel buttons using event delegation
    document.getElementById("shifts-container").addEventListener("click", (e) => {
        if (e.target.classList.contains("shift-btn")) toggleShift(Number(e.target.dataset.id));
    });

    // Handles reserving a presentation slot
    document.getElementById("talk-form").addEventListener("submit", (e) => {
        e.preventDefault();
        portalData.presentations.push({
            date: document.getElementById("talk-date").value,
            member: document.getElementById("talk-member").value.trim(),
            type: document.getElementById("talk-type").value,
            topic: document.getElementById("talk-topic").value.trim()
        });
        saveData();
        renderTalks();
        e.target.reset();
        showNotice("Presentation slot reserved.");
    });

    // Disables the name field when "Submit Anonymously" is checked
    const anonBox = document.getElementById("idea-anon");
    const nameField = document.getElementById("idea-name");
    anonBox.addEventListener("change", () => {
        nameField.disabled = anonBox.checked;
        if (anonBox.checked) nameField.value = "";
        nameField.placeholder = anonBox.checked ? "Submitting anonymously" : "Optional";
    });

    // Handles posting a new suggestion
    document.getElementById("idea-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const author = anonBox.checked || !nameField.value.trim() ? "Anonymous" : nameField.value.trim();
        portalData.ideas.unshift({
            category: document.getElementById("idea-category").value,
            author,
            text: document.getElementById("idea-text").value.trim()
        });
        saveData();
        renderIdeas();
        e.target.reset();
        nameField.disabled = false;
        nameField.placeholder = "Optional";
        showNotice("Suggestion submitted!");
    });
});

// Simple unit tests visible in DevTools console
console.assert(checkPin("GSLT2026") === true, "Valid PIN test failed");
console.assert(checkPin("WRONG") === false, "Invalid PIN test failed");
console.assert(getTotalHours([{ hours: 2 }, { hours: 3.5 }]) === 5.5, "Hours sum test failed");
