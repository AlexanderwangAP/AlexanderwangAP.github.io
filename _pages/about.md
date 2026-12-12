---
permalink: /
title: ""
excerpt: "A personal space for research, projects, writing, and ideas."
author_profile: false
classes: wide
---

<div class="portfolio-shell">

  <section class="portfolio-hero" id="about" aria-labelledby="portfolio-title">
    <div class="portfolio-hero__copy">
      <h1 id="portfolio-title">Hi, I'm <span>Alexander</span>.</h1>
      <p class="portfolio-role">Student <span>·</span> Builder <span>·</span> Organizer</p>
      <p class="portfolio-intro">I'm a 10th-grade AP student at Chengdu Foreign Language School. I grew up in Beijing and moved to Chengdu for high school when my dad's company allowed him to work in this city.</p>
      <div class="portfolio-actions">
        <a class="portfolio-button portfolio-button--primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
      </div>
      <div class="portfolio-tags" aria-label="Areas of interest">
        <span>AI</span>
        <span>Question design</span>
        <span>Quantitative finance</span>
        <span>Student leadership</span>
      </div>
    </div>
    <div class="portfolio-hero__visual">
      <figure class="portfolio-portrait">
        <img src="{{ '/images/portrait.jpg' | relative_url }}" width="1010" height="1023" alt="Wang Yue">
      </figure>
      <p>Wang Yue · 王越</p>
    </div>
  </section>

  <section class="portfolio-section portfolio-about" aria-labelledby="about-heading">
    <div class="portfolio-section__heading">
      <p class="portfolio-eyebrow">01 / THE PERSON</p>
      <h2 id="about-heading">A little about me</h2>
    </div>
    <div class="portfolio-about__body">
      <p class="portfolio-lede">I got interested in the intersection of <strong>AI, data, and the systems that help people work together</strong>. I came to it through credit risk. When a model decides who gets a loan, the math and the person are in the same place. The person never sees the math. Longer term I want to study quantitative finance and computer science — AI is only useful there if it can survive a market that doesn’t care how elegant the model is.</p>
      <p>I'm from Beijing and completed elementary and middle school there. I came to Chengdu for high school after my father was transferred here for work, and I'm now a 10th-grade student in the AP program at Chengdu Foreign Language School (成都外国语学校). This year I'm taking AP Precalculus, Microeconomics, Physics 1, and Computer Science A, along with TOEFL preparation courses.</p>
      <p>As minister of the Student Union's Clubs &amp; Activities Department for 2026–2027, I care about how a campus organization actually runs—not just how it looks on a poster. That work led me to build Club Archive, the clubs section of our student union site, where we introduce clubs, showcase their activities, and share announcements. The same questions about clarity and structure also show up in my team projects in education and sports data. I hope to study in the United States, exploring both quantitative finance and computer science.</p>
      <div class="portfolio-focus-grid">
        <article>
          <span class="portfolio-card__eyebrow">CURRENTLY EXPLORING</span>
          <h3>Quantitative finance and computer science</h3>
          <p>I want to understand how mathematics, programming, and markets fit together, and I am exploring undergraduate study in the United States along both a finance path and a computer science path. This is a direction I'm working toward, not a credential I already have.</p>
        </article>
        <article>
          <span class="portfolio-card__eyebrow">CURRENTLY BUILDING</span>
          <h3>Principcia</h3>
          <p>I lead the team building Principcia, a CTB 2026–2027 project: to assign each agent an attributable identity, identify the responsible party associated with it, and constrain and evaluate its safety through verifiable methods. What is currently public is a statement of direction and a recruitment notice, not a product already in operation.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="portfolio-ai-panel" aria-labelledby="ai-heading">
    <div class="portfolio-ai-panel__stage">
      <div class="portfolio-ai-panel__media">
        <img src="{{ '/images/alexander-logo.png' | relative_url }}" width="1024" height="1024" alt="Alexander wordmark">
      </div>
      <div class="portfolio-ai-panel__copy">
        <p class="portfolio-eyebrow">INTEREST · AI</p>
        <h2 id="ai-heading">An interest in AI</h2>
        <p>The market doesn’t much care who gets hurt, either. That question runs through the work below. I'm a student exploring this direction, not a researcher presenting formal results.</p>
      </div>
    </div>
  </section>

<script>
(function () {
  var panel = document.querySelector(".portfolio-ai-panel");
  if (!panel) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  panel.classList.add("js-reveal");

  try {
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          panel.classList.add("is-revealed");
          observer.disconnect();
          break;
        }
      }
    }, { threshold: 0.22, rootMargin: "0px 0px -8% 0px" });
    observer.observe(panel);
  } catch (err) {
    panel.classList.remove("js-reveal");
  }
})();
</script>

