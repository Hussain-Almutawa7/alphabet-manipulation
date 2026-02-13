document.addEventListener("DOMContentLoaded", () => {
  renderIndexPage();
});

function renderIndexPage() {
  const arabicAlphabet = [
    ["أَ", "أُ", "أِ"],
    ["بَ", "بُ", "بِ"],
    ["تَ", "تُ", "تِ"],
    ["ثَ", "ثُ", "ثِ"],
    ["جَ", "جُ", "جِ"],

    ["حَ", "حُ", "حِ"],
    ["خَ", "خُ", "خِ"],
    ["دَ", "دُ", "دِ"],
    ["ذَ", "ذُ", "ذِ"],
    ["رَ", "رُ", "رِ"],

    ["زَ", "زُ", "زِ"],
    ["سَ", "سُ", "سِ"],
    ["شَ", "شُ", "شِ"],
    ["صَ", "صُ", "صِ"],
    ["ضَ", "ضُ", "ضِ"],

    ["طَ", "طُ", "طِ"],
    ["ظَ", "ظُ", "ظِ"],
    ["عَ", "عُ", "عِ"],
    ["غَ", "غُ", "غِ"],
    ["فَ", "فُ", "فِ"],

    ["قَ", "قُ", "قِ"],
    ["كَ", "كُ", "كِ"],
    ["لَ", "لُ", "لِ"],
    ["مَ", "مُ", "مِ"],
    ["نَ", "نُ", "نِ"],

    ["هَ", "هُ", "هِ"],
    ["وَ", "وُ", "وِ"],
    ["ءَ", "ءُ", "ءِ"],
    ["يَ", "يُ", "يِ"]
  ];

  let currentList = loadOrder() ?? structuredClone(arabicAlphabet);

  function shuffleArray(array) {
    // Works for both outer arrays and inner arrays
    let arr = [...array];

    for (let i = arr.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
  }

  function shuffleInnerArrays(array) {
    return array.map((innerArray) => shuffleArray([...innerArray]));
  }

  function saveOrder(list) {
    localStorage.setItem("alphapet-2", JSON.stringify(list));
  }

  function loadOrder() {
    const raw = JSON.parse(localStorage.getItem("alphapet-2"));
    if (!raw) return null;

    if (Array.isArray(raw) && raw.length === arabicAlphabet.length) {
      return raw;
    }
    return null;
  }

  function commitAndRender(nextList) {
    currentList = nextList;
    saveOrder(currentList);
    renderGrid(currentList);
  }

  function renderGrid(list) {
    const container = document.querySelector(".image-container");
    container.innerHTML = "";

    list.forEach((box) => {
      const syllablesHtml = box
        .map((syllable) => {
          const base = syllable[0];
          const haraka = syllable.slice(1);

          const isBelow = haraka === "ِ";
          const posClass = isBelow ? "haraka-below" : "haraka-above";

          return `
            <span class="syllable">
              <span class="base">${base}</span>
              <span class="haraka ${posClass}">${haraka}</span>
            </span>
          `;
        })
        .join("");

      container.innerHTML += `<div class="letter-cell">${syllablesHtml}</div>`;
    });
  }

  function applySavedThemeOrDefault() {
    const saved = localStorage.getItem("theme");
    document.body.classList.toggle("dark", saved === "dark");

    document.querySelector(".js-change-color").textContent =
      saved === "dark"
        ? "الوضع الفاتح (Light Mode)"
        : "الوضع الداكن (Dark Mode)";
  }

  applySavedThemeOrDefault();
  renderGrid(currentList);

  document.querySelector(".js-button-random").addEventListener("click", () => {
    commitAndRender(shuffleArray(currentList));
  });

  document.querySelector(".js-button-box-random").addEventListener("click", () => {
    commitAndRender(shuffleInnerArrays(currentList));
  });

  document.querySelector(".js-button-original").addEventListener("click", () => {
    commitAndRender(structuredClone(arabicAlphabet));
  });

  document.querySelector(".js-change-color").addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    document.querySelector(".js-change-color").textContent = isDark
      ? "الوضع الفاتح (Light Mode)"
      : "الوضع الداكن (Dark Mode)";
  });
}
