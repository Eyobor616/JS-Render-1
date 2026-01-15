/*
  script.js
  - Responsible for rendering a list of item cards into the DOM.
  - The number of rendered cards equals the length of the `items` array.
  - To change card content or quantity, edit `items` and call `renderCards(items)`.
*/

// Sample data: each object becomes one card.
const items = [
  { time: "09:00", title: "Love Through a Prism", episode: 1 },
  { time: "12:15", title: "Koala's Diary", episode: 16 },
  { time: "14:00", title: "BanG Dream-chan", episode: 15 },
  { time: "14:00", title: "Monster Strike: Deadverse Reloaded", episode: 7 },
  { time: "14:00", title: "Sentenced to Be a Hero", episode: 2 },
  { time: "15:30", title: "MF Ghost Season 3", episode: 3 },
  { time: "16:00", title: "The Holy Grail of Eris", episode: 2 },
];

// Cached reference to the DOM container where cards will be inserted
const container = document.getElementById("cardContainer");

/**
 * Render an array of items as card elements inside the container.
 * @param {Array<{title:string,description?:string}>} list
 */
/**
 * Render the provided items as rows in a list-style view that matches the
 * screenshot: left column shows the time, middle the show title, right the
 * episode badge with a small play icon.
 * @param {Array<{time:string,title:string,episode:number}>} list
 */
function renderCards(list) {
  // Clear the container before repopulating
  container.innerHTML = "";

  list.forEach((it) => {
    // Root row element
    const row = document.createElement("div");
    row.className = "list-row";

    // Time column
    const time = document.createElement("div");
    time.className = "time";
    time.textContent = it.time;

    // Title column (title + optional subtitle)
    const titleWrap = document.createElement("div");
    const title = document.createElement("div");
    title.className = "title";
    title.textContent = it.title;

    // Optional small subtitle (left empty here but kept for extensibility)
    const subtitle = document.createElement("div");
    subtitle.className = "subtitle";
    subtitle.textContent = "";

    titleWrap.appendChild(title);
    titleWrap.appendChild(subtitle);

    // Meta column (play icon + episode label)
    const meta = document.createElement("div");
    meta.className = "meta";

    const play = document.createElement("span");
    play.className = "play";

    const ep = document.createElement("span");
    ep.className = "epLabel";
    ep.textContent = `Episode ${it.episode}`;

    // Delete button (✕) - accessible label and visible affordance
    const del = document.createElement("button");
    del.className = "delete-btn";
    del.type = "button";
    del.setAttribute("aria-label", `Delete ${it.title}`);
    del.textContent = "✕";

    meta.appendChild(play);
    meta.appendChild(ep);
    meta.appendChild(del);

    // Compose row
    row.appendChild(time);
    row.appendChild(titleWrap);
    row.appendChild(meta);

    // Delete handler: animate pop-out then remove from DOM
    del.addEventListener("click", () => {
      // mark as removing to disable interactions
      row.classList.add("removing");
      // trigger CSS animation
      row.classList.add("pop-out");

      // When animation finishes, remove element
      const onFinish = () => {
        row.removeEventListener("animationend", onFinish);
        if (row.parentNode) row.parentNode.removeChild(row);
      };
      row.addEventListener("animationend", onFinish);
    });

    // Append to container
    container.appendChild(row);
  });
}

// Initial render on page load
renderCards(items);

// Note: To dynamically update cards at runtime, modify `items` and call:
// renderCards(items);
