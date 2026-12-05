<p align="center">
  <img src="docs/brand/tortie/dock/tortie-dock-256.png" width="128" alt="Tortie" />
</p>

<h1 align="center">Tortie</h1>

<p align="center"><b>A calm agent multiplexer with familiar IDE features, for macOS, with an iPhone app.</b></p>

<p align="center">
  <a href="https://github.com/gregce/tortie/releases/latest">
    <img src="https://img.shields.io/badge/Download_for_macOS-Apple_silicon-4D9DE8?style=for-the-badge&logo=apple&logoColor=white" alt="Download for macOS" />
  </a>
  <a href="https://tortie.sh/iphone">
    <img src="https://img.shields.io/badge/Tortie_for_iPhone-Join_the_beta_on_TestFlight-2A2E36?style=for-the-badge" alt="Tortie for iPhone: join the beta on TestFlight" />
  </a>
  <a href="https://tortie.sh">
    <img src="https://img.shields.io/badge/Tortie.sh_website-2A2E36?style=for-the-badge" alt="Tortie.sh website" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/gregce/tortie/releases/latest"><img src="https://img.shields.io/github/v/release/gregce/tortie?style=flat-square&label=release&color=4D9DE8" alt="Latest release" /></a>
  <a href="https://github.com/gregce/tortie/releases"><img src="https://img.shields.io/github/downloads/gregce/tortie/total?style=flat-square&label=downloads&color=2A2E36" alt="Downloads" /></a>
  <a href="https://github.com/gregce/tortie/actions/workflows/gates.yml"><img src="https://img.shields.io/github/actions/workflow/status/gregce/tortie/gates.yml?style=flat-square&label=gates" alt="Gates" /></a>
  <a href="https://github.com/gregce/tortie/actions/workflows/durability.yml"><img src="https://img.shields.io/github/actions/workflow/status/gregce/tortie/durability.yml?style=flat-square&label=durability" alt="Durability" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/gregce/tortie?style=flat-square&label=license&color=2A2E36" alt="License" /></a>
</p>

---

