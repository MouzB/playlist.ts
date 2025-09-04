console.log("Playlist Builder startar...");
// 1. Hämta DOM-element med rätt typer
const form = document.querySelector("#track-form");
const titleInput = document.querySelector("#title");
const durationInput = document.querySelector("#duration");
const list = document.querySelector("#list");
const totalEl = document.querySelector("#total");
const tracks = [];
// 3. Hjälpfunktioner
function parseDuration(input) {
    const parts = input.split(":");
    if (parts.length !== 2)
        return null;
    const minutes = parseInt(parts[0], 10);
    const seconds = parseInt(parts[1], 10);
    if (isNaN(minutes) || isNaN(seconds) || seconds >= 60 || minutes < 0 || seconds < 0) {
        return null;
    }
    return minutes * 60 + seconds;
}
function formatDuration(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
}
// 4. Eventhantering
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const durationStr = durationInput.value.trim();
    if (!title)
        return;
    const duration = parseDuration(durationStr);
    if (duration === null) {
        alert("Ogiltigt format. Använd mm:ss.");
        return;
    }
    const track = { title, duration };
    tracks.push(track);
    // töm inputs
    titleInput.value = "";
    durationInput.value = "";
    render();
});
// 5. Render-funktion
function render() {
    // töm listan
    list.innerHTML = "";
    let totalSeconds = 0;
    for (const track of tracks) {
        const li = document.createElement("li");
        li.textContent = `${track.title} (${formatDuration(track.duration)})`;
        list.appendChild(li);
        totalSeconds += track.duration;
    }
    totalEl.textContent = formatDuration(totalSeconds);
}
export {};
//# sourceMappingURL=main.js.map