/* ── Knowledge Base ─────────────────────────────────────── */
const KB = {
  internet: {
    title: "Internet Troubleshooting",
    icon: "🌐",
    intro: "No problem — let's get you back online. Here are the most common fixes:",
    steps: [
      { label: "Restart your router/modem", detail: "Unplug it from the wall, wait 30 seconds, then plug it back in. Allow 2 minutes to reconnect." },
      { label: "Check your network adapter", detail: "Right-click the network icon in the taskbar → <strong>Troubleshoot problems</strong>. Windows will attempt an auto-fix." },
      { label: "Forget & reconnect to Wi-Fi", detail: "Go to <strong>Settings → Wi-Fi → Manage known networks</strong>, select your network, click <strong>Forget</strong>, then reconnect with your password." },
      { label: "Flush DNS cache", detail: "Open Command Prompt as Administrator and run: <code>ipconfig /flushdns</code> then press Enter." },
      { label: "Try a different browser", detail: "If a specific site won't load, try Chrome, Edge, or Firefox to rule out browser-specific issues." },
    ],
    note: "Still not working? Call ext. 1001 or submit a ticket — we'll remote in and take a look."
  },

  outlook: {
    title: "Outlook / Email Issues",
    icon: "📧",
    intro: "Email giving you trouble? Let's walk through the most common causes:",
    steps: [
      { label: "Check your internet connection first", detail: "Outlook needs a live connection to send/receive. Confirm you're online before proceeding." },
      { label: "Look at the Outbox folder", detail: "Stuck messages sitting in Outbox are often the issue. Open <strong>Outbox</strong>, delete the stuck message, and try resending." },
      { label: "Repair your Outlook profile", detail: "Go to <strong>Control Panel → Mail → Show Profiles → Properties → Email Accounts</strong>. Select your account and click <strong>Repair</strong>." },
      { label: "Check your mailbox size", detail: "A full mailbox blocks new mail. Go to <strong>File → Tools → Mailbox Cleanup</strong> and delete or archive old items." },
      { label: "Disable add-ins", detail: "Start Outlook in safe mode: press <strong>Win + R</strong>, type <code>outlook /safe</code>, press Enter. If it works, an add-in is the culprit." },
    ],
    note: "Password issues? Contact IT directly — we can reset your account credentials securely."
  },

  printers: {
    title: "Printer Troubleshooting",
    icon: "🖨️",
    intro: "Printers are a classic pain point. Let's diagnose the issue step by step:",
    steps: [
      { label: "Check cables and power", detail: "Ensure the printer is powered on, the USB or network cable is seated firmly, and the paper tray is loaded." },
      { label: "Clear the print queue", detail: "Go to <strong>Control Panel → Devices and Printers</strong>, right-click your printer → <strong>See what's printing</strong>. Cancel all stuck jobs." },
      { label: "Restart the Print Spooler", detail: "Open <strong>Services</strong> (search in Start), find <strong>Print Spooler</strong>, right-click → <strong>Restart</strong>. This fixes most queue issues." },
      { label: "Update or reinstall drivers", detail: "Go to <strong>Device Manager → Printers</strong>, right-click your printer → <strong>Update driver</strong>. Or download drivers from the manufacturer's website." },
      { label: "Set as default printer", detail: "In <strong>Devices and Printers</strong>, right-click your printer → <strong>Set as default printer</strong> to make sure jobs go to the right device." },
    ],
    note: "For network printers, confirm you're on the correct office Wi-Fi network. Some printers only work on the wired LAN."
  },

  audio: {
    title: "Audio / Sound Issues",
    icon: "🔊",
    intro: "No sound or bad audio quality? Here's how to fix it quickly:",
    steps: [
      { label: "Check volume and mute", detail: "Click the speaker icon in the taskbar — confirm it isn't muted and volume is above 20%. Also check physical speaker or headset volume knobs." },
      { label: "Select the right playback device", detail: "Right-click the speaker icon → <strong>Open Sound settings → Output device</strong>. Select your headphones or speakers from the dropdown." },
      { label: "Run the Audio Troubleshooter", detail: "Go to <strong>Settings → System → Troubleshoot → Other troubleshooters → Playing Audio</strong> → Run." },
      { label: "Update audio drivers", detail: "Open <strong>Device Manager → Sound, video and game controllers</strong>, right-click your audio device → <strong>Update driver → Search automatically</strong>." },
      { label: "Restart the Windows Audio service", detail: "Open <strong>Services</strong>, find <strong>Windows Audio</strong>, right-click → <strong>Restart</strong>. This resolves many stuck-audio situations." },
    ],
    note: "For headsets with a mute button on the cable, check that physical mute switch — it's easy to miss."
  },

  hardware: {
    title: "Hardware Issues",
    icon: "🖥️",
    intro: "Hardware problems can feel daunting, but many are quick fixes. Let's start safely:",
    steps: [
      { label: "Restart your computer first", detail: "A full restart clears temporary states and often resolves random hardware misbehavior." },
      { label: "Check all cable connections", detail: "Reseat monitor, keyboard, mouse, and power cables. A loose DisplayPort or HDMI cable is a frequent culprit for display problems." },
      { label: "Check Device Manager for errors", detail: "Press <strong>Win + X → Device Manager</strong>. Look for yellow ⚠️ warning icons — those devices need attention." },
      { label: "Run Windows Memory Diagnostic", detail: "Press <strong>Win + R</strong>, type <code>mdsched</code>, press Enter. Schedule a RAM check for next reboot. Bad RAM causes crashes and freezes." },
      { label: "Check temperatures", detail: "Download <strong>HWMonitor</strong> (free) and check CPU/GPU temps. If CPU is above 90°C at idle, the cooling system may need cleaning." },
    ],
    note: "⚠️ Do NOT open your computer case — contact IT for physical hardware repairs. Opening the case may void your warranty."
  }
};