If you run coding agents in VS Code or Cursor terminals, but you're tired of
cmd+\`'ing between windows and losing running agents to every restart,
Tortie is for you. I built it to scratch my own itch. I don't want an agent
super app, and I don't want to think about tmux. I just want all of my
projects in one window and be able to easily organize and not lose my agent
sessions.

<p align="center">
  <a href="https://tortie.sh">
    <img src="docs/readme/tortie-hero.png" alt="Tortie showing one project with files, several durable coding-agent sessions, restored conversations and split terminals in one window" width="960" />
  </a>
</p>

<p align="center"><a href="https://tortie.sh"><strong>Explore Tortie, read the docs and compare agent tools at tortie.sh →</strong></a></p>

## Key features

<table>
<tr>
<td width="45%" valign="middle">

### One window for every project

Every project is a tab with its own sessions, Git state, file tree and editor. Use <kbd>⌘P</kbd> to find files in the active project or across every open project.

[Docs →](https://tortie.sh/docs/projects-and-sessions/#projects)

</td>
<td width="55%">
  <a href="https://tortie.sh/docs/projects-and-sessions/#projects"><img src="docs/readme/one-project-window.gif" alt="Tortie switching between project tabs, each with its own files and coding-agent sessions" width="560" /></a>
</td>
</tr>
<tr>
<td width="45%" valign="middle">

### Agents keep working

Quit Tortie without stopping the work. Named sessions run outside the app window and return when you reopen it.

[Docs →](https://tortie.sh/docs/durability-and-recovery/#quit)

</td>
<td width="55%">
  <a href="https://tortie.sh/docs/durability-and-recovery/#quit"><img src="docs/readme/durable-sessions.gif" alt="Tortie closing while its coding-agent sessions continue running, then reconnecting to them" width="560" /></a>
</td>
</tr>
<tr>
<td width="45%" valign="middle">

### Resume the conversation

After a restart, Tortie replays the scrollback and prepares each agent's own resume command. You choose when to reconnect the conversation.

[Docs →](https://tortie.sh/docs/durability-and-recovery/#reboot)

</td>
<td width="55%">
  <a href="https://tortie.sh/docs/durability-and-recovery/#reboot"><img src="docs/readme/resume-conversation.gif" alt="Tortie restoring a coding-agent session and preparing its conversation resume command" width="560" /></a>
</td>
</tr>
<tr>
<td width="45%" valign="middle">

### Jump to what needs you

Working agents stay quiet. Press <kbd>⌘J</kbd> to jump to the session waiting for input, even when another project is open.

[Docs →](https://tortie.sh/docs/attention-and-catch-me-up/#needs-input)

</td>
<td width="55%">
  <a href="https://tortie.sh/docs/attention-and-catch-me-up/#needs-input"><img src="docs/readme/needs-input.gif" alt="Tortie notifying the user that an agent needs input and jumping to that session" width="560" /></a>
</td>
</tr>
<tr>
<td width="45%" valign="middle">

### Catch Me Up

Press <kbd>⇧⌘U</kbd> to see every session in a project at a glance. Open one to read your asks and the agent's closing answers from its own log, then jump back to any exchange.

The conversation stays word for word. An optional model can write only the one-line project summary.

[Docs →](https://tortie.sh/docs/attention-and-catch-me-up/#catch-me-up)

</td>
<td width="55%">
  <a href="https://tortie.sh/docs/attention-and-catch-me-up/#catch-me-up"><img src="docs/readme/catch-me-up.gif" alt="Tortie opening Catch Me Up, reviewing a project summary and reading one coding-agent conversation exchange by exchange" width="560" /></a>
</td>
</tr>
</table>

## Supported agents

Tortie includes **13 built-in CLI agent profiles** you can run in durable sessions.

<p>
  <a href="https://code.claude.com/docs/en/setup"><kbd><img src="src/renderer/assets/agents/claude.svg" alt="Claude Code logo" width="16" valign="middle" /> Claude Code</kbd></a> &nbsp;
  <a href="https://learn.chatgpt.com/docs/codex/cli"><kbd><img src="src/renderer/assets/agents/codex.svg" alt="Codex logo" width="16" valign="middle" /> Codex</kbd></a> &nbsp;
  <a href="https://cursor.com/docs/cli/installation"><kbd><img src="src/renderer/assets/agents/cursor.svg" alt="Cursor CLI logo" width="16" valign="middle" /> Cursor CLI</kbd></a> &nbsp;
  <a href="https://opencode.ai/docs/"><kbd><img src="src/renderer/assets/agents/opencode.svg" alt="opencode logo" width="16" valign="middle" /> opencode</kbd></a> &nbsp;
  <a href="https://geminicli.com/docs/get-started/installation"><kbd><img src="src/renderer/assets/agents/gemini.svg" alt="Gemini CLI logo" width="16" valign="middle" /> Gemini CLI</kbd></a> &nbsp;
  <a href="https://github.com/QwenLM/qwen-code"><kbd><img src="src/renderer/assets/agents/qwen.svg" alt="Qwen Code logo" width="16" valign="middle" /> Qwen Code</kbd></a> &nbsp;
  <a href="https://tortie.sh/docs/supported-agents/#launchable-agents"><kbd><img src="src/renderer/assets/agents/muse.svg" alt="Muse Code logo" width="16" valign="middle" /> Muse Code</kbd></a> &nbsp;
  <a href="https://pi.dev"><kbd><img src="src/renderer/assets/agents/pi.svg" alt="Pi logo" width="16" valign="middle" /> Pi</kbd></a> &nbsp;
  <a href="https://omp.sh"><kbd><img src="src/renderer/assets/agents/omp.svg" alt="Oh My Pi logo" width="16" valign="middle" /> Oh My Pi</kbd></a> &nbsp;
  <a href="https://github.com/Hmbown/CodeWhale"><kbd><img src="src/renderer/assets/agents/deepseek.svg" alt="CodeWhale logo" width="16" valign="middle" /> CodeWhale</kbd></a> &nbsp;
  <a href="https://antigravity.google/docs/cli/install"><kbd><img src="src/renderer/assets/agents/antigravity.svg" alt="Antigravity CLI logo" width="16" valign="middle" /> Antigravity</kbd></a> &nbsp;
  <a href="https://docs.factory.ai/cli/getting-started/quickstart"><kbd><img src="src/renderer/assets/agents/droid.svg" alt="Factory Droid CLI logo" width="16" valign="middle" /> Droid</kbd></a> &nbsp;
  <a href="https://x.ai"><kbd><img src="src/renderer/assets/agents/grok.svg" alt="Grok logo" width="16" valign="middle" /> Grok</kbd></a>
</p>

[See launch, resume and conversation support for every agent →](https://tortie.sh/docs/supported-agents/#launchable-agents)

Need another CLI? [Add it with one JSON file](https://github.com/gregce/tortie/blob/main/resources/config/README.md)—no rebuild required. Tortie asks before a new definition starts a process. The bundled SpecStory integration can capture supported conversations as Markdown.

## Tortie for iPhone (beta)

Your sessions keep running on your Mac. The iPhone app lets you check on them and answer them when you are away from it.

- **See what needs you.** Every session on your Mac, with the ones waiting on you first, grouped by project.
- **Open a session's terminal.** Scroll back through what it printed and type into it, with keys for Esc, Tab, the arrows, Control and Return. In an agent that fills the screen, pull past the top to page back through it. Touch and hold a word to select text with the iPhone's own handles, then copy it, or paste what you copied with the iPhone's own Paste. Turn the phone sideways to see the terminal alone.
- **Answer with a tap.** A numbered question from Claude Code or Codex gets one button per answer, and you can send an idle session a message as if you had typed it at your Mac.
- **Start a session.** Tap + on the Sessions tab, then pick a project open in Tortie, even one on another machine, and a built-in agent installed there, and name it if you like. Rename a session from its terminal's ⋯ or by holding it in a list. Starting and renaming need no Face ID, and your Mac asks you to allow each once, in Settings, then Phone.
- **Catch up, then end it.** Read what a session said and where it stands, and end one or several sessions behind Face ID, Touch ID or your passcode. Remove one you ended and your Mac keeps it in Past Sessions, to restore.
- **Pair up to four Macs.** A tab at the right of the bottom bar, named after the Mac on screen, switches between them.
- **No account and no server of ours.** You pair each Mac once by scanning the code Tortie shows on it. The app then talks only to the Macs you paired, through Tailscale on each, encrypted from your phone to the Mac. It collects nothing ([privacy](https://tortie.sh/privacy)).

You need an Apple silicon Mac running Tortie 0.111.1 or later, awake with Tortie open, with [Tailscale](https://tailscale.com) signed in, and an iPhone on iOS 18.1 or later. Starting a session needs Tortie 0.112.0 or later, removing one or pasting needs 0.113.0, and renaming one needs 0.114.0. [Join the beta on TestFlight →](https://tortie.sh/iphone)

## Other features

### Familiar IDE features

- **A full Git sidebar.** Stage, commit, browse branches and history, and inspect a rich commit graph built from VS Code's parsers. See GitHub Actions runs when the GitHub CLI is installed.
- **Click a file, see the diff.** Monaco opens modified files as a diff against HEAD by default, and plain editing is a toggle away.
- **A decorated file tree.** See Git status colors and familiar file icons, then drag files in from Finder or out to another app.
- **Search everything at once.** ripgrep across every open project, fast on large trees.
- **Rich previews.** Markdown and HTML render in place. Untrusted pages open in a sandboxed frame with no scripts and no network.
- **Read an agent's prose edits as a redline.** Open a Markdown or text file in the Redline tab and every change since the last commit is marked up in place, the way you would mark up a document. For a file git does not know, it marks everything since you opened it. It redraws itself when an agent writes to the file. Point at one change, press a key, and that phrase alone goes back while every other edit stands — or accept them all. You can type in the redline too.
- **Context for every agent.** See each agent's skills, MCP servers, hooks, plugins and instruction files, and install skills through Skills.sh.

### Remote machines

- **Open a folder on another computer as a project tab.** Pick the machine from your tailnet or type its address in Settings, and Tortie signs in, finds tmux and sets the machine up with one Add. The file tree, search, `⌘P`, Git sidebar and GitHub Actions runs all read from that machine.
- **Run agents there.** Start a session on the machine, see what is already running, scroll back through it as you would on your Mac, and get it back after a restart with its resume command waiting.
- **Edit as you would locally.** Save, rename, make files and folders, stage and commit in any project you open there, with nothing to switch on. Tortie never writes in a home folder itself or inside `.git` or `.ssh`.
- **Nothing gets installed over there.** Tortie uses that machine's own tmux over ssh, and can make and install a key for you.

Works with Macs and with Ubuntu 22.04 and 24.04 and Debian 12 and 13, on the tmux they ship (3.2a or newer). The machine needs ssh, and on a Mac, Remote Login turned on.

### Shared projects

- **Share a project's Claude Code sessions with another Mac.** Right-click the tab of a project on your Mac, choose Share Project…, press Make link and send the link. The first Mac to open it and press Join gets a tab listing those sessions, and can read each one's screen and scroll back through it. The link then stops working. Unused, it stops after 24 hours or when you cancel it.
- **Read, or read and write.** The other Mac starts at Read. Set it to Read and write in Settings, then Shared Projects, and it can type, paste and answer questions in those sessions too. Your session shows which Mac wrote to it and when.
- **Run one project's orchestrator from two Macs.** Choose Orchestrator in the share sheet's Mode row. The Mac that joins clones the project from its git remote and starts its own Claude Code orchestrator with one press, with or without Skip all permissions. Each Mac lists the other's sessions and who holds each phase, an agent takes a phase with `.tortie-shared/bin/shared take <phase>`, and a phase one Mac holds is refused on the other. Send keys gives that Mac the builder keys you choose, sealed to it, and a key you sent cannot be taken back.
- **Only Claude Code sessions.** Shells and other agents' sessions are never shared, and neither Mac can start, end, rename or remove a session on the other. In a sessions share the other Mac sees no file tree, search or Git in its tab. When a Mac joins, your Mac tells you, with a Remove button that cuts it off at once.

Both Macs need Tortie 0.119.0 or later, and 0.120.0 to share as an orchestrator. Your Mac must be awake with Tortie open and signed in to Tailscale; if the connection is off, Share Project… turns it on where you are. It is the connection your iPhone uses, but no paired iPhone is needed. The other Mac needs no Tailscale, and for an orchestrator, read access to the project's git remote over https. A release of Tortie opens the link when it is clicked, and any build can paste it into Join a Shared Project… in the File menu.

## What Tortie does not do

- It does not touch your own tmux server or `~/.tmux.conf`, on this Mac or on a machine you add.
- It does not render a key file or anything that looks like a secret as a friendly preview.
- It does not run third-party plugin code inside its own processes. Adding an agent is configuration, not code.

## Install

macOS on Apple silicon. Nothing has to be installed first. Tortie carries its
own copy of tmux, so a fresh Mac needs no Homebrew and no command line setup.

1. [Download the latest release](https://github.com/gregce/tortie/releases/latest) and open the DMG.
2. Drag **Tortie** to Applications and open it.
3. Point it at a project folder. A git repository gets the full sidebar; any folder works.

### On your iPhone (beta)

1. [Join the beta on TestFlight](https://tortie.sh/iphone) and install Tortie for iPhone.
2. In Tortie on your Mac, open **Settings**, then **Phone**, and follow the three steps: get Tailscale, publish this Mac, and pair your phone. The first code can take a few minutes while your Mac's name reaches the internet.
3. Scan the code with the app, check that the six groups match on both screens, and press **Allow** on your Mac.
4. To pair another Mac, tap **Pair another Mac** in the app's Settings, then follow steps 2 and 3 for that Mac.

## Built with

Tortie is deliberately assembled from open source rather than written from
scratch. The code it owns is the durability layer and the glue.

- [tmux](https://github.com/tmux/tmux) holds the sessions. It is the reason your agents survive. Tortie ships its own copy, so the version is chosen by the release and not by whatever the machine happens to have.
- [Electron](https://www.electronjs.org/) is the window.
- [xterm.js](https://github.com/xtermjs/xterm.js) draws the terminals.
- [Monaco](https://github.com/microsoft/monaco-editor) is the editor, the same one inside VS Code.
- [Pierre](https://pierre.co/)'s [@pierre/trees](https://www.npmjs.com/package/@pierre/trees) and [@pierre/diffs](https://www.npmjs.com/package/@pierre/diffs) render the file tree and the diffs.
- [markdown-it](https://github.com/markdown-it/markdown-it) renders the Markdown previews, and [Shiki](https://github.com/shikijs/shiki) highlights the code inside them.
- [jsdiff](https://github.com/kpdecker/jsdiff) finds the changed words, which is what the redline draws.
- [ripgrep](https://github.com/BurntSushi/ripgrep) runs the search.
- [VS Code](https://github.com/microsoft/vscode) is the source of the vendored git parsers, fuzzy scorer, commit graph layout and [codicons](https://github.com/microsoft/vscode-codicons), all with attribution.
- [material-icon-theme](https://github.com/material-extensions/vscode-material-icon-theme) supplies the file icons.
- [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) stores the session manifest.
- [node-pty](https://github.com/microsoft/node-pty) connects the shells.
- [skills.sh](https://skills.sh) installs and manages the skills behind the Context view.
- [SpecStory](https://specstory.com/) captures agent conversations.

The full list with licenses is in [`NOTICE`](NOTICE).

## More

- Philosophy: [`docs/ZEN-OF-TORTIE.md`](docs/ZEN-OF-TORTIE.md)
- Why Tortie is dependable: [`WHY-TORTIE-IS-DEPENDABLE.md`](WHY-TORTIE-IS-DEPENDABLE.md)
- Release notes: [`CHANGELOG.md`](CHANGELOG.md)
- Building from source and contributing: [`DEVELOPMENT.md`](DEVELOPMENT.md)
- License: Apache 2.0, see [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE)

Tortie is not affiliated with, endorsed by, or sponsored by any of the companies whose products it launches. All product names and logos are the property of their respective owners, and are used here only to identify the supported product.

<p align="center"><a href="https://tortie.sh/docs/">Read the Tortie product documentation →</a></p>

<p align="center">Made by <a href="https://github.com/gregce">gregce</a>.<br /><i>Your sessions are never interrupted.</i></p>
