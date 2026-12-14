/**
 * js/terminal.js
 * Safe browser-based terminal simulation backed by PORTFOLIO_DATA.
 * Uses native <dialog> for accessible modal behavior and focus restoration.
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const dialog = document.getElementById("terminal-dialog");
  const outputEl = document.getElementById("term-output");
  const formEl = document.getElementById("term-form");
  const inputEl = document.getElementById("term-input");
  const promptEl = document.getElementById("term-prompt");
  const shortcutsEl = document.getElementById("term-shortcuts");
  const btnLaunchTop = document.getElementById("btn-launch-terminal");
  const btnLaunchHero = document.getElementById("btn-hero-terminal");
  const btnClear = document.getElementById("btn-term-clear");
  const btnExit = document.getElementById("btn-term-exit");

  let openerEl = null;
  let cwd = "/home/pradeep";
  const history = [];
  let historyIndex = -1;

  const COMMANDS = [
    "help",
    "whoami",
    "about",
    "skills",
    "experience",
    "education",
    "projects",
    "certifications",
    "resume",
    "curl",
    "contact",
    "ls",
    "pwd",
    "cd",
    "cat",
    "history",
    "clear",
    "github",
    "linkedin",
    "exit"
  ];

  const SHORTCUTS = ["help", "whoami", "about", "skills", "experience", "projects", "resume", "clear", "exit"];

  function formatExperienceText() {
    const exp = data.experience;
    if (!exp || !Array.isArray(exp.stages)) return "";
    return (
      `${exp.organization} (${exp.span})\n` +
      exp.stages.map((s) => `  - ${s.role} (${s.period}): ${s.detail}`).join("\n\n")
    );
  }

  const VFS = {
    "/home/pradeep": {
      type: "dir",
      children: {
        "about.txt": {
          type: "file",
          text: () => `${data.profile.fullName} — ${data.profile.headline}\n${data.profile.location} • ${data.profile.availability}\n\n${data.profile.aboutText}`
        },
        "contact.txt": {
          type: "file",
          text: () => `Email: ${data.profile.email}\nGitHub: ${data.profile.github}\nLinkedIn: ${data.profile.linkedin}`
        },
        "certifications.txt": {
          type: "file",
          text: () => data.certifications.map((c) => `- ${c.name} (${c.issuer})`).join("\n")
        },
        experience: {
          type: "dir",
          children: {
            "ctrls.txt": {
              type: "file",
              text: () => formatExperienceText()
            }
          }
        },
        projects: {
          type: "dir",
          children: {
            "overview.txt": {
              type: "file",
              text: () =>
                data.existingProjects
                  .map((p) => {
                    const label = p.status ? `${p.origin} • ${p.status}` : p.origin;
                    return `${p.title} [${label}]\n  ${p.description}`;
                  })
                  .join("\n\n")
            }
          }
        }
      }
    }
  };

  function updatePrompt() {
    promptEl.textContent = `${data.profile.username}@${data.profile.hostname}:${cwd}$ `;
  }

  /* Validates and normalizes paths strictly inside the virtual /home/pradeep tree */
  function resolveVirtualPath(rawArg) {
    if (!rawArg) return "/home/pradeep";
    let candidate = rawArg.trim();
    if (!candidate) return null;

    if (candidate === "~") {
      return "/home/pradeep";
    }
    if (candidate.startsWith("~/")) {
      candidate = "/home/pradeep/" + candidate.slice(2);
    } else if (!candidate.startsWith("/")) {
      candidate = `${cwd}/${candidate}`;
    }

    const parts = candidate.split("/").filter(Boolean);
    const stack = [];
    for (const part of parts) {
      if (part === ".") continue;
      if (part === "..") {
        if (stack.length === 0) return null;
        stack.pop();
      } else {
        stack.push(part);
      }
    }

    const normalized = "/" + stack.join("/");
    if (normalized !== "/home/pradeep" && !normalized.startsWith("/home/pradeep/")) {
      return null;
    }
    return normalized;
  }

  function getVfsEntry(absPath) {
    if (!absPath) return null;
    if (absPath === "/home/pradeep") return VFS["/home/pradeep"];
    const rel = absPath.slice("/home/pradeep/".length);
    const segments = rel.split("/").filter(Boolean);
    let node = VFS["/home/pradeep"];
    for (const seg of segments) {
      if (!node || node.type !== "dir" || !node.children || !Object.prototype.hasOwnProperty.call(node.children, seg)) {
        return null;
      }
      node = node.children[seg];
    }
    return node;
  }

  function appendLine(text, commandEcho, linkInfo) {
    const entry = document.createElement("div");
    entry.className = "term-entry";

    if (typeof commandEcho === "string") {
      const echo = document.createElement("div");
      echo.className = "term-echo";
      echo.textContent = `${data.profile.username}@${data.profile.hostname}:${cwd}$ ${commandEcho}`;
      entry.appendChild(echo);
    }

    const body = document.createElement("div");
    body.textContent = text;
    entry.appendChild(body);

    if (linkInfo && linkInfo.href && linkInfo.label) {
      const linkWrap = document.createElement("div");
      const a = document.createElement("a");
      a.href = linkInfo.href;
      a.textContent = linkInfo.label;
      if (linkInfo.download) {
        a.setAttribute("download", "");
      } else {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      linkWrap.appendChild(a);
      entry.appendChild(linkWrap);
    }

    outputEl.appendChild(entry);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function printMotd() {
    outputEl.textContent = "";
    appendLine(
      `${data.profile.username}@${data.profile.hostname} — ${data.profile.fullName} (${data.profile.headline})\n` +
        `${data.profile.location} • ${data.profile.availability}\n` +
        `Type 'help' for commands or 'exit' to return.`
    );
  }

  function openTerminal(triggerEl) {
    openerEl = triggerEl && typeof triggerEl.focus === "function" ? triggerEl : document.activeElement;
    updatePrompt();
    if (outputEl.childNodes.length === 0) {
      printMotd();
    }
    if (typeof dialog.showModal === "function" && !dialog.open) {
      dialog.showModal();
    }
    inputEl.focus();
  }

  function closeTerminal() {
    if (dialog.open) {
      dialog.close();
    }
    if (openerEl && typeof openerEl.focus === "function") {
      openerEl.focus();
    }
  }

  function handleResumeOrCurl(raw) {
    const available = Boolean(window.PORTFOLIO_CV_AVAILABLE);
    if (!available) {
      appendLine(
        `CV PDF is currently unavailable on this site.\n` +
          `Real terminal command once published: ${data.profile.curlCommand}`,
        raw
      );
      return;
    }

    appendLine(
      `CV available at /${data.profile.resumePath}.\n` +
        `Real terminal command: ${data.profile.curlCommand}`,
      raw,
      { href: data.profile.resumePath, label: "Download resume.pdf", download: true }
    );
  }

  function executeCommand(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    history.push(trimmed);
    historyIndex = history.length;

    const [cmdToken, ...args] = trimmed.split(/\s+/);
    const cmd = cmdToken.toLowerCase();

    switch (cmd) {
      case "help":
        appendLine(
          "Commands: help, whoami, about, skills, experience, education, projects, certifications, resume, curl, contact, ls, pwd, cd, cat, history, clear, github, linkedin, exit",
          trimmed
        );
        break;
      case "whoami":
        appendLine(`${data.profile.fullName} — ${data.profile.headline} (${data.profile.location})`, trimmed);
        break;
      case "about":
        appendLine(`${data.profile.intro}\n\n${data.profile.aboutText}`, trimmed);
        break;
      case "skills":
        appendLine(
          data.skillCategories
            .map((cat) => `${cat.category}:\n` + cat.items.map((i) => `  - ${i.name} [${i.level}]`).join("\n"))
            .join("\n\n"),
          trimmed
        );
        break;
      case "experience":
        appendLine(formatExperienceText(), trimmed);
        break;
      case "education":
        appendLine(
          data.education.map((ed) => `${ed.degree} — ${ed.institution} (${ed.period})\n  ${ed.summary}`).join("\n\n"),
          trimmed
        );
        break;
      case "projects":
        appendLine(
          data.existingProjects
            .map((p) => {
              const label = p.status ? `${p.origin} • ${p.status}` : p.origin;
              return `${p.title} [${label}]\n  ${p.description}`;
            })
            .join("\n\n"),
          trimmed
        );
        break;
      case "certifications":
        appendLine(data.certifications.map((c) => `- ${c.name} (${c.issuer})`).join("\n"), trimmed);
        break;
      case "resume":
      case "curl":
        handleResumeOrCurl(trimmed);
        break;
      case "contact":
        appendLine(`Email: ${data.profile.email}\nGitHub: ${data.profile.github}\nLinkedIn: ${data.profile.linkedin}`, trimmed);
        break;
      case "pwd":
        appendLine(cwd, trimmed);
        break;
      case "cd": {
        if (!args[0]) {
          cwd = "/home/pradeep";
          updatePrompt();
          appendLine(cwd, trimmed);
          break;
        }
        const next = resolveVirtualPath(args[0]);
        const entry = getVfsEntry(next);
        if (!entry || entry.type !== "dir") {
          appendLine(`cd: no such directory: ${args[0]}`, trimmed);
        } else {
          cwd = next;
          updatePrompt();
          appendLine(cwd, trimmed);
        }
        break;
      }
      case "ls": {
        const targetArg = args[0] || ".";
        const resolved = resolveVirtualPath(targetArg);
        const entry = getVfsEntry(resolved);
        if (!entry) {
          appendLine(`ls: cannot access '${targetArg}': No such file or directory`, trimmed);
        } else if (entry.type === "file") {
          appendLine(targetArg, trimmed);
        } else {
          const names = Object.entries(entry.children || {}).map(([name, ch]) => (ch.type === "dir" ? name + "/" : name));
          appendLine(names.join("  ") || "(empty)", trimmed);
        }
        break;
      }
      case "cat": {
        if (!args[0]) {
          appendLine("Usage: cat <file>", trimmed);
          break;
        }
        const resolved = resolveVirtualPath(args[0]);
        const entry = getVfsEntry(resolved);
        if (!entry || entry.type !== "file") {
          appendLine(`cat: ${args[0]}: No such file`, trimmed);
        } else {
          appendLine(entry.text(), trimmed);
        }
        break;
      }
      case "history":
        appendLine(history.map((item, idx) => `${idx + 1}  ${item}`).join("\n") || "(empty)", trimmed);
        break;
      case "clear":
        printMotd();
        break;
      case "github":
        appendLine(`GitHub: ${data.profile.github}`, trimmed, { href: data.profile.github, label: "Open GitHub profile" });
        break;
      case "linkedin":
        appendLine(`LinkedIn: ${data.profile.linkedin}`, trimmed, { href: data.profile.linkedin, label: "Open LinkedIn profile" });
        break;
      case "exit":
        closeTerminal();
        break;
      default:
        appendLine(`Command not found: ${cmdToken}. Type 'help' to list commands.`, trimmed);
    }
  }

  /* Suggest matching virtual filesystem names for cd/ls/cat when possible */
  function findPathCompletion(partialArg) {
    const slashIdx = partialArg.lastIndexOf("/");
    const dirPart = slashIdx >= 0 ? partialArg.slice(0, slashIdx + 1) : "";
    const basePrefix = slashIdx >= 0 ? partialArg.slice(slashIdx + 1) : partialArg;
    const baseDirResolved = resolveVirtualPath(dirPart || ".");
    const dirEntry = getVfsEntry(baseDirResolved);
    if (!dirEntry || dirEntry.type !== "dir" || !dirEntry.children) return null;

    const matchName = Object.keys(dirEntry.children).find((name) => name.startsWith(basePrefix));
    if (!matchName) return null;
    const isDir = dirEntry.children[matchName].type === "dir";
    return `${dirPart}${matchName}${isDir ? "/" : ""}`;
  }

  SHORTCUTS.forEach((cmdName) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "term-chip";
    btn.textContent = cmdName;
    btn.addEventListener("click", () => {
      executeCommand(cmdName);
      inputEl.focus();
    });
    shortcutsEl.appendChild(btn);
  });

  if (btnLaunchTop) btnLaunchTop.addEventListener("click", () => openTerminal(btnLaunchTop));
  if (btnLaunchHero) btnLaunchHero.addEventListener("click", () => openTerminal(btnLaunchHero));
  if (btnClear) {
    btnClear.addEventListener("click", () => {
      printMotd();
      inputEl.focus();
    });
  }
  if (btnExit) btnExit.addEventListener("click", closeTerminal);

  dialog.addEventListener("close", () => {
    if (openerEl && typeof openerEl.focus === "function") {
      openerEl.focus();
    }
  });

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = "";
    executeCommand(val);
  });

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      if (history.length > 0 && historyIndex > 0) {
        e.preventDefault();
        historyIndex -= 1;
        inputEl.value = history[historyIndex];
      }
    } else if (e.key === "ArrowDown") {
      if (history.length > 0 && historyIndex < history.length) {
        e.preventDefault();
        historyIndex += 1;
        inputEl.value = historyIndex === history.length ? "" : history[historyIndex];
      }
    } else if (e.key === "Tab" && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
      const current = inputEl.value;
      if (!current.trim()) return;

      const tokens = current.split(/\s+/);
      if (tokens.length === 1) {
        const prefix = tokens[0].toLowerCase();
        const cmdMatch = COMMANDS.find((c) => c.startsWith(prefix));
        if (cmdMatch && cmdMatch !== tokens[0]) {
          e.preventDefault();
          inputEl.value = cmdMatch;
        }
      } else {
        const lastToken = tokens[tokens.length - 1];
        const pathMatch = findPathCompletion(lastToken);
        if (pathMatch && pathMatch !== lastToken) {
          e.preventDefault();
          tokens[tokens.length - 1] = pathMatch;
          inputEl.value = tokens.join(" ");
        }
      }
    }
  });
})();