/* ── Keyword Matching ───────────────────────────────────── */
const KEYWORD_MAP = {
  internet: [
    "internet","wifi","wi-fi","network","connection","slow","offline","router",
    "dns","browsing","website","online","bandwidth","ethernet","disconnect"
  ],
  outlook: [
    "outlook","email","mail","inbox","outbox","send","receive","attachment",
    "calendar","teams","mailbox","password","account","spam","bounce"
  ],
  printers: [
    "printer","print","printing","paper","ink","toner","scanner","scan",
    "jam","spooler","driver","queue","copier","fax"
  ],
  audio: [
    "audio","sound","volume","speaker","headphone","headset","microphone","mic",
    "mute","muted","noise","hear","hearing","playback","recording","buzz","static"
  ],
  hardware: [
    "hardware","computer","pc","laptop","screen","monitor","keyboard","mouse",
    "crash","freeze","slow","blue screen","bsod","ram","memory","cpu","boot","startup","usb","port"
  ]
};

const GREETINGS = ["hi","hello","hey","good morning","good afternoon","good evening","sup","yo"];
const THANKS    = ["thanks","thank you","thx","cheers","appreciate","great","perfect","solved","fixed"];
const GOODBYE   = ["bye","goodbye","cya","see you","take care","that's all","done"];

/* ── Helpers ────────────────────────────────────────────── */
function detectCategory(text) {
  const lower = text.toLowerCase();
  for (const [cat, words] of Object.entries(KEYWORD_MAP)) {
    if (words.some(w => lower.includes(w))) return cat;
  }
  return null;
}

function buildStepsHTML(cat) {
  const data = KB[cat];
  const items = data.steps.map((s, i) =>
    `<li><strong>Step ${i+1}: ${s.label}</strong><br>${s.detail}</li>`
  ).join("");
  return `
    <div class="steps-title">${data.icon} ${data.title}</div>
    <p style="margin-bottom:10px;color:var(--text-muted);font-size:13px;">${data.intro}</p>
    <ol>${items}</ol>
    <div class="note">${data.note}</div>
  `;
}

