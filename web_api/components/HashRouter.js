import generateStructure from "../core/generateStructure.js";

export default function HashRouter(rootElement, routes) {
  function managePath() {
    const path = window.location.hash.slice(1);
    const pageGenerator = routes[path] ?? routes["*"];
    return pageGenerator();
  }

  window.addEventListener("hashchange", function () {
    rootElement.replaceChild(
      generateStructure(managePath()),
      rootElement.childNodes[0]
    );
  });
  rootElement.appendChild(generateStructure(managePath()));
}
