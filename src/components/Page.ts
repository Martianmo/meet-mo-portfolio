/* ==========================================================================
   PAGE CONTENT — All sections rendered as HTML string
   ========================================================================== */

export const pageHTML = `
<header class="site-header" id="site-header">
  <a class="brand" href="#home" aria-label="Meet MO home">
    <span class="brand-mark">MO</span>
    <span>MEET <b>MO.</b></span>
  </a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav">
    <span></span><span></span>
  </button>
  <nav class="main-nav" id="main-nav" role="navigation" aria-label="Main navigation">
    <a href="#story">The story</a>
    <a href="#capabilities">What I do</a>
    <a href="#ai">AI practice</a>
    <a href="#work">Selected work</a>
    <a href="#ventures">Ventures</a>
    <a class="nav-cta" href="#contact">Let's talk <span>↗</span></a>
  </nav>
</header>

<main id="main-content" class="page-reveal">
  <!-- HERO -->
  <section class="hero section-wrap" id="home" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow"><span class="eyebrow-line"></span> A little introduction</p>
      <h1 id="hero-title">Ideas need<br>more than <em>imagination.</em><br>They need <span class="accent-word">MO.</span></h1>
      <p class="hero-name">Muhammed Omotolani Wele</p>
      <p class="hero-description">I work where technology, strategy and creativity meet — turning complex problems into practical digital solutions, dependable systems and experiences people remember.</p>
      <div class="hero-actions">
        <a class="button button-light" href="#work">Explore my work <span>↘</span></a>
        <a class="text-link" href="#story">Get to know me <span>↓</span></a>
      </div>
      <div class="hero-meta">
        <span>TECHNOLOGY CONSULTANT</span><i></i>
        <span>SYSTEMS ENGINEER</span><i></i>
        <span>CREATIVE DIRECTOR</span><i></i>
        <span>AI TRAINER</span><i></i>
        <span>AI RESEARCHER</span>
      </div>
    </div>
    <div class="hero-visual">
      <div class="hero-orbit orbit-one"></div>
      <div class="hero-orbit orbit-two"></div>
      <div class="hero-image-frame">
        <img src="/assets/mo-professional.jpg" alt="Muhammed Omotolani Wele in a black sweatshirt, professional portrait" loading="eager" fetchpriority="high" />
      </div>
      <div class="hero-stamp"><span>THINK</span><b>BEYOND</b><span>THE OBVIOUS</span></div>
      <div class="hero-side-note">LAGOS, NIGERIA <span>·</span> WORKING EVERYWHERE</div>
      <div class="hero-index">01 / 08</div>
    </div>
    <div class="hero-bottom-note"><span>SCROLL TO EXPLORE</span><span class="scroll-line"></span><span>THE PERSON. THE PROCESS. THE WORK.</span></div>
  </section>

  <!-- TICKER -->
  <section class="ticker" aria-label="Areas of work">
    <div class="ticker-track">
      <span>TECHNOLOGY</span><b>✳</b><span>CREATIVITY</span><b>✳</b><span>SYSTEMS</span><b>✳</b><span>ARTIFICIAL INTELLIGENCE</span><b>✳</b><span>STRATEGY</span><b>✳</b><span>IMPACT</span><b>✳</b>
      <span>TECHNOLOGY</span><b>✳</b><span>CREATIVITY</span><b>✳</b><span>SYSTEMS</span><b>✳</b><span>ARTIFICIAL INTELLIGENCE</span><b>✳</b><span>STRATEGY</span><b>✳</b><span>IMPACT</span><b>✳</b>
    </div>
  </section>

  <!-- STORY -->
  <section class="intro-section section-wrap" id="story" aria-labelledby="story-title">
    <div class="section-kicker"><span>01</span><span>THE PERSON BEHIND THE WORK</span></div>
    <div class="intro-grid">
      <div>
        <h2 id="story-title">Different disciplines.<br><em>One curious mind.</em></h2>
        <div class="intro-text">
          <p class="lead">I am Muhammed Omotolani Wele — a technology consultant, cloud and systems engineer, and creative director.</p>
          <p>My work has never fitted neatly into one box. I enjoy understanding how things work, finding better ways to make them work, and shaping how people experience them. That curiosity has taken me from engineering systems and building digital products to developing brand identities, directing campaigns and bringing live experiences to life.</p>
          <p>At the centre of it all is a simple belief: good ideas deserve thoughtful strategy, solid execution and room to make a real difference.</p>
          <a class="underlined-link" href="#contact">Have a project in mind? Let's talk <span>↗</span></a>
        </div>
      </div>
      <figure class="intro-portrait">
        <img src="/assets/mo-reflective-editorial.jpg" alt="Muhammed Omotolani Wele taking a quiet moment to think and reflect" loading="lazy" />
        <figcaption><span>PAUSE. THINK. BUILD.</span><b>Thoughtful by design.</b></figcaption>
      </figure>
    </div>
    <div class="principle-row">
      <div><span class="principle-no">01</span><b>Think clearly.</b><small>Understand the real problem.</small></div>
      <div><span class="principle-no">02</span><b>Build intentionally.</b><small>Make the solution useful.</small></div>
      <div><span class="principle-no">03</span><b>Make it matter.</b><small>Create value beyond delivery.</small></div>
    </div>
  </section>

  <!-- NUMBERS -->
  <section class="numbers-band" aria-label="Key metrics">
    <div class="number-item"><strong>200<span>+</span></strong><p>People trained in Cloud Engineering &amp; Linux Systems</p></div>
    <div class="number-item"><strong>40<span>+</span></strong><p>Projects, activations &amp; creative/technical executions shaped across my work</p></div>
    <div class="number-item"><strong>03</strong><p>Ventures I help lead across technology, creativity and wellness</p></div>
    <div class="number-item"><strong>∞</strong><p>Curiosity for what can be made better</p></div>
  </section>

  <!-- CAPABILITIES -->
  <section class="capabilities-section section-wrap" id="capabilities" aria-labelledby="capabilities-title">
    <div class="section-kicker"><span>02</span><span>WHAT I BRING TO THE TABLE</span></div>
    <div class="section-heading-row">
      <h2 id="capabilities-title">My work moves<br>across <em>four spaces.</em></h2>
      <p>Not disconnected skills, but complementary ways of solving problems — from the infrastructure underneath to the experience people see.</p>
    </div>
    <div class="capability-grid">
      <article class="capability-card">
        <span class="card-index">01 / ENGINEERING</span>
        <div class="capability-icon">⌘</div>
        <h3>Technology<br>& Engineering</h3>
        <p>Designing and supporting the systems that keep businesses moving.</p>
        <ul>
          <li>IT consulting & technology strategy</li>
          <li>Cloud engineering & infrastructure</li>
          <li>Linux systems administration</li>
          <li>Systems engineering</li>
        </ul>
      </article>
      <article class="capability-card">
        <span class="card-index">02 / DIGITAL</span>
        <div class="capability-icon">↗</div>
        <h3>Digital Products<br>& Solutions</h3>
        <p>Turning ideas and operational challenges into useful digital experiences.</p>
        <ul>
          <li>Web applications & websites</li>
          <li>Digital solution development</li>
          <li>Integration & automation</li>
          <li>Digital experience direction</li>
        </ul>
      </article>
      <article class="capability-card">
        <span class="card-index">03 / CREATIVE</span>
        <div class="capability-icon">✳</div>
        <h3>Creative<br>Direction</h3>
        <p>Giving ideas a clear voice, visual language and a reason to connect.</p>
        <ul>
          <li>Brand identity & visual communication</li>
          <li>Creative strategy & campaigns</li>
          <li>Advertising and marketing concepts</li>
          <li>Event concepts & creative production</li>
        </ul>
      </article>
      <article class="capability-card">
        <span class="card-index">04 / COMMUNITY</span>
        <div class="capability-icon">◎</div>
        <h3>Learning<br>& Community</h3>
        <p>Sharing knowledge and creating opportunities for more people to participate in technology.</p>
        <ul>
          <li>Cloud & Linux training</li>
          <li>Technical mentorship</li>
          <li>Digital skills outreach</li>
          <li>Learning initiatives</li>
        </ul>
      </article>
    </div>
  </section>

  <!-- AI PRACTICE -->
  <section class="ai-section section-wrap" id="ai" aria-labelledby="ai-title">
    <div class="section-kicker"><span>03</span><span>AI TRAINING &amp; APPLIED RESEARCH</span></div>
    <div class="ai-heading">
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> ARTIFICIAL INTELLIGENCE, IN PRACTICE</p>
        <h2 id="ai-title">Helping people work smarter with <em>AI.</em></h2>
      </div>
      <p class="ai-lead">My work in artificial intelligence brings together professional enablement and applied research: helping people build the confidence to use AI effectively, while exploring how emerging tools and models can be applied to real-world work.</p>
    </div>
    <div class="ai-practice-grid">
      <article class="ai-practice-card">
        <div class="ai-card-top"><span>01 / AI TRAINER</span><span class="ai-symbol">✳</span></div>
        <h3>From knowing about AI to using it professionally.</h3>
        <p>I train people to use artificial intelligence as a practical professional tool. The focus is not simply showing people which platforms to open; it is helping them understand how to give clear instructions, work with AI outputs and apply the tools thoughtfully in their day-to-day responsibilities.</p>
        <ul>
          <li>Professional use of AI tools and platforms</li>
          <li>Prompting and giving effective instructions</li>
          <li>AI-assisted research, writing and content development</li>
          <li>Productivity, problem-solving and workflow support</li>
          <li>Output review, accuracy and responsible use</li>
        </ul>
        <div class="ai-card-foot">TRAINING · ENABLEMENT · PRACTICAL APPLICATION</div>
      </article>
      <article class="ai-practice-card ai-research-card">
        <div class="ai-card-top"><span>02 / AI RESEARCHER</span><span class="ai-symbol">⌘</span></div>
        <h3>Exploring what AI can do — and where it needs human judgement.</h3>
        <p>My AI research interests centre on exploring emerging models and tools, understanding their capabilities and limitations, testing practical use cases and investigating how AI can support better ways of working. I am particularly interested in the connection between AI, business operations, digital products and automation.</p>
        <ul>
          <li>Exploration of AI models, platforms and emerging capabilities</li>
          <li>Experimentation with prompts, workflows and use cases</li>
          <li>Evaluating output quality, reliability and limitations</li>
          <li>Applied AI for business and operational challenges</li>
          <li>AI integration, automation and digital innovation</li>
        </ul>
        <div class="ai-card-foot">EXPLORATION · EVALUATION · APPLIED RESEARCH</div>
      </article>
    </div>
    <div class="ai-process"><span>MY APPROACH TO AI</span><b>Understand</b><i>→</i><b>Experiment</b><i>→</i><b>Evaluate</b><i>→</i><b>Apply</b></div>
  </section>

  <!-- WORK -->
  <section class="work-section" id="work" aria-labelledby="work-title">
    <div class="section-wrap">
      <div class="section-kicker"><span>04</span><span>A FEW THINGS I'VE HELPED BRING TO LIFE</span></div>
      <div class="section-heading-row work-heading">
        <h2 id="work-title">Selected <em>work.</em></h2>
        <p>A mix of engineering, digital products, creative direction and experiences. Each project starts with a problem worth solving.</p>
      </div>
      <div class="project-list">
        <!-- Musbat Auto -->
        <article class="project project-featured">
          <div class="project-visual project-musbat">
            <div class="browser-bar"><span></span><span></span><span></span><small>MUSBAT AUTO / SERVICE EXPERIENCE</small></div>
            <div class="musbat-ui">
              <div class="musbat-nav">M<span>AUTO</span><small>VEHICLE CARE, MADE CLEAR.</small></div>
              <div class="musbat-body">
                <div><small>YOUR VEHICLE. YOUR VISIBILITY.</small><b>Know what's<br>happening with<br>your car.</b><span class="ui-pill">SERVICE TRACKING</span></div>
                <div class="phone-card">
                  <div class="phone-top">SERVICE UPDATE <i>●</i></div>
                  <div class="phone-car">✳</div>
                  <b>Repair progress</b>
                  <div class="progress-track"><i></i></div>
                  <small>Updates. Records. Clarity.</small>
                </div>
              </div>
            </div>
            <span class="visual-caption">DIGITAL PRODUCT · CONCEPT PREVIEW</span>
          </div>
          <div class="project-info">
            <div class="project-meta"><span>01 / DIGITAL PRODUCT</span><span>WEB APPLICATION</span></div>
            <h3>Musbat Auto</h3>
            <p>Making car repairs less of a guessing game. Musbat Auto is a web application designed to improve transparency between car owners and mechanics — helping clients follow repair progress, access documentation and receive updates from their phones.</p>
            <div class="role-tags"><span>Product thinking</span><span>Web application</span><span>Workflow visibility</span></div>
            <a class="project-link" href="https://musbatauto.com" target="_blank" rel="noreferrer">Explore Musbat Auto <span>↗</span></a>
          </div>
        </article>

        <!-- Lara & Naza -->
        <article class="project project-reverse">
          <div class="project-visual project-wedding">
            <div class="wedding-top">LARA <span>&amp;</span> NAZA</div>
            <div class="wedding-script">a celebration<br>of love</div>
            <div class="wedding-rule"></div>
            <div class="wedding-date">THE WEDDING EXPERIENCE</div>
            <div class="wedding-bottom">INVITATION · RSVP · QR CHECK-IN</div>
          </div>
          <div class="project-info">
            <div class="project-meta"><span>02 / DIGITAL EXPERIENCE</span><span>EVENT TECHNOLOGY</span></div>
            <h3>Lara &amp; Naza</h3>
            <p>A digital wedding invitation and guest-management experience. Guests can view the invitation, submit their names and RSVP through a streamlined flow, with unique identifiers and QR-based check-in support.</p>
            <div class="role-tags"><span>Web experience</span><span>RSVP workflow</span><span>QR integration</span></div>
            <a class="project-link" href="https://lara-naza-invite.netlify.app/" target="_blank" rel="noreferrer">View the invitation <span>↗</span></a>
          </div>
        </article>

        <!-- Chlocherc -->
        <article class="project">
          <div class="project-visual project-chlocherc">
            <div class="chlocherc-label">CHLOCHERC<span>®</span></div>
            <div class="chlocherc-rule"></div>
            <div class="chlocherc-sub">A DIGITAL HOME FOR A UK BRAND</div>
            <div class="chlocherc-mark">C.</div>
          </div>
          <div class="project-info">
            <div class="project-meta"><span>03 / WEB DEVELOPMENT</span><span>WEBSITE</span></div>
            <h3>Chlocherc</h3>
            <p>A website project for a UK-based brand, translating its identity into a clear digital presence.</p>
            <div class="role-tags"><span>Website development</span><span>Digital presence</span></div>
            <a class="project-link" href="https://chlocherc.co.uk" target="_blank" rel="noreferrer">Visit Chlocherc <span>↗</span></a>
          </div>
        </article>

        <!-- Mainland Fitness Fest -->
        <article class="project project-reverse project-mainland">
          <div class="project-visual mainland-visual">
            <img src="/assets/mainland-role-moment.webp" alt="Muhammed Omotolani Wele with fellow organisers during Mainland Fitness Fest" loading="lazy" />
            <div class="mainland-overlay">
              <div class="ff-logo ff-logo-overlay"><span class="ff-mark">FF</span><span class="ff-name">FITNESS FIRST</span></div>
              <div class="mainland-overlay-copy">SWEAT.<br>CONNECT.<br><em>MOVE.</em></div>
            </div>
          </div>
          <div class="project-info">
            <div class="project-meta"><span>04 / LIVE EXPERIENCE</span><span>CO-FOUNDER, FITNESS FIRST</span></div>
            <h3>Mainland Fitness Fest</h3>
            <p>Mainland Fitness Fest is a community-driven fitness experience created to bring people together through movement, connection and celebration. As Co-Founder of Fitness First, I contributed to the event's concept, creative direction, campaign assets, promotion and on-ground execution — helping shape a wellness-led experience that blended group workouts, stage energy and community engagement.</p>
            <p class="project-achievement">ACHIEVEMENT · The festival welcomed approximately 1,200 attendees and created a vibrant shared experience around fitness, connection and fun.</p>
            <div class="role-tags"><span>Co-Founder, Fitness First</span><span>Creative direction</span><span>Campaign &amp; collateral</span><span>On-ground execution</span><span>Community engagement</span></div>
            <a class="project-link" href="#mainland-gallery">Explore the project <span>↓</span></a>
          </div>
        </article>
      </div>

      <!-- Mainland Gallery -->
      <div class="mainland-gallery" id="mainland-gallery">
        <div class="gallery-heading"><span>MAINLAND FITNESS FEST / CASE STUDY SNAPSHOT</span><span>CAMPAIGN · COMMUNITY · EXPERIENCE DESIGN</span></div>
        <div class="mainland-case-card">
          <div class="mainland-case-copy">
            <div class="ff-logo ff-logo-case"><span class="ff-mark">FF</span><span class="ff-name">FITNESS FIRST</span></div>
            <h4>A community fitness experience with creative energy.</h4>
            <p>This project reflects my work at the intersection of brand experience, community activation and event execution. Mainland Fitness Fest was built to create an energetic, people-centred experience — from the pre-event visual direction and branded touchpoints to the on-site atmosphere, audience participation and memorable after-event moments.</p>
            <ul>
              <li>Co-led the festival through Fitness First</li>
              <li>Supported the concept, creative direction and promotional direction</li>
              <li>Helped shape event collateral, stage moments and audience experience</li>
              <li>Contributed to execution for a high-energy experience with strong turnout</li>
            </ul>
          </div>
          <img src="/assets/mainland-fitness-fest-board.png" alt="Designed Mainland Fitness Fest project board for portfolio" loading="lazy" />
        </div>
        <div class="mainland-moments-grid">
          <figure class="moment-card moment-wide"><img src="/assets/mainland-team.webp" alt="Team photo from Mainland Fitness Fest" loading="lazy" /><figcaption>Team energy and event identity.</figcaption></figure>
          <figure class="moment-card"><img src="/assets/mainland-squat.webp" alt="Participants engaged in a fitness session at Mainland Fitness Fest" loading="lazy" /><figcaption>Workout moments that got the crowd involved.</figcaption></figure>
          <figure class="moment-card"><img src="/assets/mainland-warmup.webp" alt="Participants warming up at Mainland Fitness Fest" loading="lazy" /><figcaption>Large-group movement and warm-up sessions.</figcaption></figure>
          <figure class="moment-card"><img src="/assets/mainland-handsup.webp" alt="Participants raising their hands during a session at Mainland Fitness Fest" loading="lazy" /><figcaption>Community participation throughout the experience.</figcaption></figure>
          <figure class="moment-card"><img src="/assets/mainland-stage-dance.webp" alt="On-stage performance moment at Mainland Fitness Fest" loading="lazy" /><figcaption>Performance-driven stage moments and show energy.</figcaption></figure>
          <figure class="moment-card"><img src="/assets/mainland-rain.webp" alt="Rain dance style celebration at Mainland Fitness Fest" loading="lazy" /><figcaption>Celebration, spontaneity and memorable crowd moments.</figcaption></figure>
          <figure class="moment-card"><img src="/assets/mainland-networking.webp" alt="People mingling and interacting at Mainland Fitness Fest" loading="lazy" /><figcaption>Connection, networking and community after the workouts.</figcaption></figure>
        </div>
      </div>
    </div>
  </section>

  <!-- COMMUNITY -->
  <section class="community-section section-wrap" id="community" aria-labelledby="community-title">
    <div class="section-kicker"><span>05</span><span>BEYOND THE SCREEN</span></div>
    <div class="community-heading">
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> KNOWLEDGE SHOULD TRAVEL</p>
        <h2 id="community-title">Build skills.<br><em>Open doors.</em></h2>
      </div>
      <p class="community-lead">Sharing knowledge is an important part of my work. I approach it in different settings — helping people build practical technical skills, while also supporting initiatives that introduce younger students to reading and digital opportunity.</p>
    </div>
    <div class="impact-grid">
      <article class="impact-card training-card">
        <div class="impact-card-top"><span>01 / TECHNICAL TRAINING</span><span class="impact-mark">⌘</span></div>
        <div class="training-number">200<span>+</span></div>
        <h3>Building technical capability.</h3>
        <p>I have trained over 200 people in Cloud Engineering and Linux Systems, helping learners develop practical foundations in cloud infrastructure and Linux administration.</p>
        <div class="impact-tags"><span>Cloud Engineering</span><span>Linux Systems</span></div>
        <div class="impact-footnote">A TECHNICAL LEARNING CONTRIBUTION</div>
      </article>
      <article class="impact-card outreach-card">
        <div class="impact-card-top"><span>02 / COMMUNITY OUTREACH</span><span class="impact-mark">◎</span></div>
        <div class="outreach-images">
          <img src="/assets/books-and-bytes.jpg" alt="Students and facilitators at the Books &amp; Bytes community outreach" loading="lazy" />
          <img src="/assets/books-and-bytes-session.jpg" alt="Muhammed speaking with students during the Books &amp; Bytes session" loading="lazy" />
        </div>
        <div class="outreach-copy">
          <div class="outreach-partner">WITH THE NEW SEED FOUNDATION</div>
          <h3>Books <em>&amp;</em> Bytes.</h3>
          <p>A separate community outreach at Ajumoni Secondary School, Iyana Isolo, Mushin, Lagos, promoting reading culture and digital skills among secondary school students. I contributed to a session on <strong>"Digital Skills and its Role in Personal Success."</strong></p>
          <div class="impact-tags"><span>Reading culture</span><span>Digital skills</span><span>Student engagement</span></div>
        </div>
      </article>
    </div>
  </section>

  <!-- VENTURES -->
  <section class="ventures-section" id="ventures" aria-labelledby="ventures-title">
    <div class="section-wrap">
      <div class="section-kicker"><span>06</span><span>THE VENTURES</span></div>
      <div class="section-heading-row">
        <h2 id="ventures-title">Building beyond<br><em>the individual.</em></h2>
        <p>My work also lives through the ventures I help lead — each with its own focus, but connected by a shared drive to create useful things.</p>
      </div>
      <div class="venture-grid venture-grid-three">
        <article class="venture-card martians-tech">
          <div class="venture-top"><span>FOUNDER</span><span>01 / TECHNOLOGY</span></div>
          <img class="venture-logo-image" src="/assets/the-martians-tech-logo.webp" alt="The Martians Tech logo" loading="lazy" />
          <p>A technology and digital solutions company working across applications, websites, software, cloud migration, automation, enterprise deployment and technical training.</p>
          <a href="#contact" class="venture-link">Discuss a technology project <span>↗</span></a>
        </article>
        <article class="venture-card martians-brand">
          <div class="venture-top"><span>CO-FOUNDER</span><span>02 / CREATIVE</span></div>
          <div class="venture-logo brand-logo">THE <b>MARTIANS</b><br><span>BRAND</span><sup>®</sup></div>
          <p>A creative venture focused on brand thinking, visual communication, campaigns and experiences that help ideas connect with people.</p>
          <a href="#contact" class="venture-link">Discuss a creative project <span>↗</span></a>
        </article>
        <article class="venture-card fitness-first-card">
          <div class="venture-top"><span>CO-FOUNDER</span><span>03 / WELLNESS EXPERIENCE</span></div>
          <div class="ff-logo ff-logo-venture"><span class="ff-mark">FF</span><span class="ff-name">FITNESS FIRST</span></div>
          <p>A fitness and wellness platform focused on creating energising community experiences. Through Fitness First, I helped bring Mainland Fitness Fest to life as a movement-driven experience that connected people through activity and celebration.</p>
          <a href="#mainland-gallery" class="venture-link">See the festival project <span>↓</span></a>
        </article>
      </div>
    </div>
  </section>

  <!-- APPROACH -->
  <section class="approach-section section-wrap" id="approach" aria-labelledby="approach-title">
    <div class="section-kicker"><span>07</span><span>HOW I APPROACH THE WORK</span></div>
    <h2 id="approach-title">Good work is a <em>process.</em></h2>
    <div class="approach-steps">
      <div><span>01</span><h3>Understand</h3><p>Ask better questions. Get close to the real need, not just the first brief.</p></div>
      <div><span>02</span><h3>Shape</h3><p>Bring structure to the idea, align the moving parts and define what success looks like.</p></div>
      <div><span>03</span><h3>Build</h3><p>Bring the right mix of engineering, creative thinking and collaboration to the work.</p></div>
      <div><span>04</span><h3>Improve</h3><p>Learn from what happens in the real world and keep making the solution better.</p></div>
    </div>
  </section>

  <!-- CONTACT -->
  <section class="contact-section" id="contact" aria-labelledby="contact-title">
    <div class="section-wrap contact-inner">
      <div class="section-kicker"><span>08</span><span>THE NEXT GOOD THING STARTS WITH A CONVERSATION</span></div>
      <div class="contact-layout">
        <div class="contact-copy">
          <p class="eyebrow">HAVE A CHALLENGE WORTH SOLVING?</p>
          <h2 id="contact-title">Let's make<br><em>something matter.</em></h2>
          <p class="contact-description">For consulting, technology projects, creative direction, partnerships and interesting conversations — I'm open to connecting.</p>
          <div class="contact-actions">
            <a class="button button-light" href="mailto:hello@meetmo.com">Start a conversation <span>↗</span></a>
            <a class="text-link" href="#home">Back to the top ↑</a>
          </div>
        </div>
        <figure class="contact-portrait">
          <img src="/assets/mo-at-ease-editorial.jpg" alt="Muhammed Omotolani Wele seated with his notebook in a relaxed, thoughtful moment" loading="lazy" />
          <figcaption><span>THE PERSON BEHIND THE WORK</span><b>Curious by nature. Building with purpose.</b></figcaption>
        </figure>
      </div>
      <div class="contact-foot"><span>MUHAMMED OMOTOLANI WELE</span><span>TECHNOLOGY · CREATIVITY · IMPACT</span><span>© 2024 MEET MO</span></div>
    </div>
  </section>
</main>
`;