function generateResponse(userText) {
  const lower = userText.toLowerCase().trim();

  if (GREETINGS.some(g => lower === g || lower.startsWith(g + " ") || lower.startsWith(g + "!"))) {
    return "Hey there! 👋 I'm Bongiswa from IT Support. What can I help you with today? You can select a category on the left, or just describe your issue and I'll point you in the right direction.";
  }

  if (THANKS.some(t => lower.includes(t))) {
    return "Happy to help! 😊 Let me know if anything else comes up. You can also reach us at +268 79056602 for urgent issues.";
  }

  if (GOODBYE.some(g => lower.includes(g))) {
    return "Take care! Don't hesitate to reach out if the issue returns. Have a great day! 👍";
  }

  const cat = detectCategory(lower);
  if (cat) {
    return buildStepsHTML(cat);
  }

  // Fallback
  return `I want to make sure I give you the right fix. Could you tell me a bit more? For example:
    <ul style="margin-top:8px;padding-left:16px;display:flex;flex-direction:column;gap:5px;">
      <li>Is this about your <strong>internet</strong>, <strong>email</strong>, a <strong>printer</strong>, <strong>audio</strong>, or <strong>hardware</strong>?</li>
      <li>What exactly is happening — any error messages?</li>
      <li>Did anything change before the issue started?</li>
    </ul>
    <div class="note">You can also click a category button in the sidebar for instant steps.</div>`;
}

/* ── DOM & State ────────────────────────────────────────── */
const chatWindow  = document.getElementById("chatWindow");
const userInput   = document.getElementById("userInput");
const sendBtn     = document.getElementById("sendBtn");
const clearBtn    = document.getElementById("clearBtn");
const catButtons  = document.querySelectorAll(".cat-btn");

function appendMessage(role, html, label) {
  const wrapper = document.createElement("div");
  wrapper.className = `message ${role}`;

  const avatarContent = role === "bot"
    ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`
    : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;

  wrapper.innerHTML = `
    <div class="msg-avatar">${avatarContent}</div>
    <div class="msg-body">
      <div class="msg-label">${label || (role === "bot" ? "Bongiswa · IT Support" : "You")}</div>
      <div class="bubble">${html}</div>
    </div>
  `;

  chatWindow.appendChild(wrapper);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return wrapper;
}

function showTyping() {
  const wrapper = document.createElement("div");
  wrapper.className = "message bot";
  wrapper.id = "typingIndicator";
  wrapper.innerHTML = `
    <div class="msg-avatar">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
    </div>
    <div class="msg-body">
      <div class="msg-label">Bongiswa · IT Support</div>
      <div class="bubble">
        <div class="typing-indicator">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
  `;
  chatWindow.appendChild(wrapper);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.remove();
}

function botReply(response) {
  showTyping();
  const delay = 700 + Math.min(response.length * 0.5, 800);
  setTimeout(() => {
    removeTyping();
    appendMessage("bot", response);
  }, delay);
}

function handleSend() {
  const text = userInput.value.trim();
  if (!text) return;

  // Clear active category selection when user types
  catButtons.forEach(b => b.classList.remove("active"));

  appendMessage("user", text);
  userInput.value = "";

  const response = generateResponse(text);
  botReply(response);
}

/* ── Category Buttons ───────────────────────────────────── */
catButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.category;

    catButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const data = KB[cat];
    appendMessage("user", `Show me steps for: <strong>${data.title}</strong>`);
    botReply(buildStepsHTML(cat));
  });
});

/* ── Input Events ───────────────────────────────────────── */
sendBtn.addEventListener("click", handleSend);
userInput.addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
});

clearBtn.addEventListener("click", () => {
  chatWindow.innerHTML = "";
  catButtons.forEach(b => b.classList.remove("active"));
  setTimeout(() => {
    appendMessage("bot", "Conversation cleared. I'm still here — what do you need help with?");
  }, 150);
});

/* ── Welcome Message ────────────────────────────────────── */
(function init() {
  appendMessage("bot",
  `Welcome to the IT Help Desk! 👋 I'm <strong>Bongiswa</strong>, your support technician.<br><br>
     You can:
     <ul style="margin-top:8px;padding-left:16px;display:flex;flex-direction:column;gap:5px;">
       <li>Click a <strong>category</strong> in the sidebar for instant troubleshooting steps</li>
       <li>Or just <strong>describe your problem</strong> below and I'll guide you through it</li>
     </ul>
     <div class="note">For emergencies, call +268 79056602 or email masilelampendulo40@gmail.com</div>`
  );
})();