---
permalink: /
title: "Home"
layout: notion
html_class: home-root
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

{::nomarkdown}
<main class="home">

  <!-- Hero Section -->
  <section class="home-hero">
    <canvas class="home-hero-field" data-hero-field aria-hidden="true"></canvas>
    <div class="home-tools" role="group" aria-label="Appearance">
      <button class="home-tool" type="button" data-hue-reset aria-label="Reset color" title="Reset color" hidden>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 4v5h5M4.6 9A8 8 0 1 1 4 13"/></svg>
      </button>
      <input class="home-hue" type="range" min="95" max="150" step="1" data-hue aria-label="Page color" title="Page color">
      <button class="home-tool" type="button" data-theme-toggle aria-label="Switch to dark mode" title="Switch to dark mode">
        <svg class="home-tool-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
        <svg class="home-tool-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>
      </button>
    </div>
    <div class="home-container home-hero-inner">
      <div class="home-hero-copy">
        <h1 class="home-name" dir="auto"><span class="home-name-primary">Young Chin</span><span class="home-name-sep"> | </span><span class="home-name-alt">Bob | 秦洋</span></h1>
        <p class="home-location">SZ, China</p>
        <div class="home-intro">
          <p class="home-intro-lead">Currently seeking opportunities in multimodal and omni models, AI agents, and AIGC.</p>
          <p>Previously spent one year as a Senior Engineer at <a href="https://www.quwangroup.com" class="home-link">Quwan Technology</a> in Guangzhou, focusing on multimodal understanding and AI agent systems.</p>
          <p>Started my career at <a href="https://www.magiclight.ai" class="home-link">MagicLight</a>, working on AIGC for long-form story video generation.</p>
        </div>
        <div class="home-actions">
          <button class="home-button" type="button" data-cv-open aria-haspopup="dialog">View CV</button>
          <a href="mailto:yangqinbob@gmail.com" class="home-social" title="Email" aria-label="Email" target="_blank" rel="noopener">
            <i class="fas fa-envelope" aria-hidden="true"></i>
          </a>
          <a href="https://github.com/Young-Chin" class="home-social" title="GitHub" aria-label="GitHub" target="_blank" rel="noopener">
            <i class="fab fa-github" aria-hidden="true"></i>
          </a>
          <a href="https://x.com/Young_Chin_Bob" class="home-social" title="X" aria-label="X" target="_blank" rel="noopener">
            <i class="fab fa-twitter" aria-hidden="true"></i>
          </a>
        </div>
      </div>
      <div class="home-photo" data-hero-photo>
        <img src="{{ base_path }}/images/personal photo.jpeg" alt="Yang Chin">
      </div>
    </div>
  </section>

  <div class="home-below">
  <div class="home-container">

    <!-- Expertise Section -->
    <section class="home-section" aria-labelledby="home-expertise">
      <div class="home-rail">
        <h2 class="home-h2" id="home-expertise">Expertise</h2>
      </div>
      <div class="home-skills reveal">
        <div class="home-skill home-skill--sea">
          <svg class="home-skill-glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <rect x="6" y="8" width="32" height="32" rx="3"/>
            <circle cx="41" cy="39" r="17"/>
            <path d="M6 48h12M6 55h16"/>
          </svg>
          <h3 class="home-skill-title">Multimodality</h3>
          <ul>
            <li>Vision-Language and Omni Models</li>
            <li>VLM-based OCR</li>
            <li>Multimodal Speaker Diarization</li>
            <li>Long Video Understanding</li>
          </ul>
        </div>
        <div class="home-skill home-skill--brass">
          <svg class="home-skill-glyph home-skill-glyph--solid" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <circle cx="6" cy="15" r="1.2"/><circle cx="11" cy="39" r="1.5"/><circle cx="7" cy="53" r="1"/>
            <circle cx="17" cy="24" r="1.8"/><circle cx="19" cy="49" r="1.6"/><circle cx="21" cy="9" r="1.4"/>
            <circle cx="28" cy="17" r="2.3"/><circle cx="27" cy="34" r="2.5"/><circle cx="29" cy="55" r="2.1"/>
            <circle cx="41" cy="12" r="3.4"/><circle cx="41" cy="25" r="3.4"/><circle cx="41" cy="38" r="3.4"/><circle cx="41" cy="51" r="3.4"/>
            <circle cx="55" cy="12" r="4.4"/><circle cx="55" cy="25" r="4.4"/><circle cx="55" cy="38" r="4.4"/><circle cx="55" cy="51" r="4.4"/>
          </svg>
          <h3 class="home-skill-title">AIGC</h3>
          <ul>
            <li>ID Preserving &amp; Face Swap</li>
            <li>Regional Controlled Generation</li>
            <li>Subject-Consistent Video Generation</li>
          </ul>
        </div>
        <div class="home-skill home-skill--olive">
          <svg class="home-skill-glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <circle cx="32" cy="33" r="22" stroke-dasharray="4 4"/>
            <path d="M32 33V11M32 33l19 11M32 33L13 44"/>
            <circle cx="32" cy="33" r="7"/>
            <circle cx="32" cy="11" r="5"/><circle cx="51" cy="44" r="5"/><circle cx="13" cy="44" r="5"/>
          </svg>
          <h3 class="home-skill-title">AI Agents</h3>
          <ul>
            <li>Agent Frameworks</li>
            <li>Memory Systems</li>
            <li>Personality and User Modeling</li>
          </ul>
        </div>
        <div class="home-skill home-skill--clay">
          <svg class="home-skill-glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <path d="M10 52V32a22 22 0 0 1 44 0v20" fill="none"/>
            <path d="M18 55V32a14 14 0 0 1 28 0v23" fill="none"/>
            <path d="M26 57V32a6 6 0 0 1 12 0v25" fill="none"/>
            <path d="M3 41h58" stroke-width="3"/>
          </svg>
          <h3 class="home-skill-title">AI Security</h3>
          <ul>
            <li>Multimedia Forensics</li>
            <li>Deepfake Detection</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- News Section -->
    <section class="home-section" aria-labelledby="home-news">
      <div class="home-rail">
        <h2 class="home-h2" id="home-news">News</h2>
      </div>
      <ol class="home-news">
        <li class="home-news-item reveal">
          <time class="home-news-date" datetime="2026-06">Jun 2026</time>
          <span class="home-news-text">Open-sourced <a href="https://github.com/Young-Chin/know-each-other" class="home-link">Know Each Other</a>, a Claude skill that builds persistent psychological profiles so AI can truly know you across sessions.</span>
        </li>
        <li class="home-news-item reveal">
          <time class="home-news-date" datetime="2026-05">May 2026</time>
          <span class="home-news-text">Open-sourced <a href="https://github.com/Young-Chin/DeepTalk-Agent" class="home-link">DeepTalk Agent</a>, a fully local voice AI assistant running on macOS Apple Silicon with MLX.</span>
        </li>
        <li class="home-news-item reveal">
          <time class="home-news-date" datetime="2025-09">Sep 2025</time>
          <span class="home-news-text">Joining <a href="https://www.allvoicelab.cn/" class="home-link">AllVoiceLab</a> at <a href="https://www.quwangroup.com/" class="home-link">Quwan Technology</a> , All Voice Lab Team.</span>
        </li>
        <li class="home-news-item reveal">
          <time class="home-news-date" datetime="2024-09">Sep 2024</time>
          <span class="home-news-text">Invited interview as <em>Outstanding Postgraduate Students</em> in MUST. <a href="https://www.youtube.com/watch?si=aU1BVE1TQiOXAV9W&v=KoJ63k_ffKs&feature=youtu.be" class="home-link">Watch video</a>.</span>
        </li>
        <li class="home-news-item reveal">
          <time class="home-news-date" datetime="2024-06">Jun 2024</time>
          <span class="home-news-text">Joining <a href="https://www.magiclight.ai" class="home-link">MagicLight</a> to build AIGC platform. Try <a href="https://aibrm.com" class="home-link">白日梦AI</a>.</span>
        </li>
        <li class="home-news-item home-news-item--award reveal">
          <time class="home-news-date" datetime="2023-11">Nov 2023</time>
          <span class="home-news-text"><strong>MAPS</strong> won <strong>Bronze Award</strong> and <strong>Best Application Award</strong> at GBA IT Application Competition.</span>
        </li>
        <li class="home-news-item home-news-item--award reveal">
          <time class="home-news-date" datetime="2023-06">Jun 2023</time>
          <span class="home-news-text">Project MAPS won <strong>Winner Award (Top 3)</strong> at GBA IT Application Development Competition Macau Sub-Competition.</span>
        </li>
      </ol>
    </section>

    <!-- Blog Section：最新六篇由大到小排成螺旋；卡片外观在 _data/home_posts.yml 中配置 -->
    <section class="home-section home-section--wide" aria-labelledby="home-blog">
      <div class="home-rail">
        <h2 class="home-h2" id="home-blog">Blog</h2>
        <a href="{{ base_path }}/year-archive/" class="home-link home-rail-link">View all posts →</a>
      </div>
      <div class="home-spiral">
        <ul class="home-posts">
          {% for post in site.posts limit:6 %}
          <li class="reveal">
            {% include home/post-card.html post=post %}
          </li>
          {% endfor %}
        </ul>
        <svg class="home-spiral-line home-spiral-line--landscape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 100A40.45 100 0 0 1 40.45 0A59.55 41.98 0 0 1 100 41.98A26.63 58.02 0 0 1 73.37 100A32.92 29.01 0 0 1 40.45 70.99A20.34 29.01 0 0 1 60.8 41.98A12.57 29.01 0 0 1 73.37 70.99" vector-effect="non-scaling-stroke"/></svg>
        <svg class="home-spiral-line home-spiral-line--portrait" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M100 0A100 40.45 0 0 0 0 40.45A41.98 59.55 0 0 0 41.98 100A58.02 26.63 0 0 0 100 73.37A29.01 32.92 0 0 0 70.99 40.45A29.01 20.34 0 0 0 41.98 60.8A29.01 12.57 0 0 0 70.99 73.37" vector-effect="non-scaling-stroke"/></svg>
      </div>
    </section>

    <!-- Footer -->
    <footer class="home-footer">
      <p class="home-footer-motto">Be passionate, be creative!</p>
      <p class="home-footer-copy">© {{ 'now' | date: '%Y' }} Yang Chin. Built with Jekyll.</p>
    </footer>

  </div>
  </div>
