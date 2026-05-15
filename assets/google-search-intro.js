(function () {
  var QUERY = "Abbas Haider Google Ads expert";
  var ANIMATION_DONE_EVENT = "gsi-animation-done";

  var root = document.getElementById("google-search-intro");
  if (!root) return;

  var home = root.querySelector(".gsi-home");
  var results = root.querySelector(".gsi-results");
  var queryEl = root.querySelector(".gsi-query-text");
  var cursor = root.querySelector(".gsi-cursor");
  var searchBar = root.querySelector(".gsi-search-bar");
  var buttons = root.querySelector(".gsi-buttons");
  var resultsQuery = root.querySelector(".gsi-results-query");
  var featured = root.querySelector(".gsi-result--featured");
  var dimResults = root.querySelectorAll(".gsi-result--dim");
  var replayBtn = root.querySelector(".gsi-replay");

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var running = false;

  function wait(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  function reset() {
    home.style.display = "";
    home.classList.remove("gsi-home--hidden");
    results.classList.remove("gsi-results--visible");
    searchBar.classList.remove("gsi-search-bar--focus");
    buttons.classList.remove("gsi-buttons--visible");
    if (cursor) cursor.classList.remove("gsi-cursor--off");
    queryEl.textContent = "";
    featured.classList.remove("gsi-result--show");
    dimResults.forEach(function (el) {
      el.classList.remove("gsi-result--show");
    });
    if (replayBtn) replayBtn.classList.remove("gsi-replay--visible");
  }

  function showResults() {
    home.classList.add("gsi-home--hidden");
    results.classList.add("gsi-results--visible");
    resultsQuery.textContent = QUERY;
    if (cursor) cursor.classList.add("gsi-cursor--off");
  }

  function complete() {
    running = false;
    if (replayBtn) replayBtn.classList.add("gsi-replay--visible");
    document.dispatchEvent(new CustomEvent(ANIMATION_DONE_EVENT));
  }

  async function runTyping() {
    if (running) return;
    running = true;
    reset();

    if (reducedMotion) {
      queryEl.textContent = QUERY;
      showResults();
      featured.classList.add("gsi-result--show");
      dimResults.forEach(function (el) {
        el.classList.add("gsi-result--show");
      });
      complete();
      return;
    }

    searchBar.classList.add("gsi-search-bar--focus");
    await wait(500);

    for (var i = 0; i < QUERY.length; i++) {
      queryEl.textContent = QUERY.slice(0, i + 1);
      await wait(48 + Math.random() * 32);
    }

    await wait(350);
    if (cursor) cursor.classList.add("gsi-cursor--off");
    await wait(200);

    buttons.classList.add("gsi-buttons--visible");
    await wait(450);

    showResults();
    await wait(280);
    featured.classList.add("gsi-result--show");
    await wait(220);
    dimResults.forEach(function (el, idx) {
      setTimeout(function () {
        el.classList.add("gsi-result--show");
      }, idx * 180);
    });
    await wait(220 + dimResults.length * 180);
    complete();
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", runTyping);
  }

  window.replayGoogleSearchIntro = runTyping;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runTyping);
  } else {
    runTyping();
  }
})();
