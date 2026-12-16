const byId = id => document.getElementById(id);
const formatDate = date => new Date(date.length === 10 ? date + "T12:00:00Z" : date).toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles", month: "short", day: "numeric", year: "numeric"
});
const make = (tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
};

function setupEvents() {
    const base = document.querySelector(".featured-event");
    const idea = outings.find(e => !e.start && !e.end);
    const schedule = outings.filter(e => Date.parse(e.start) < Date.parse(e.end))
        .sort((a,b) => Date.parse(a.start) - Date.parse(b.start));
    const cards = schedule.map(event => {
        const card = base.cloneNode(true);
        card.querySelector("h3").textContent = event.title;
        card.querySelector(".outing").textContent = event.description;
        card.querySelector(".event-date").textContent = new Date(event.start).toLocaleString("en-US", {
            timeZone: "America/Los_Angeles", month:"short", day:"numeric", hour:"numeric",
            minute:"2-digit", timeZoneName:"short"
        });
        base.before(card);
        const archive = document.createElement("details");
        archive.className = "event-archive";
        archive.append(make("summary", "Past event · " + formatDate(event.start) + " · " + event.title));
        const body = make("div", event.recap || "This event has ended.");
        body.className = "event-archive-body";
        archive.append(body);
        byId("past").prepend(archive);
        return { card, archive, start: Date.parse(event.start), end: Date.parse(event.end) };
    });
    if (idea) {
        base.querySelector(".event-tag").textContent = "PROPOSED OUTING";
        base.querySelector(".event-date").textContent = "PICK A NIGHT";
        base.querySelector("h3").textContent = idea.title;
        base.querySelector(".outing").textContent = idea.description;
        base.querySelector(".event-status").textContent = "Suggest a time on Discord ↓";
    }
    for (const label of openings) byId("roles").append(make("span",label));
    byId("roles").hidden = !openings.length;
    function update() {
        const now = Date.now();
        for (const {card, archive, start, end} of cards) {
            card.hidden = now >= end;
            archive.hidden = now < end;
            if (card.hidden) continue;
            const minutes = Math.ceil((start-now)/60000);
            const tag = card.querySelector(".event-tag");
            tag.classList.toggle("live", minutes <= 0);
            tag.textContent = minutes <= 0 ? "LIVE NOW" : "STARTS IN " +
                (minutes >= 1440 ? Math.floor(minutes/1440) + "d " : "") +
                Math.floor(minutes/60)%24 + "h " + minutes%60 + "m";
        }
        base.hidden = cards.some(item => !item.card.hidden);
    }
    update();
    setInterval(update, 1000);
    document.addEventListener("visibilitychange", update);
}

function setupGallery() {
    const viewer = byId("viewer");
    let current = 0;
    memories.sort((a,b) => b[1].localeCompare(a[1]));
    const slides = [...memories, ["av-roll", null, "Alterac Valley", "A perfect roll"]];
    byId("inspect").onclick = byId("loot").onclick = () => show(memories.length);
    function show(index) {
        current = (index + slides.length) % slides.length;
        const [file,date,category,title] = slides[current];
        const image = viewer.querySelector("img");
        image.src = "assets/memories/" + file + ".webp";
        image.alt = title;
        viewer.querySelector("a").href = image.src;
        byId("caption").textContent = title + " · " + (date ? formatDate(date) : category);
        byId("position").textContent = (current+1) + " / " + slides.length;
        if (!viewer.open) viewer.showModal();
    }
    memories.forEach(([file,date,category,title], index) => {
        const tile = document.createElement("button");
        const img = new Image();
        img.loading = "lazy";
        img.src = "assets/memories/" + file + "-sm.webp";
        img.alt = "";
        tile.append(img, make("small", category + " · " + formatDate(date)), make("strong", title));
        tile.onclick = () => show(index);
        byId("memories").append(tile);
    });
    byId("prev").onclick = () => show(current-1);
    byId("next").onclick = () => show(current+1);
    byId("dismiss").onclick = () => viewer.close();
    viewer.onkeydown = event => {
        if (event.key === "ArrowLeft") show(current-1);
        if (event.key === "ArrowRight") show(current+1);
    };
}

if (byId("viewer")) {
    setupGallery();
} else {
    // Keep bookmarks from the original homepage gallery working.
    function redirectGallery() {
        if (location.hash === "#gallery") location.replace("chronicles.html");
    }
    redirectGallery();
    window.addEventListener("hashchange", redirectGallery);
    // Keep the invite in one place, on the Join Discord link in index.html.
    byId("invite-url").value = byId("join").href;
    byId("copy").onclick = async () => {
        const field = byId("invite-url");
        try {
            await navigator.clipboard.writeText(field.value);
            byId("feedback").textContent = "Invite copied!";
        } catch {
            field.focus();
            field.select();
            byId("feedback").textContent = "Link selected. Use your device’s Copy command.";
        }
    };
    setupEvents();
    
}
