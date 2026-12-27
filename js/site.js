// Every page: the clock in the footer, the phone menu and the two forms.
const clock = document.querySelector("[data-clock]");
const tick = () => {
  const time = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  clock.textContent = `${time} where you are. This site is up.`;
};
tick();
setInterval(tick, 30_000);

// The phone menu closes when you pick a section of the page you are on.
const menu = document.querySelector(".nav-menu");
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) menu.open = false;
});

// shortcut: opens the visitor's email app instead of sending from a server; switch once you have an email service.
const { email, firstName } = document.body.dataset;
const notes = {
  subscribe: (data) => ["Subscribe me", `Please add ${data.get("email")} to your list.`],
  enquiry: (data) => ["Hello from your site", `Hi ${firstName}, I am ${data.get("runs")}.\nI want to talk about ${data.get("wants")}.\nReach me at ${data.get("email")}.`],
};
document.querySelectorAll("form[data-form]").forEach((form) => {
  const done = form.nextElementSibling;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const [subject, body] = notes[form.dataset.form](new FormData(form));
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.hidden = true;
    done.hidden = false;
  });
  done.querySelector("[data-again]")?.addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    done.hidden = true;
  });
});
