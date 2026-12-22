// Design system page behaviour: copy-markup buttons, chip toggles, strike replay.

for (const specimen of document.querySelectorAll(".ds-specimen")) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ds-copy";
  button.textContent = "Copy markup";
  button.addEventListener("click", async () => {
    const clone = specimen.cloneNode(true);
    clone.querySelectorAll(".ds-copy, .ds-note").forEach((node) => node.remove());
    await navigator.clipboard.writeText(clone.innerHTML.trim().replace(/\n\s{6,}/g, "\n"));
    button.textContent = "Copied";
    setTimeout(() => (button.textContent = "Copy markup"), 1400);
  });
  specimen.prepend(button);
}

for (const group of document.querySelectorAll(".chips")) {
  group.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    group.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  });
}

for (const toggle of document.querySelectorAll(".icon-btn[aria-pressed]")) {
  toggle.addEventListener("click", () => toggle.setAttribute("aria-pressed", String(toggle.getAttribute("aria-pressed") !== "true")));
}

const strikes = [...document.querySelectorAll("#blocked-demo .strike")];
function replay() {
  strikes.forEach((strike, index) => {
    strike.classList.remove("is-striking");
    void strike.offsetWidth;
    strike.style.setProperty("--delay", `${index * 90}ms`);
    setTimeout(() => strike.classList.add("is-striking"), index * 90);
  });
}
document.getElementById("replay-strikes")?.addEventListener("click", replay);
replay();
