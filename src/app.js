const timeGradients = {
  dawn:      ["#7dd3fc", "#06b6d4"],
  morning:   ["#06b6d4", "#f97316"],
  midday:    ["#f97316", "#eab308"],
  afternoon: ["#eab308", "#f97316"],
  golden:    ["#f97316", "#ec4899", "#a855f7"],
  night:     ["#6366f1", "#a855f7"],
};

const timeSlots = [
  {
    start: 0,
    end: 6,
    activity: "Rest",
    energy: "quiet",
    icon: "🌙",
    gradient: "night",
    theme: "dark",
    description: "The system is resting. So should you."
  },
  {
    start: 6,
    end: 9,
    activity: "Deep Work",
    energy: "fresh",
    icon: "🌅",
    gradient: "dawn",
    theme: "light",
    description: "Use the quiet start for one clean piece of focused progress."
  },
  {
    start: 9,
    end: 12,
    activity: "Marketing Outreach",
    energy: "peak",
    icon: "📈",
    gradient: "morning",
    theme: "light",
    description: "Turn warm leads into conversations while energy and attention are high."
  },
  {
    start: 12,
    end: 15,
    activity: "Strategic Planning",
    energy: "focused",
    icon: "📊",
    gradient: "midday",
    theme: "light",
    description: "Make the next decision easier by turning complexity into a clear path."
  },
  {
    start: 15,
    end: 18,
    activity: "Team Collaboration",
    energy: "social",
    icon: "🤝",
    gradient: "afternoon",
    theme: "light",
    description: "Bring the team context together and clear the decisions ready for you."
  },
  {
    start: 18,
    end: 20,
    activity: "Golden Hour",
    energy: "reflective",
    icon: "🌸",
    gradient: "golden",
    theme: "golden",
    description: "Step back. The day's work is done. Let what matters settle."
  },
  {
    start: 20,
    end: 24,
    activity: "Wind Down",
    energy: "quiet",
    icon: "🌙",
    gradient: "night",
    theme: "dark",
    description: "Close the day gently and protect tomorrow from unnecessary noise."
  }
];

const dayBlocks = [
  {
    label: "Marketing Outreach",
    window: "09:00-10:30",
    accent: "#d7824a",
    copy: "turn warm leads into booked creator conversations before the afternoon dip."
  },
  {
    label: "Finance Reconciliation",
    window: "10:30-12:00",
    accent: "#b89b5e",
    copy: "give yourself the relief of knowing what is true, not merely what is moving."
  },
  {
    label: "Funnel Repair",
    window: "13:00-14:30",
    accent: "#7f8a72",
    copy: "choose one leak in the path from attention to purchase and make it easier for customers to say yes."
  },
  {
    label: "Email Campaign",
    window: "14:30-16:00",
    accent: "#7a2e35",
    copy: "make the next send feel timely, useful, and easy to act on."
  },
  {
    label: "Operations Reset",
    window: "16:00-17:30",
    accent: "#607d94",
    copy: "end the day with fewer open loops than you started with."
  }
];

const quests = [
  ["Marketing Outreach", "Send 8 creator follow-ups", "2/8", "active"],
  ["Finance", "Clear receipt exceptions", "5 unresolved", "watch"],
  ["Funnel", "Pick one checkout repair", "Decision needed", "decision"],
  ["Email", "Approve campaign angle", "Ready for review", "open"]
];

const scores = [
  {
    label: "Personal Operations",
    score: 72,
    tone: "yellow",
    detail: [
      ["Quest completion", "72% and rising", "watch"],
      ["Morning plan clarity", "Strong", "good"],
      ["Yesterday carryover", "2 open loops, both contained", "watch"]
    ]
  },
  {
    label: "Katharē Health",
    score: 85,
    tone: "green",
    detail: [
      ["Customer State Health", "Strong foundation, retention has room to grow", "watch"],
      ["Experiment Portfolio", "2/3 slots filled and clean", "good"],
      ["Revenue Health", "₱980K vs ₱1.2M, direction is clear", "watch"]
    ]
  },
  {
    label: "System Integrity",
    score: 91,
    tone: "green",
    detail: [
      ["Agent Sync", "Your team is active around you", "good"],
      ["Pipeline Health", "Current", "good"],
      ["Decision Velocity", "1.2 days avg", "good"]
    ]
  },
  {
    label: "Overall Constance",
    score: 83,
    tone: "green",
    detail: [
      ["Weighted average", "83/100", "good"],
      ["Main constraint", "First-buy repeat rate, clear path available", "watch"],
      ["Best next move", "Review integrity report when you have focus", "decision"]
    ]
  }
];

