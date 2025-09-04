console.log("Playlist Builder startar...");

// 1. Hämta DOM-element med rätt typer
const form = document.querySelector("#track-form") as HTMLFormElement;
const titleInput = document.querySelector("#title") as HTMLInputElement;
const durationInput = document.querySelector("#duration") as HTMLInputElement;
const list = document.querySelector("#list") as HTMLUListElement;
const totalEl = document.querySelector("#total") as HTMLSpanElement;

// 2. Skapa typ och array
type Track = {
  title: string;
  duration: number; // i sekunder
};

const tracks: Track[] = [];

// 3. Hjälpfunktioner
function parseDuration(input: string): number | null {
  const parts = input.split(":");
  if (parts.length !== 2) return null;

  const minutes = parseInt(parts[0]!, 10);
  const seconds = parseInt(parts[1]!, 10);

  if (isNaN(minutes) || isNaN(seconds) || seconds >= 60 || minutes < 0 || seconds < 0) {
    return null;
  }

  return minutes * 60 + seconds;
}


function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// 4. Eventhantering
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const durationStr = durationInput.value.trim();

  if (!title) return;

  const duration = parseDuration(durationStr);
  if (duration === null) {
    alert("Ogiltigt format. Använd mm:ss.");
    return;
  }

  const track: Track = { title, duration };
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