</main>

<!-- CV Modal -->
<dialog class="home-cv" id="cv-modal" aria-labelledby="cv-title">
  <div class="home-cv-body">
    <button class="home-cv-close" type="button" data-cv-close aria-label="Close">✕</button>
    <h2 class="home-cv-name" id="cv-title">Yang Chin</h2>
    <p class="home-cv-subtitle">AI Engineer · Shenzhen, China</p>

    <section class="home-cv-section">
      <h3>Education</h3>
      <ul>
        <li>M.S. in Applied Mathematics and Data Science, Macau University of Science and Technology, 2024</li>
        <li>B.E. in Data Science and Big Data Technology, Foshan University, 2022</li>
      </ul>
    </section>

    <section class="home-cv-section">
      <h3>Experience</h3>

      <div class="home-cv-job">
        <p><strong>Senior Engineer</strong> · AllVoiceLab, Quwan Technology · <span class="home-cv-date">Sep 2025 – Aug 2026</span></p>
        <ul>
          <li>Developed multimodal solutions for video translation across text, speech, and vision.</li>
          <li>Designed AI agent systems, including agent workflows and memory systems.</li>
        </ul>
      </div>

      <div class="home-cv-job">
        <p><strong>AI Engineer</strong> · MagicLight · <span class="home-cv-date">Jun 2024 – Aug 2025</span></p>
        <ul>
          <li>Built an AIGC platform for long-form story video generation across text, image, and video.</li>
          <li>Worked on identity-preserving and regional-controlled image generation, as well as pose-controlled generation.</li>
          <li>Developed prompt-engineering workflows for scripts and image-to-video models.</li>
        </ul>
      </div>

      <div class="home-cv-job">
        <p><strong>AI Intern</strong> · AFS Ltd., Digital AI Group · <span class="home-cv-date">Feb 2024 – May 2024</span></p>
        <ul>
          <li>Worked on human portrait generation and pose-driven video generation.</li>
        </ul>
      </div>

      <div class="home-cv-job">
        <p><strong>Research Intern</strong> · Zhuhai UM Research Institute · <span class="home-cv-date">2022 – 2023</span></p>
        <ul>
          <li>Researched synthetic image detection, advanced AIGC technology, and AI security.</li>
        </ul>
      </div>
    </section>
  </div>
</dialog>

<script src="{{ base_path }}/assets/js/home.js" defer></script>
{:/nomarkdown}