const customerStates = [
  ["Cold", 15, "#c4b29e"],
  ["Curious", 22, "#d7824a"],
  ["Considering", 18, "#b89b5e"],
  ["First-buy", 12, "#7f8a72"],
  ["Repeat", 19, "#607d94"],
  ["Advocate", 8, "#7a2e35"],
  ["Dormant", 4, "#8f8f83"],
  ["Churned", 2, "#a44a3f"]
];

const decisions = [
  ["Experiment 18 Kill Decision", "Claude has done the analysis and is ready with a recommendation. This is the strategic judgment only you can bring.", "Claude/STR"],
  ["Dormant threshold change", "Alfie found a cleaner way to catch customer drift earlier. The context is ready when you are.", "Alfie/ALF"]
];

const agents = [
  ["Savannah", "SVN", "Active", "2h ago", "Baseline computation", "good"],
  ["Alfie", "ALF", "Active", "15m ago", "Integrity check", "good"],
  ["Claude", "STR", "Ready", "1h ago", "Exp 18 recommendation", "wait"],
  ["Nikki", "NIK", "Active", "30m ago", "SMS prep", "good"],
  ["Remi", "DES", "Active", "45m ago", "Creative variants", "good"],
  ["Alex", "OPS", "You", "Now", "2 thoughtful approvals", "human"]
];

const planningViews = {
  Daily: [
    ["Today's SBO Focus", "Experiment 19 mid-check. Clean data now means trustworthy insight later."],
    ["Recommended Block", "09:30-10:00 Review Alfie's integrity report, only if your focus is available."],
    ["Strategic Priority", "Customer state optimization. The rest can wait."]
  ],
  Weekly: [
    ["Experiment timeline", "Exp 19 readout in 18 days. You are building evidence, not guessing."],
    ["Agent sprint", "Savannah baselines, Remi variants, Alfie integrity. The team has the moving parts."],
    ["Upcoming decision", "Exp 18 kill approval is ready for your judgment."]
  ],
  Monthly: [
    ["Transition goal", "First-buy → Repeat target: 30%. The path is visible."],
    ["Distribution trend", "+₱42K/month stationary projection if the system keeps improving."],
    ["Planning session", "Next quarter state goals draft. Ambitious, but no longer abstract."]
  ]
};

const chat = [
  ["agent", "Good morning. Your day has one obvious business lever: outreach before finance, because timing matters."],
  ["user", "What did I do well yesterday?"],
  ["agent", "You clarified the Mission Control architecture and turned Constance OS into a visible prototype. That was real forward motion."],
  ["agent", "Recommended first move: finish the creator follow-ups, then let Alfie handle reconciliation in the next block."]
];

const el = (tag, className, html) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html) node.innerHTML = html;
  return node;
};

const statusLabel = (tone) => {
  if (tone === "good") return "✓";
  if (tone === "decision") return "!";
  if (tone === "human") return "You";
  return "•";
};

const formatTime = (date) =>
  date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

function currentSlot(hour) {
  return timeSlots.find((slot) => hour >= slot.start && hour < slot.end) || timeSlots[1];
}

function applyTheme(theme) {
  const html = document.documentElement;
  if (html.dataset.theme === theme) return;
  html.classList.add("theme-fading");
  setTimeout(() => {
    html.dataset.theme = theme;
    html.classList.remove("theme-fading");
  }, 400);
}

function arcPoint(hour) {
  const clampedHour = Math.max(6, Math.min(18, hour));
  const progress = (clampedHour - 6) / 12;
  const angle = Math.PI * (1 - progress);
  const radius = 150;
  const centerX = 175;
  const centerY = 175;

  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY - radius * Math.sin(angle),
    progress
  };
}

