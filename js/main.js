const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

const menuBtn = $("#menuBtn");
const navLinks = $("#navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.innerHTML = open ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
});
$$(".nav-links a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.innerHTML = '<i class="bi bi-list"></i>';
}));

const themeBtn = $("#themeBtn");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light");
function updateThemeIcon() {
  themeBtn.innerHTML = document.body.classList.contains("light")
    ? '<i class="bi bi-moon-stars"></i>' : '<i class="bi bi-sun"></i>';
}
updateThemeIcon();
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("portfolio-theme", document.body.classList.contains("light") ? "light" : "dark");
  updateThemeIcon();
});

const words = ["Cybersecurity", "Web Development", "Networking", "Linux"];
let wordIndex = 0, charIndex = 0, deleting = false;
const typed = $("#typed");
function typeLoop() {
  const word = words[wordIndex];
  typed.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;
  else if (!deleting) { deleting = true; setTimeout(typeLoop, 1100); return; }
  else { deleting = false; wordIndex = (wordIndex + 1) % words.length; }
  setTimeout(typeLoop, deleting ? 55 : 100);
}
typeLoop();

const filters = $$(".filter");
const projects = $$(".project");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter;
  projects.forEach(project => {
    const matches = filter === "all" || project.dataset.level === filter || project.dataset.type === filter;
    project.classList.toggle("hide", !matches);
  });
}));

const progress = $("#progress"), toTop = $("#toTop");
function onScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  toTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, {passive:true});
onScroll();
toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
$("#year").textContent = new Date().getFullYear();

const contactForm = $("#contactForm");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const name = $("#visitorName").value.trim();
  const email = $("#visitorEmail").value.trim();
  const message = $("#visitorMessage").value.trim();
  const recipient = "your.email@example.com"; // Replace with your real email address.
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  $("#formHint").textContent = "Opening your email application. Replace the placeholder recipient in js/main.js first.";
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});

// Mark the navigation link for the section currently in view.
const sections = $$("main section[id]");
const navAnchors = $$(".nav-links a[href^='#']");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(anchor => anchor.classList.toggle("active", anchor.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, {rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section => observer.observe(section));

// Show the profile image when the user adds assets/profile-photo.jpg.
const profilePhoto = $("#profilePhoto");
if (profilePhoto) {
  profilePhoto.addEventListener("load", () => $("#profilePhotoFrame").classList.add("has-image"));
  profilePhoto.addEventListener("error", () => $("#profilePhotoFrame").classList.remove("has-image"));
  if (profilePhoto.complete && profilePhoto.naturalWidth > 0) $("#profilePhotoFrame").classList.add("has-image");
}
