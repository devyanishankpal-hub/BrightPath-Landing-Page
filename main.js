import "./style.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#" aria-label="BrightPath home">BrightPath</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">
      <span class="sr-only">Toggle navigation</span>
      <span aria-hidden="true">☰</span>
    </button>
    <nav id="main-nav" class="main-nav" aria-label="Main navigation">
      <a href="#courses">Courses</a>
      <a href="#features">Why BrightPath</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">LEARN • BUILD • GROW</p>
        <h1>Build skills for a brighter future.</h1>
        <p>Learn practical skills with clear lessons, guided projects, and a supportive learning path.</p>
        <a class="primary-button" href="#courses">Explore courses</a>
      </div>
      <div class="hero-panel" aria-label="Learning progress illustration">
        <div class="progress-card"><span>YOUR LEARNING JOURNEY</span><strong>One step at a time.</strong><div class="progress-track"><i></i></div><small>Keep learning every day</small></div>
      </div>
    </section>
    <section id="features" class="section">
      <p class="eyebrow">WHY CHOOSE US</p><h2>Learning that moves you forward</h2>
      <div class="feature-grid">
        <article class="feature-card"><span>01</span><h3>Practical lessons</h3><p>Focus on useful concepts and hands-on learning.</p></article>
        <article class="feature-card"><span>02</span><h3>Flexible learning</h3><p>Learn at your own pace across your devices.</p></article>
        <article class="feature-card"><span>03</span><h3>Build confidence</h3><p>Practice your skills with guided mini projects.</p></article>
      </div>
    </section>
    <section id="courses" class="section courses">
      <p class="eyebrow">START EXPLORING</p><h2>Popular learning paths</h2>
      <div class="course-grid">
        <article class="course-card"><div class="course-icon">⌘</div><h3>Web Development</h3><p>HTML, CSS and JavaScript fundamentals.</p><a href="#contact">Learn more →</a></article>
        <article class="course-card"><div class="course-icon">⌁</div><h3>Programming Basics</h3><p>Understand logic and write your first programs.</p><a href="#contact">Learn more →</a></article>
        <article class="course-card"><div class="course-icon">✦</div><h3>Digital Skills</h3><p>Build confidence with essential digital tools.</p><a href="#contact">Learn more →</a></article>
      </div>
    </section>
    <section id="contact" class="contact"><h2>Ready to take your next step?</h2><p>Start learning something new today.</p><a class="primary-button" href="mailto:hello@brightpath.example">Get in touch</a></section>
  </main>
  <footer><span>© 2026 BrightPath</span><span>Learn something. Build something.</span></footer>
`;

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});