function progressPath(point) {
  if (point.progress <= 0) return "M 25 175";
  return `M 25 175 A 150 150 0 0 1 ${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
}

function gradientStops(name) {
  const colors = timeGradients[name];
  const step = colors.length === 1 ? 0 : 100 / (colors.length - 1);
  return colors
    .map((color, index) => `<stop offset="${index * step}%" stop-color="${color}" />`)
    .join("");
}

function timePoint(hour, label, icon) {
  const point = arcPoint(hour);
  const labelY = hour === 12 ? 20 : 214;
  const iconY = hour === 12 ? 48 : 182;
  return `
    <circle class="time-point" cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="4" />
    <text class="arc-icon" x="${point.x.toFixed(2)}" y="${iconY}">${icon}</text>
    <text class="arc-label" x="${point.x.toFixed(2)}" y="${labelY}">${label}</text>
  `;
}

function renderTimeArc() {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  const slot = currentSlot(hour);
  const marker = arcPoint(hour);
  const slotGradient = timeGradients[slot.gradient];
  const timeArcContainer = document.querySelector("#timeArcContainer");

  document.documentElement.style.setProperty("--arc-start", slotGradient[0]);
  document.documentElement.style.setProperty("--arc-end", slotGradient[slotGradient.length - 1]);
  applyTheme(slot.theme);
  timeArcContainer.setAttribute(
    "aria-label",
    `${formatTime(now)}. Recommended activity: ${slot.activity}. Energy state: ${slot.energy}.`
  );

  timeArcContainer.innerHTML = `
    <svg class="time-arc" viewBox="0 0 350 240" role="img" aria-label="12-hour arc from 6 AM to 6 PM">
      <defs>
        <linearGradient id="timeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          ${gradientStops(slot.gradient)}
        </linearGradient>
        <path id="arcMotionPath" d="M 25 175 A 150 150 0 0 1 325 175" />
      </defs>
      <path class="arc-track arc-outer-glow" d="M 25 175 A 150 150 0 0 1 325 175" />
      <path class="arc-track" d="M 25 175 A 150 150 0 0 1 325 175" />
      <path class="arc-progress" d="${progressPath(marker)}" />
      <path class="energy-intensity" d="M 55 175 A 120 120 0 0 1 295 175" />
      <line class="activity-connector" x1="${marker.x.toFixed(2)}" y1="${(marker.y + 16).toFixed(2)}" x2="${marker.x.toFixed(2)}" y2="224" />
      ${timePoint(6, "6 AM", "🌅")}
      ${timePoint(12, "12 PM", "☀️")}
      ${timePoint(18, "6 PM", "🌙")}
      <text class="arc-icon period-icon" x="92" y="111">⚡</text>
      <text class="arc-icon period-icon" x="258" y="111">🤝</text>
      <circle class="arc-particle" r="2.5">
        <animateMotion dur="11s" repeatCount="indefinite" rotate="auto">
          <mpath href="#arcMotionPath" />
        </animateMotion>
      </circle>
      <circle class="arc-particle delay-one" r="2">
        <animateMotion dur="15s" begin="-5s" repeatCount="indefinite" rotate="auto">
          <mpath href="#arcMotionPath" />
        </animateMotion>
      </circle>
      <circle class="current-time-marker" cx="${marker.x.toFixed(2)}" cy="${marker.y.toFixed(2)}" r="11" />
    </svg>

    <div class="activity-card" style="--activity-accent:${slotGradient[0]}">
      <span class="activity-accent" aria-hidden="true"></span>
      <div class="activity-content">
        <div class="time-context">${formatTime(now)} • ${slot.energy} energy</div>
        <h3>${slot.activity}</h3>
        <p>${slot.description}</p>
      </div>
    </div>
  `;
}

function setActiveBlock(index) {
  const block = dayBlocks[index];
  document.documentElement.style.setProperty("--active-accent", block.accent);
  document.querySelector("#active-block-copy").textContent = `${block.label} is the current highest-leverage block: ${block.copy}`;

  document.querySelectorAll(".clock-chip").forEach((chip, chipIndex) => {
    chip.classList.toggle("active", chipIndex === index);
  });
}

document.querySelector("#clockControls").append(
  ...dayBlocks.map((block, index) => {
    const chip = el(
      "button",
      "clock-chip",
      `<span style="background:${block.accent}"></span><strong>${block.label}</strong><small>${block.window}</small>`
    );
    chip.type = "button";
    chip.addEventListener("click", () => setActiveBlock(index));
    return chip;
  })
);

document.querySelector("#questList").append(
  ...quests.map(([area, task, meta, tone]) =>
    el(
      "article",
      `quest-item ${tone}`,
      `<div>
        <span class="mono">${area}</span>
        <h4>${task}</h4>
      </div>
      <strong>${meta}</strong>`
    )
  )
);

document.querySelector("#chatThread").append(
  ...chat.map(([sender, message]) =>
    el("div", `chat-bubble ${sender}`, `<p>${message}</p>`)
  )
);

const scoreGrid = document.querySelector("#scoreGrid");
const scoreDetail = document.querySelector("#scoreDetail");

function showScore(index) {
  const item = scores[index];
  scoreDetail.hidden = false;
  scoreDetail.innerHTML = `
    <div class="section-heading compact">
      <div>
        <p class="eyebrow">${item.label}</p>
        <h3>${item.score}/100, with the path forward visible.</h3>
      </div>
    </div>
    <div class="metric-list">
      ${item.detail.map(([name, value, tone]) => `
        <div class="metric-row ${tone}">
          <span>${statusLabel(tone)}</span>
          <strong>${name}</strong>
          <em>${value}</em>
        </div>
      `).join("")}
    </div>
  `;
  document.querySelectorAll(".score-card").forEach((card, cardIndex) => {
    card.classList.toggle("active", cardIndex === index);
  });
}

scoreGrid.append(
  ...scores.map((item, index) => {
    const card = el(
      "button",
      `score-card ${item.tone}`,
      `<span class="score-ring" style="--score:${item.score * 3.6}deg"><strong>${item.score}</strong></span>
       <small>${item.label}</small>`
    );
    card.type = "button";
    card.addEventListener("click", () => showScore(index));
    return card;
  })
);

document.querySelector("#stateBar").append(
  ...customerStates.map(([label, percent]) =>
    el("div", "state-segment", `<span>${label}</span><strong>${percent}%</strong>`)
  )
);

document.querySelectorAll(".state-segment").forEach((segment, index) => {
  const [, percent, color] = customerStates[index];
  segment.style.width = `${percent}%`;
  segment.style.background = color;
});

const stateDetail = document.querySelector("#stateDetail");
const toggleStateDetail = () => {
  stateDetail.hidden = !stateDetail.hidden;
  stateDetail.innerHTML = `
    <div class="metric-list">
      <div class="metric-row good"><span>✓</span><strong>Transition Baselines</strong><em>Stable. You set this up well.</em></div>
      <div class="metric-row watch"><span>•</span><strong>First-buy → Repeat</strong><em>24%, target 30%. Room to grow.</em></div>
      <div class="metric-row decision"><span>!</span><strong>Repeat → Dormant</strong><em>4 customers flagged early enough to investigate.</em></div>
    </div>
    <button class="secondary-action" type="button">View in Airtable</button>
  `;
};

document.querySelector("#toggleStateDetail").addEventListener("click", toggleStateDetail);
document.querySelector("#stateBar").addEventListener("click", toggleStateDetail);

document.querySelector("#decisionQueue").append(
  ...decisions.map(([title, summary, agent]) =>
    el(
      "article",
      "decision-card",
      `<div>
        <span class="mono">${agent}</span>
        <h4>${title}</h4>
        <p>${summary}</p>
      </div>
      <div class="decision-actions">
        <button type="button">Approve</button>
        <button type="button">Reject</button>
        <button type="button">More Info</button>
      </div>`
    )
  )
);

const agentDetail = document.querySelector("#agentDetail");
document.querySelector("#agentGrid").append(
  ...agents.map(([name, code, status, updated, pending, tone]) => {
    const card = el(
      "button",
      `agent-card ${tone}`,
      `<strong>${name}</strong><span>${code}</span><em>${status}</em><small>${updated} · ${pending}</small>`
    );
    card.type = "button";
    card.addEventListener("click", () => {
      agentDetail.hidden = false;
      agentDetail.innerHTML = `
        <div class="section-heading compact">
          <div>
            <p class="eyebrow">${code}</p>
            <h3>${name} has context ready for you.</h3>
          </div>
          <span class="status-pill open">${status}</span>
        </div>
        <div class="metric-list">
          <div class="metric-row good"><span>✓</span><strong>Last action</strong><em>Updated the dashboard signal</em></div>
          <div class="metric-row watch"><span>•</span><strong>Current focus</strong><em>${pending}</em></div>
          <div class="metric-row decision"><span>!</span><strong>Quick action</strong><em>View details when you have the attention for it</em></div>
        </div>
      `;
    });
    return card;
  })
);

const planningContent = document.querySelector("#planningContent");
function setPlanningView(name) {
  planningContent.innerHTML = planningViews[name]
    .map(([label, value]) => `<div class="planning-row"><span class="mono">${label}</span><strong>${value}</strong></div>`)
    .join("");
  document.querySelectorAll(".view-tab").forEach((tab) => tab.classList.toggle("active", tab.textContent === name));
}

document.querySelector("#viewTabs").append(
  ...Object.keys(planningViews).map((name) => {
    const tab = el("button", "view-tab", name);
    tab.type = "button";
    tab.addEventListener("click", () => setPlanningView(name));
    return tab;
  })
);

renderTimeArc();
setInterval(renderTimeArc, 15 * 60 * 1000);
setActiveBlock(0);
showScore(1);
setPlanningView("Daily");

// FAB chat toggle
const chatFab = document.querySelector("#chatFab");
const agentChat = document.querySelector("#agentChat");

chatFab.addEventListener("click", () => {
  const isHidden = agentChat.classList.toggle("is-hidden");
  chatFab.setAttribute("aria-expanded", String(!isHidden));
  agentChat.setAttribute("aria-hidden", String(isHidden));
  if (!isHidden) {
    agentChat.querySelector(".chat-thread").scrollTop = 9999;
  }
});
