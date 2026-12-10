// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
import { MUSEUMS } from './data/musees-bretagne.js';
import { museumLabel, searchMuseums } from './logic.js';

// US-1 — la liste (live coding du jeudi) :
// TODO 1 : sélectionnez le résumé (#resume) et la liste (#liste).
// TODO 2 : dans le résumé, écrivez « 34 musées » avec MUSEUMS.length et textContent.
// TODO 3 : pour chaque musée (for...of), créez un <li>, mettez-y museumLabel(museum)
//          avec textContent, puis ajoutez-le à la liste (append).
console.log('À faire', MUSEUMS.length, museumLabel);

const summary = document.querySelector("#resume");
const list = document.querySelector("#liste");
const input = document.querySelector("#champ-recherche");

function showlist(musees) {
  list.textContent = "";
  for (const museum of musees) {
    const item = document.createElement("li");
    item.textContent = museumLabel(museum);
    list.append(item);
  }

  summary.textContent = `${musees.length} musées`;
}

showlist(MUSEUMS);

input.addEventListener("input", () => {
  const filtered = searchMuseums(MUSEUMS, input.value);
  showlist(filtered);
  return filtered;
});







