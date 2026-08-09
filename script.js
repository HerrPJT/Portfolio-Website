const roles = [
  "Electrical Enginnering Graduate → Robotics MSc",
  "Polymath in the making",
  "Learn → Work → Build → Enhance",
  "Algorithms, Stations and Robots",
  "Currently: Aalto, Finland ❄️",
  "From AI to Hardware",
  "Builds Things That Move",
  "Runnning low on Neurons", 
  "C / C++ / Matlab / Python",
  "Electronics, Signal and Control Systems"
];

const el = document.getElementById("role-text");

if (el) {
  let ri = 0,
    ci = 0,
    deleting = false;

  function typeLoop() {
    const word = roles[ri];
    if (!deleting) {
      el.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 55);
    } else {
      el.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        setTimeout(typeLoop, 300);
        return;
      }
      setTimeout(typeLoop, 30);
    }
  }

  typeLoop();
}

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* Projects accordion — fallback for browsers without native
   <details name="..."> exclusivity / hash auto-open support */
const projectItems = document.querySelectorAll("details.project-item");
if (projectItems.length) {
  projectItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        projectItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target && target.tagName === "DETAILS") {
      target.open = true;
      setTimeout(
        () => target.scrollIntoView({ behavior: "smooth", block: "start" }),
        50,
      );
    }
  }
}