<script>
(function () {
  function currentFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function settle(result) {
    if (result && typeof result.catch === "function") {
      result.catch(function () {});
    }
  }

  document.addEventListener("keydown", function (event) {
    try {
      if (event.key !== "f" && event.key !== "F") return;
      if (event.repeat) return;
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;

      var target = event.target;
      if (target && target.nodeType === 1) {
        var tag = (target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select" || target.isContentEditable) return;
        if (target.closest && target.closest('[contenteditable=""], [contenteditable="true"]')) return;
      }

      if (currentFullscreenElement()) {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) settle(exit.call(document));
      } else {
        var root = document.documentElement;
        var request = root.requestFullscreen || root.webkitRequestFullscreen;
        if (request) settle(request.call(root));
      }
    } catch (err) {}
  });
})();
</script>

  <section class="portfolio-section" id="projects" aria-labelledby="projects-heading">
    <div class="portfolio-section__heading">
      <p class="portfolio-eyebrow">02 / SELECTED WORK</p>
      <h2 id="projects-heading">Projects</h2>
      <p class="portfolio-section__description">Principcia is what I’m working on now, alongside tools for my school community and other team projects still in progress.</p>
    </div>
    <div class="portfolio-card-grid">

      <article class="portfolio-project-card">
        <div class="portfolio-project-card__art portfolio-art--ink"><span>01</span><b>BUILD</b></div>
        <div class="portfolio-project-card__body">
          <p class="portfolio-card__eyebrow">CTB 2026–2027 · IN PROGRESS</p>
          <h3>Principcia</h3>
          <p>I lead the team building Principcia, a CTB 2026–2027 project. The work is to give each agent an attributable identity, identify the responsible party associated with it, and constrain and evaluate its safety in a verifiable manner. Principcia is intended to be a platform that assigns every agent a globally unique credential, used to mark identity, permission boundaries, the associated responsible party, and a dynamic record. Users will be able to find agents and accept tasks on the platform, with a safety score as the primary selection criterion. I am responsible for the UI and user experience; <a href="https://oasiscompany.org/people/ceaserzhao">Ceaser</a> leads the backend. The work is in progress. The public pages present this direction and a recruitment notice, not a product already in operation.</p>
          <p><a href="https://principcia.pages.dev/">Project page ↗</a> · <a href="https://principcia.pages.dev/ctb-brief">CTB brief ↗</a></p>
          <div class="portfolio-card__meta"><span>Team lead</span><span>UI and experience</span></div>
        </div>
      </article>

      <article class="portfolio-project-card">
        <div class="portfolio-project-card__art portfolio-art--sand"><span>02</span><b>BUILD</b></div>
        <div class="portfolio-project-card__body">
          <p class="portfolio-card__eyebrow">SCHOOL SYSTEMS · 2026</p>
          <h3>Club Archive</h3>
          <p>Club Archive is the clubs section of our student union website. It introduces each club, showcases activities, and publishes announcements, while also helping the Clubs &amp; Activities Department keep internal records and assessments in one place, with role-based access so private records stay off the public pages. I designed and built the system; official deployment to the school's cloud server is still in progress.</p>
          <div class="portfolio-card__meta"><span>School operations</span><span>Lead builder</span></div>
        </div>
      </article>

      <article class="portfolio-project-card">
        <div class="portfolio-project-card__art portfolio-art--blue"><span>03</span><b>BUILD</b></div>
        <div class="portfolio-project-card__body">
          <p class="portfolio-card__eyebrow">CTB INNOVATION PROJECT · 2026–2027 · IN PROGRESS</p>
          <h3>Logios</h3>
          <p>Logios is a CTB 2026–2027 Senior innovation project. It helps unpack a student's vague question, make the real point clear enough for others to understand, and look for the underlying cause—rather than jumping straight to an answer. I am working on it with a small team; the direction is still being refined, and this is ongoing work, not a published paper or an award.</p>
          <div class="portfolio-card__meta"><span>Education / question design</span><span>Team project</span></div>
        </div>
      </article>

      <article class="portfolio-project-card">
        <div class="portfolio-project-card__art portfolio-art--lilac"><span>04</span><b>RESEARCH</b></div>
        <div class="portfolio-project-card__body">
          <p class="portfolio-card__eyebrow">KAGGLE COMPETITION · 2026–2027 · IN PROGRESS</p>
          <h3>NFL Big Data Bowl 2027</h3>
          <p>With teammates, I am participating in Kaggle's NFL Big Data Bowl 2027, analyzing player tracking data. The work is in progress and the official writeup is still being prepared, so I am not posting methods or results here yet. I will share a public summary after the team is ready to do so.</p>
          <div class="portfolio-card__meta"><span>Sports data</span><span>Team member</span></div>
        </div>
      </article>

    </div>
  </section>

  <section class="portfolio-section" id="writing" aria-labelledby="writing-heading">
    <div class="portfolio-section__heading">
      <p class="portfolio-eyebrow">03 / IDEAS IN WRITING</p>
      <h2 id="writing-heading">Writing &amp; Research</h2>
      <p class="portfolio-section__description">I do not yet have formally published papers. Selected notes will appear here when they are ready to share.</p>
    </div>
  </section>

  <section class="portfolio-section" id="experience" aria-labelledby="experience-heading">
    <div class="portfolio-section__heading">
      <p class="portfolio-eyebrow">04 / WHAT I'VE DONE</p>
      <h2 id="experience-heading">Experience &amp; Recognition</h2>
    </div>
    <div class="portfolio-experience-list">
      <article class="portfolio-experience-item">
        <time>2026—2027</time>
        <div>
          <h3>Minister, Clubs &amp; Activities Department</h3>
          <p>Student Union, Chengdu Foreign Language School · Responsible for club operations in the 2026–2027 student union. In this role I led the building of Club Archive for club promotion, activity showcases, and announcements; official deployment is still in progress.</p>
        </div>
      </article>
      <article class="portfolio-experience-item">
        <time>2026</time>
        <div>
          <h3>World Traditional Games Week</h3>
          <p>Chengdu Foreign Language School · Part of the 2026 multicultural month (26–30 October). The Clubs &amp; Activities Department supported scene setup, on-site coordination, and explaining game rules.</p>
        </div>
      </article>
      <article class="portfolio-experience-item">
        <time>2026—2027</time>
        <div>
          <h3>Team lead, Principcia</h3>
          <p>China Thinks Big (CTB 全球青年研究创新论坛), 2026–2027 season. I lead the team building Principcia, a project on attributable identity, associated responsible parties, and the verifiable constraint and evaluation of agent safety. I also work on the UI and user experience. The work is in progress; it is not a product already in operation, nor an award.</p>
        </div>
      </article>
      <article class="portfolio-experience-item">
        <time>2026—2027</time>
        <div>
          <h3>NFL Big Data Bowl 2027</h3>
          <p>Kaggle · Team participation, in progress. Findings will be shared only when they are ready to be public.</p>
        </div>
      </article>
      <article class="portfolio-experience-item">
        <time>Grade 7—8</time>
        <div>
          <h3>Quarter marathon</h3>
          <p>Beijing · I completed a quarter marathon, about 10 kilometers, in 7th grade and again in 8th grade, finishing in 47 minutes and then 46 minutes.</p>
        </div>
      </article>
    </div>
  </section>

  <section class="portfolio-section" id="journey" aria-labelledby="journey-heading">
    <div class="portfolio-section__heading">
      <p class="portfolio-eyebrow">05 / THE ONGOING STORY</p>
      <h2 id="journey-heading">Journey</h2>
      <p class="portfolio-section__description">A few milestones along the way. This high-school chapter in Chengdu is only just beginning.</p>
    </div>
    <div class="portfolio-timeline">
      <article>
        <time>2026</time>
        <div>
          <h3>A new city, and a new set of questions</h3>
          <p>I moved from Beijing to Chengdu for high school, started the AP program, and began documenting what I learn in a personal knowledge wiki. I also started building Club Archive, began leading the CTB 2026–2027 project Principcia, and worked with teammates on Logios and Kaggle's NFL Big Data Bowl 2027.</p>
        </div>
      </article>
      <article>
        <time>Earlier</time>
        <div>
          <h3>Growing up in Beijing</h3>
          <p>I completed elementary and middle school in Beijing. In 7th and 8th grade I also trained for and finished a quarter marathon twice, improving from 47 minutes to 46.</p>
        </div>
      </article>
    </div>
  </section>

  <section class="portfolio-contact" id="contact" aria-labelledby="contact-heading">
    <p class="portfolio-eyebrow">06 / SAY HELLO</p>
    <h2 id="contact-heading">Good ideas start with a conversation.</h2>
    <p>If you would like to exchange ideas or talk about a project, you can email me or find me on GitHub.</p>
    <div class="portfolio-social-links">
      <a href="mailto:sh1kkaku.alexander@gmail.com">sh1kkaku.alexander@gmail.com</a>
      <a href="https://github.com/AlexanderwangAP">GitHub ↗</a>
    </div>
  </section>

</div>
