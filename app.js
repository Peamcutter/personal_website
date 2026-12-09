/* ==========================================================================
   PEAM // PEERAPONG THAVEEMAITREE — CYBERPUNK INTERACTIVE ENGINE
   ========================================================================== */

(() => {
  // 1. LIVE HUD CLOCK
  const hudClock = document.getElementById("hud-clock");
  function updateClock() {
    if (!hudClock) return;
    const now = new Date();
    hudClock.textContent = now.toLocaleTimeString("en-GB", { hour12: false });
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 2. CYBERPUNK CANVAS: PERSPECTIVE GRID + RAINBOW/PINK/GREEN/RED MATRIX + MOUSE SPARKS
  const canvas = document.getElementById("cyber-canvas");
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  let overdrive = false;
  const palette = ["#ff007f", "#00ff66", "#ff003c", "#00e5ff", "#ff9900", "#b300ff"];
  const glyphs = "01アイウエオカキクケコC++PYTHONNECTECKIBOPEAM361⚡◆";
  const fontSize = 15;
  let columns = Math.floor(w / fontSize);
  let drops = Array(columns).fill(1);
  const sparks = [];

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    columns = Math.floor(w / fontSize);
    drops = Array(columns).fill(1);
  });

  window.addEventListener("mousemove", (e) => {
    const count = overdrive ? 4 : 2;
    for (let i = 0; i < count; i++) {
      sparks.push({
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 3.5,
        vy: (Math.random() - 0.5) * 3.5,
        life: 1,
        color: palette[Math.floor(Math.random() * palette.length)],
        size: Math.random() * 3 + 1.5,
      });
    }
  });

  let gridOffset = 0;
  function drawCyberScene() {
    // Translucent fade for neon trails
    ctx.fillStyle = overdrive ? "rgba(3, 3, 6, 0.12)" : "rgba(3, 3, 6, 0.18)";
    ctx.fillRect(0, 0, w, h);

    // Subtle Synthwave Perspective Grid at Bottom
    const horizon = h * 0.62;
    ctx.save();
    ctx.strokeStyle = overdrive ? "rgba(255, 0, 127, 0.28)" : "rgba(255, 0, 127, 0.14)";
    ctx.lineWidth = 1;

    gridOffset = (gridOffset + (overdrive ? 2.2 : 0.8)) % 40;
    for (let y = horizon; y < h; y += 22) {
      const progress = (y - horizon) / (h - horizon);
      const yPos = horizon + Math.pow(progress, 1.35) * (h - horizon) + gridOffset * progress;
      if (yPos < h) {
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.lineTo(w, yPos);
        ctx.stroke();
      }
    }

    const centerX = w / 2;
    ctx.strokeStyle = "rgba(0, 255, 102, 0.12)";
    for (let i = -12; i <= 12; i++) {
      ctx.beginPath();
      ctx.moveTo(centerX + i * 38, horizon);
      ctx.lineTo(centerX + i * 190, h);
      ctx.stroke();
    }
    ctx.restore();

    // Digital Matrix Rain
    ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
    for (let i = 0; i < drops.length; i++) {
      if (Math.random() > (overdrive ? 0.85 : 0.45) && drops[i] === 1) continue;
      const text = glyphs[Math.floor(Math.random() * glyphs.length)];
      const colorPick = overdrive
        ? palette[(i + Math.floor(drops[i])) % palette.length]
        : i % 3 === 0
        ? "#ff007f"
        : i % 3 === 1
        ? "#00ff66"
        : "#ff003c";

      ctx.fillStyle = colorPick;
      ctx.globalAlpha = overdrive ? 0.72 : 0.42;
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > h && Math.random() > 0.965) {
        drops[i] = 0;
      }
      drops[i] += overdrive ? 1.4 : 0.85;
    }
    ctx.globalAlpha = 1;

    // Mouse Neon Sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.035;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.fillStyle = s.color;
      ctx.globalAlpha = s.life;
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(drawCyberScene);
  }
  drawCyberScene();

  // 3. OVERDRIVE TOGGLE
  const overdriveBtn = document.getElementById("overdrive-btn");
  function setOverdrive(state) {
    overdrive = state;
    document.body.classList.toggle("overdrive", overdrive);
    if (overdriveBtn) {
      overdriveBtn.textContent = overdrive ? "⚡ OVERDRIVE: ON" : "⚡ OVERDRIVE";
    }
  }
  if (overdriveBtn) {
    overdriveBtn.addEventListener("click", () => setOverdrive(!overdrive));
  }

  // 4. BILINGUAL DICTIONARY (EN / TH)
  const translations = {
    en: {
      nav_about: "[01] Profile",
      nav_skills: "[02] Arsenal",
      nav_awards: "[03] Trophies",
      nav_intern: "[04] Ops_Log",
      nav_music: "[05] Audio_FX",
      nav_term: "[06] Shell",
      nav_contact: "[07] Uplink",
      hero_badge: "SYSTEM ONLINE // READY FOR NECTEC R&D",
      hero_alias: "CODENAME: PEAM // AGE 17",
      hero_sub:
        'M.5 Science-Math (<span class="text-cybergreen font-bold">King\'s Class</span>) developer at <span class="text-cyberpink font-bold">Bodindecha (Sing Singhaseni) School</span>. Building autonomous robots, crushing <span class="text-cyberred font-bold">C / C++ / Python</span> logic, and targeting <span class="rainbow-text font-bold">AI, Robotics &amp; IoT Research @ NECTEC</span>.',
      cta_trophies: "INSPECT TROPHIES",
      cta_terminal: ">_ LAUNCH SHELL",
      cta_contact: "DIRECT UPLINK",
      sec_about_1: "NEURAL",
      sec_about_2: "PROFILE",
      about_p1:
        'I am a 17-year-old Mathayom 5 student passionate about <span class="text-cyberpink font-bold">Programming</span>, <span class="text-cybergreen font-bold">Artificial Intelligence (AI)</span>, <span class="text-cyberred font-bold">Robotics</span>, and <span class="rainbow-text font-bold">IoT</span>. Armed with foundational coding skills in C, C++, and Python alongside sharp algorithmic logic forged in POSN Computer Camp and robotics arenas.',
      about_p2:
        'My mission for the Mar–Apr 2570 break is to join <span class="text-white font-bold">NECTEC</span> as a Summer Research Skill Intern—working side-by-side with researchers and experts to master real-world R&amp;D workflows, discover my deepest technical strengths, and power up toward university engineering.',
      edu_school: "Bodindecha (Sing Singhaseni) School",
      edu_program: "Mathayom 5 // Science–Mathematics (King's Class)",
      sec_skills_1: "TECH",
      sec_skills_2: "ARSENAL",
      skills_code_title: "</> Programming Core",
      skills_lang_title: "🌐 Comms & Protocols",
      skills_media_desc:
        "Full-pipeline campaign media production: Banners, Posters, Video Editing, Sound Design, and Live Band Percussion.",
      sec_awards_1: "ACADEMIC",
      sec_awards_2: "TROPHIES",
      aw1_title: "POSN Computer Camp 1",
      aw1_desc:
        "Selected for the prestigious POSN (สอวน.) Computer Olympiad Camp 1, sharpening competitive algorithms and C/C++ problem solving.",
      aw2_title: "Science & Innovation Champion",
      aw2_desc:
        'Winner of the Highest Overall Score in the "Opening the World of Science and Innovation" practical workshop by Mahidol University.',
      aw3_title: "RoboRAVE Thailand 2026 – Alpine",
      aw3_desc:
        "Programmed and engineered autonomous robotic control systems for the RoboRAVE Alpine challenge.",
      aw4_title: "7th KIBO Robot Programming Challenge",
      aw4_desc:
        "Currently competing in NSTDA SPACE Education's KIBO Challenge—coding autonomous astronaut-assistant robots on simulated ISS.",
      aw5_title: "TEP-TEPE Pre-Engineering 2025",
      aw5_desc:
        "Completed the Software Engineering Workshop at Thammasat School of Engineering (TSE), Thammasat University.",
      aw6_title: "Dual PBL Gold Medalist",
      aw6_desc:
        "<li>Gold Medal: Hydroponic Vegetable Cultivation</li><li>Gold Medal: Microbial Staining Dye from Blueberries</li>",
      sec_intern_1: "FIELD",
      sec_intern_2: "OPERATIONS",
      intern_company: "Global Technology Integrated Co., Ltd.",
      intern_desc:
        '<strong class="text-cyberpink">Mission:</strong> Analyzed and resolved Facebook Page spam incidents. Stepped up as <strong class="text-cybergreen">Team Leader</strong>—strategizing technical countermeasures, delivering the main executive presentation, and summarizing operational frameworks and outcomes.',
      intern_c1: "Spam Threat Analysis",
      intern_c2: "Solution Architecture",
      intern_c3: "Team Leadership",
      intern_c4: "Lead Presentation & Report",
      sec_music_1: "AUDIO",
      sec_music_2: "& MEDIA OPS",
      m1_title: "1st Place Winner — String Combo Band (Drummer)",
      m1_desc:
        "Delivered championship-winning live percussion at the Bodindecha Sports, Music, Arts & Culture Festival.",
      m2_title: "Open House Featured Band Performer",
      m2_desc: "Selected musician performing live at the school's Open House academic showcase.",
      m3_title: "Campaign Media Director & Band Scout (1st Place Sr. High)",
      m3_desc:
        "Produced all Color House President campaign media (banners, posters, video clips, stage sound FX) and led auditions selecting the 1st-place Senior High String Combo Band.",
      drum_hint: "Tap the neon pads or press A / S / D / F to test Peam's championship drum synth!",
      sec_term_1: "INTERACTIVE",
      sec_term_2: "SHELL",
      contact_title1: "CONNECT WITH",
      contact_sub:
        "Open for NECTEC Summer Research Skill Internship (Mar–Apr 2570), Robotics & AI collaborations, and software engineering challenges.",
    },
    th: {
      nav_about: "[01] ประวัติ",
      nav_skills: "[02] ทักษะ",
      nav_awards: "[03] รางวัล",
      nav_intern: "[04] ฝึกงาน",
      nav_music: "[05] ดนตรี/สื่อ",
      nav_term: "[06] เทอร์มินัล",
      nav_contact: "[07] ติดต่อ",
      hero_badge: "ระบบออนไลน์ // พร้อมฝึกทักษะวิจัย NECTEC",
      hero_alias: "ชื่อเล่น: ภีม (PEAM) // อายุ 17 ปี",
      hero_sub:
        'นักเรียนชั้น ม.5 แผนวิทย์-คณิต (<span class="text-cybergreen font-bold">ห้องคิง</span>) โรงเรียน<span class="text-cyberpink font-bold">บดินทรเดชา (สิงห์ สิงหเสนี)</span> ถนัด <span class="text-cyberred font-bold">C / C++ / Python</span> และมุ่งสู่การฝึกทักษะวิจัยด้าน <span class="rainbow-text font-bold">AI, วิทยาการหุ่นยนต์ และ IoT ที่ NECTEC</span>',
      cta_trophies: "ดูรางวัลทั้งหมด",
      cta_terminal: ">_ เปิดเทอร์มินัล",
      cta_contact: "ติดต่อโดยตรง",
      sec_about_1: "ประวัติ",
      sec_about_2: "ส่วนตัว",
      about_p1:
        'ผมเป็นนักเรียนชั้นมัธยมศึกษาปีที่ 5 (อายุ 17 ปี) ที่มีความสนใจด้าน <span class="text-cyberpink font-bold">การเขียนโปรแกรม</span>, <span class="text-cybergreen font-bold">ปัญญาประดิษฐ์ (AI)</span>, <span class="text-cyberred font-bold">วิทยาการหุ่นยนต์</span> และ <span class="rainbow-text font-bold">IoT</span> มีพื้นฐานภาษา C, C++ และ Python รวมถึงทักษะการคิดเชิงตรรกะจากการเข้าค่าย สอวน.คอมพิวเตอร์ และการแข่งขันหุ่นยนต์',
      about_p2:
        'เป้าหมายในช่วงปิดเทอม (มี.ค.–เม.ย. 2570) คือการเข้าฝึกทักษะวิจัยและเรียนรู้กระบวนการทำงานจริงจากผู้เชี่ยวชาญและนักวิจัยของ <span class="text-white font-bold">NECTEC</span> เพื่อค้นหาความถนัด พัฒนาทักษะ และต่อยอดสู่การเรียนในระดับอุดมศึกษา',
      edu_school: "โรงเรียนบดินทรเดชา (สิงห์ สิงหเสนี)",
      edu_program: "มัธยมศึกษาปีที่ 5 // วิทยาศาสตร์ - คณิตศาสตร์ (ห้องคิง)",
      sec_skills_1: "คลังทักษะ",
      sec_skills_2: "& ภาษา",
      skills_code_title: "</> ทักษะด้านคอมพิวเตอร์",
      skills_lang_title: "🌐 ทักษะด้านภาษา",
      skills_media_desc:
        "ผลิตสื่อครบวงจร: Banner, Poster, คลิปวิดีโอ, Sound ประกอบการแสดง และตีกลองวงสตริงคอมโบ",
      sec_awards_1: "รางวัลและการแข่งขัน",
      sec_awards_2: "ระดับวิชาการ",
      aw1_title: "สอวน.คอมพิวเตอร์ ค่าย 1",
      aw1_desc:
        "ผ่านการคัดเลือกเข้าค่าย 1 โอลิมปิกวิชาการคอมพิวเตอร์ (สอวน.) ฝึกฝนอัลกอริทึมและตรรกะการเขียนโปรแกรมเชิงลึก",
      aw2_title: "ชนะเลิศคะแนนรวม ม.มหิดล",
      aw2_desc:
        'ได้รับรางวัลชนะเลิศคะแนนรวม โครงการอบรมเชิงปฏิบัติการ "เปิดโลกทัศน์วิทยาศาสตร์และนวัตกรรม" ของมหาวิทยาลัยมหิดล',
      aw3_title: "RoboRAVE Thailand 2026 – Alpine",
      aw3_desc: "การแข่งขันเขียนโปรแกรมควบคุมหุ่นยนต์อัตโนมัติ (ภารกิจ Alpine)",
      aw4_title: "The 7th KIBO Robot Programming Challenge",
      aw4_desc:
        "กำลังแข่งขันโครงการโดย NSTDA SPACE Education — เขียนโปรแกรมควบคุมหุ่นยนต์ผู้ช่วยนักบินอวกาศบนสถานีอวกาศจำลอง (KIBO)",
      aw5_title: "TEP-TEPE Pre-Engineering 2025",
      aw5_desc:
        "ผ่านการอบรม Software Engineering Workshop คณะวิศวกรรมศาสตร์ มหาวิทยาลัยธรรมศาสตร์ (TSE)",
      aw6_title: "เหรียญทอง PBL 2 สมัย (บดินทรเดชา)",
      aw6_desc:
        "<li>รางวัลเหรียญทอง PBL: เรื่องการปลูกผักไฮโดรโปนิกส์</li><li>รางวัลเหรียญทอง PBL: เรื่องสารย้อมคราบจุลินทรีย์จากบลูเบอร์รี่</li>",
      sec_intern_1: "ประสบการณ์",
      sec_intern_2: "ฝึกงาน",
      intern_company: "บริษัท โกลบอลเทคโนโลยี อินทิเกรเทด จำกัด",
      intern_desc:
        '<strong class="text-cyberpink">งานที่ได้รับมอบหมาย:</strong> วิเคราะห์และแก้ไขปัญหาสแปมบนเพจ Facebook โดยรับหน้าที่เป็น <strong class="text-cybergreen">ผู้นำทีม</strong> คิดและเสนอแนวทางแก้ไขปัญหา นำเสนอหลัก และสรุปแนวทาง/ผลการดำเนินงาน',
      intern_c1: "วิเคราะห์ปัญหาสแปมเพจ",
      intern_c2: "คิดและเสนอแนวทางแก้ไข",
      intern_c3: "เป็นผู้นำทีมดำเนินงาน",
      intern_c4: "นำเสนอหลักและสรุปผล",
      sec_music_1: "ดนตรี สื่อ",
      sec_music_2: "& กิจกรรม",
      m1_title: "ชนะเลิศอันดับ 1 วงสตริงคอมโบ (มือกลอง)",
      m1_desc: "เข้าร่วมการแข่งขันวงสตริงคอมโบ ตำแหน่งกลอง ในงานมหกรรมกีฬา ดนตรี ศิลปะและวัฒนธรรม (กีฬาสี 2567)",
      m2_title: "Open House (BODIN ACADEMIC EXPO 2025)",
      m2_desc: "ได้รับคัดเลือกเป็นวงดนตรีเล่นแสดงในงาน Open House ของโรงเรียน",
      m3_title: "ทำสื่อหาเสียงประธานคณะสี & คัดเลือกวง (ชนะเลิศ ม.ปลาย)",
      m3_desc:
        "ปี 2569: รับผิดชอบทำสื่อทุกประเภท (Banner, Poster, คลิป, Sound ประกอบ) และคัดเลือกตัวแทนวงสตริงคอมโบของคณะสีจนคว้าชนะเลิศอันดับ 1 ระดับ ม.ปลาย",
      drum_hint: "กดแป้นนีออน หรือกดปุ่ม A / S / D / F บนคีย์บอร์ดเพื่อเล่นกลองไซเบอร์!",
      sec_term_1: "เทอร์มินัล",
      sec_term_2: "โต้ตอบ",
      contact_title1: "ช่องทางติดต่อ",
      contact_sub:
        "เปิดรับโอกาสฝึกทักษะวิจัยภาคฤดูร้อน NECTEC (มี.ค.–เม.ย. 2570) และโปรเจกต์ด้าน AI, หุ่นยนต์ และซอฟต์แวร์",
    },
  };

  let currentLang = "en";
  const langToggleBtn = document.getElementById("lang-toggle");
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });
    if (langToggleBtn) {
      langToggleBtn.textContent = lang === "en" ? "TH ไทย" : "EN ENG";
    }
  }
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "th" : "en");
    });
  }

  // 5. WEB AUDIO API CYBER DRUM SYNTH
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  const vizBars = document.querySelectorAll(".viz-bar");
  function pulseViz() {
    vizBars.forEach((bar) => {
      const hPct = Math.floor(Math.random() * 85) + 15;
      bar.style.height = `${hPct}%`;
      setTimeout(() => {
        bar.style.height = "25%";
      }, 140);
    });
  }

  function playDrum(type) {
    const ac = getAudioCtx();
    const now = ac.currentTime;
    pulseViz();

    if (type === "kick") {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.18);
      gain.gain.setValueAtTime(0.9, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.connect(gain).connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === "snare") {
      const bufferSize = ac.sampleRate * 0.16;
      const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ac.createBufferSource();
      noise.buffer = buffer;
      const filter = ac.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 900;
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.55, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
      noise.connect(filter).connect(gain).connect(ac.destination);
      noise.start(now);
    } else if (type === "hihat") {
      const bufferSize = ac.sampleRate * 0.06;
      const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ac.createBufferSource();
      noise.buffer = buffer;
      const filter = ac.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 6000;
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);
      noise.connect(filter).connect(gain).connect(ac.destination);
      noise.start(now);
    } else if (type === "crash") {
      const bufferSize = ac.sampleRate * 0.45;
      const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ac.createBufferSource();
      noise.buffer = buffer;
      const filter = ac.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 4200;
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      noise.connect(filter).connect(gain).connect(ac.destination);
      noise.start(now);
    }
  }

  document.querySelectorAll(".drum-pad").forEach((pad) => {
    pad.addEventListener("click", () => {
      pad.classList.add("active");
      playDrum(pad.dataset.sound);
      setTimeout(() => pad.classList.remove("active"), 130);
    });
  });

  window.addEventListener("keydown", (e) => {
    if (document.activeElement && document.activeElement.id === "term-input") return;
    const key = e.key.toLowerCase();
    const pad = document.querySelector(`.drum-pad[data-key="${key}"]`);
    if (pad) {
      pad.classList.add("active");
      playDrum(pad.dataset.sound);
      setTimeout(() => pad.classList.remove("active"), 130);
    }
  });

  // 6. INTERACTIVE CYBER SHELL TERMINAL
  const termOutput = document.getElementById("term-output");
  const termForm = document.getElementById("term-form");
  const termInput = document.getElementById("term-input");

  function printTerm(html, cls = "text-zinc-200") {
    if (!termOutput) return;
    const line = document.createElement("div");
    line.className = cls;
    line.innerHTML = html;
    termOutput.appendChild(line);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function runCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    printTerm(`<span class="text-cyberpink">root@peam:~$</span> ${cmd}`, "text-white");

    switch (cmd) {
      case "help":
        printTerm(
          `Available commands: <span class="text-cybergreen">whoami</span>, <span class="text-cyberpink">skills</span>, <span class="text-cyberred">awards</span>, <span class="text-cybergreen">intern</span>, <span class="text-cyberpink">music</span>, <span class="text-white">overdrive</span>, <span class="text-cybergreen">lang</span>, <span class="text-zinc-400">contact</span>, <span class="text-zinc-400">clear</span>`
        );
        break;
      case "whoami":
        printTerm(
          `Name: <span class="text-cyberpink font-bold">Peerapong (Peam) Thaveemaitree</span> | Age: 17 | Bodindecha (Sing Singhaseni) School, M.5 King's Class (GPAX 3.61)`
        );
        printTerm(`Goal: NECTEC Summer Research Skill Internship (Programming, AI, Robotics & IoT) — Mar–Apr 2570.`, "text-cybergreen");
        break;
      case "skills":
        printTerm(`Code: <span class="text-cyberpink">C++</span>, <span class="text-cybergreen">C</span>, <span class="text-cyberred">Python</span>`);
        printTerm(`Languages: <span class="text-cybergreen">English (CEFR B2 - Engenius)</span> | <span class="text-cyberred">Chinese (HSK 1)</span>`);
        break;
      case "awards":
        printTerm(`1. POSN Computer Camp 1 (สอวน.คอมพิวเตอร์ ค่าย 1)`, "text-cyberpink");
        printTerm(`2. 1st Place Overall — Mahidol Science & Innovation Workshop`, "text-cybergreen");
        printTerm(`3. RoboRAVE Thailand 2026 – Alpine (Autonomous Robotics)`, "text-cyberred");
        printTerm(`4. 7th KIBO Robot Programming Challenge (NSTDA SPACE Education - Active)`, "rainbow-text font-bold");
        printTerm(`5. TEP-TEPE Pre-Engineering 2025: Software Engineering (Thammasat)`);
        printTerm(`6. 2x Gold Medal PBL (Hydroponics & Blueberry Microbial Dye)`);
        break;
      case "intern":
        printTerm(
          `Global Technology Integrated Co., Ltd. (2 Months) — Team Leader resolving Facebook Page spam, leading strategy, main presentations & final summary.`,
          "text-cybergreen"
        );
        break;
      case "music":
        printTerm(
          `1st Place String Combo Drummer (2567) | Open House Band (2568) | Campaign Media Director & Band Scout 1st Place Sr. High (2569) @chatbodin.official`,
          "text-cyberpink"
        );
        break;
      case "overdrive":
        setOverdrive(!overdrive);
        printTerm(`HYPER-OVERDRIVE MODE => ${overdrive ? "ENGAGED ⚡" : "DISENGAGED"}`, "rainbow-text font-bold");
        break;
      case "lang":
        applyLanguage(currentLang === "en" ? "th" : "en");
        printTerm(`Interface language switched to: ${currentLang.toUpperCase()}`, "text-cybergreen");
        break;
      case "contact":
        printTerm(`Email: peerapong.thav@gmail.com | Tel: 099-757-6749 | IG: @chatbodin.official`, "text-cybergreen");
        break;
      case "clear":
        if (termOutput) termOutput.innerHTML = "";
        break;
      default:
        printTerm(`Command not found: "${cmd}". Type <span class="text-cybergreen">help</span>.`, "text-cyberred");
    }
  }

  if (termForm) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(termInput.value);
      termInput.value = "";
    });
  }

  document.querySelectorAll(".cmd-chip").forEach((chip) => {
    chip.addEventListener("click", () => runCommand(chip.dataset.cmd));
  });

  // 7. SCROLL REVEAL + SKILL BAR FILL
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
            bar.style.width = bar.dataset.width;
          });
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // 8. 3D TILT HOVER ON CARDS
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) scale(1.015)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
    });
  });

  // 9. COPY TO CLIPBOARD WITH TOAST
  const copyToast = document.getElementById("copy-toast");
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        if (copyToast) {
          copyToast.textContent = `COPIED: ${text} // UPLINK READY`;
          copyToast.classList.remove("opacity-0");
          setTimeout(() => copyToast.classList.add("opacity-0"), 2200);
        }
      } catch {
        // Fallback ignored if clipboard blocked
      }
    });
  });
})();
