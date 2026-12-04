/**
 * Phase 379, the contract builder's rows (build/p379/SPEC.md §9.1, `contract`):
 * N1 to N6 (D34's visible text, D23 and D24's received keys), T1 to T3 (D15's
 * team listing, D38's root key) and G1 (D36's gates). Every title begins with
 * its row id, and each row is red under its own ablation (the builder's report
 * names the removed clause and the red line).
 *
 * Every code point below is written as a braced escape (`\u{200B}`), so this
 * file holds no invisible character of its own. The names and paths are
 * invented (`/Users/someone/p1`), as the spec's public-repository rule asks.
 */

import { describe, expect, it, vi } from 'vitest';
import { envPassthroughRefusal } from '../agent-overlay';
import {
  CLAUDE_SIGN_IN_NAMES,
  KEY_VALUE_CHARACTER,
  KEY_VALUE_EMPTY,
  KEY_VALUE_LONG,
  KEY_VALUE_PATH,
  keyValueRefusal,
  RECEIVED_KEY_NAME_ENDING,
  RECEIVED_KEY_NAME_SHAPE,
  receivedKeyNameDenied,
  receivedKeyNameRefusal,
  receivedKeyNameSignIn
} from '../received-keys';
import {
  DOOR_GATE_ENV,
  DOOR_REMOVE_GATE_ENV,
  DOOR_RENAME_GATE_ENV,
  sessionActionGates,
  type SessionActionGates,
  type SessionGateEnv
} from '../session-gates';
import {
  SHARED_FOLDER_NAME,
  SHARED_KEY_VALUE_MAX,
  SHARED_KEYS_MAX,
  SHARED_KEYS_TOTAL_MAX,
  SHARED_SESSION_ELSEWHERE
} from '../shared-projects';
import { sessionInProject, teamFolderOf } from '../team';
import { SESSION_STATUSES, type Session, type SessionMachine, type SessionStatus } from '../types';
import {
  VISIBLE_TEXT_BLANK,
  VISIBLE_TEXT_CHARACTER,
  VISIBLE_TEXT_LONG,
  visibleTextRefusal
} from '../visible-text';
import {
  LOCAL_MACHINE_ID,
  localTarget,
  rootKeyOf,
  sameTarget,
  targetOfRootKey,
  targetOfSession,
  workspaceTarget,
  type WorkspaceTarget
} from '../workspace-target';

const hex = (code: number): string => `U+${code.toString(16).toUpperCase().padStart(4, '0')}`;
const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

// ---------------------------------------------------------------------------
// N1 to N3: visibleTextRefusal (D34)
// ---------------------------------------------------------------------------

/** D34's list as written: the C0, DEL and C1 controls and every code point it names. */
const D34_LIST: readonly number[] = [
  ...range(0x00, 0x1f),
  0x7f,
  ...range(0x80, 0x9f),
  0x061c,
  0x200e,
  0x200f,
  ...range(0x202a, 0x202e),
  ...range(0x2066, 0x2069),
  0x2028,
  0x2029,
  0x034f,
  0x115f,
  0x1160,
  0x17b4,
  0x17b5,
  ...range(0x180b, 0x180f),
  0x3164,
  ...range(0xfe00, 0xfe0f),
  0xffa0,
  ...range(0xe0100, 0xe01ef)
];

/**
 * The Cf code points, written out by hand from the Unicode character database
 * (a list the engine did not make), so "every Cf" is read against something the
 * rule's own property escape did not produce. The last case below adds every
 * code point the ENGINE calls Cf.
 */
const CF_BY_HAND: readonly number[] = [
  0x00ad,
  ...range(0x0600, 0x0605),
  0x061c,
  0x06dd,
  0x070f,
  0x0890,
  0x0891,
  0x08e2,
  0x180e,
  ...range(0x200b, 0x200f),
  ...range(0x202a, 0x202e),
  ...range(0x2060, 0x2064),
  ...range(0x2066, 0x206f),
  0xfeff,
  ...range(0xfff9, 0xfffb),
  0x110bd,
  0x110cd,
  ...range(0x13430, 0x1343f),
  ...range(0x1bca0, 0x1bca3),
  ...range(0x1d173, 0x1d17a),
  0xe0001,
  ...range(0xe0020, 0xe007f)
];

/** Names that must pass: plain, spaced, accented both ways, another script, one emoji code point. */
const CONTROL_NAMES: readonly string[] = [
  'orchestrator',
  'build 2',
  'caf\u{00E9}',
  'cafe\u{0301}',
  '\u{4F1A}\u{8BDD}',
  'deploy \u{1F680}',
  'a\u{00A0}b'
];

describe('N1 visibleTextRefusal refuses every code point of D34 and passes a control name', () => {
  it.each(D34_LIST.map((code) => [hex(code), code] as const))('N1 refuses %s alone, inside a name and at its end', (_label, code) => {
    const c = String.fromCodePoint(code);
    for (const text of [c, `orch${c}estrator`, `orchestrator${c}`]) {
      expect(visibleTextRefusal(text)).toBe(VISIBLE_TEXT_CHARACTER);
    }
  });

  it.each(CF_BY_HAND.map((code) => [hex(code), code] as const))('N1 refuses the format character %s inside a name', (_label, code) => {
    expect(visibleTextRefusal(`orch${String.fromCodePoint(code)}estrator`)).toBe(VISIBLE_TEXT_CHARACTER);
  });

  it.each([0xd800, 0xdbff, 0xdc00, 0xdfff].map((code) => [hex(code), code] as const))(
    'N1 refuses the lone surrogate %s inside a name',
    (_label, code) => {
      expect(visibleTextRefusal(`orch${String.fromCharCode(code)}estrator`)).toBe(VISIBLE_TEXT_CHARACTER);
    }
  );

  it('N1 refuses every one of the 2,048 lone surrogates, and passes a whole pair as the character it is', () => {
    for (const code of range(0xd800, 0xdfff)) {
      expect(visibleTextRefusal(`a${String.fromCharCode(code)}b`), hex(code)).toBe(VISIBLE_TEXT_CHARACTER);
    }
    // A high and a low half together are one astral code point, U+1F600.
    expect(visibleTextRefusal('a\u{D83D}\u{DE00}b')).toBeNull();
  });

  it('N1 refuses every code point this engine calls Cf, in every plane', () => {
    const cf = /\p{Cf}/u;
    let seen = 0;
    for (let code = 0; code <= 0x10ffff; code += 1) {
      if (code >= 0xd800 && code <= 0xdfff) continue;
      const c = String.fromCodePoint(code);
      if (!cf.test(c)) continue;
      seen += 1;
      expect(visibleTextRefusal(`x${c}y`), hex(code)).toBe(VISIBLE_TEXT_CHARACTER);
    }
    // 170 under Unicode 17.0 (node 22.23.1); more than 160 since version 6.
    expect(seen).toBeGreaterThan(160);
  });

  it('N1 refuses every code point this engine calls Default_Ignorable_Code_Point, the reserved ones among them', () => {
    const dicp = /\p{Default_Ignorable_Code_Point}/u;
    let seen = 0;
    for (let code = 0; code <= 0x10ffff; code += 1) {
      if (code >= 0xd800 && code <= 0xdfff) continue;
      const c = String.fromCodePoint(code);
      if (!dicp.test(c)) continue;
      seen += 1;
      expect(visibleTextRefusal(`x${c}y`), hex(code)).toBe(VISIBLE_TEXT_CHARACTER);
    }
    // 4,174 under Unicode 17.0 (node 22.23.1), most of them reserved in plane 14.
    expect(seen).toBeGreaterThan(4_000);
    // A reserved one by name: U+2065 sits between the invisible operators and the isolates.
    expect(visibleTextRefusal('x\u{2065}y')).toBe(VISIBLE_TEXT_CHARACTER);
  });

  it.each(CONTROL_NAMES.map((name) => [JSON.stringify(name), name] as const))('N1 passes the control name %s', (_label, name) => {
    expect(visibleTextRefusal(name)).toBeNull();
    expect(visibleTextRefusal(name, { lines: true })).toBeNull();
  });

  it('N1 refuses every hostile shape the review planted to make one name read as another or as nothing, and passes a homoglyph, as stated', () => {
    const honest = 'orchestrator';
    const refused: readonly [string, string][] = [
      ['U+202E override', '\u{202E}rotartsehcro'],
      ['U+2067 isolate', '\u{2067}rotartsehcro\u{2069}'],
      ['C0 ESC', 'orch\u{001B}[2Jestrator'],
      ['C0 NUL', 'orch\u{0000}estrator'],
      ['C1 U+0085', 'orch\u{0085}estrator'],
      ['U+2028', 'orch\u{2028}estrator'],
      ['U+2029', 'orch\u{2029}estrator'],
      ['lone high', 'orch\u{D800}estrator'],
      ['lone low', 'orch\u{DC00}estrator'],
      ['U+200B zero width space', 'orches\u{200B}trator'],
      ['U+200C zero width non-joiner', 'orches\u{200C}trator'],
      ['U+200D zero width joiner', 'orches\u{200D}trator'],
      ['U+2060 word joiner', 'orches\u{2060}trator'],
      ['U+FEFF byte order mark', '\u{FEFF}orchestrator'],
      ['U+00AD soft hyphen', 'orches\u{00AD}trator'],
      ['U+034F combining grapheme joiner', 'orches\u{034F}trator'],
      ['U+180E Mongolian vowel separator', 'orches\u{180E}trator'],
      ['U+2061 to U+2064 invisible operators', 'orch\u{2061}\u{2062}\u{2063}\u{2064}estrator'],
      ['U+E0041 tag', `${honest}\u{E0041}\u{E007F}`],
      ['U+FE0F variation selector', `${honest}\u{FE0F}`],
      ['U+200E left-to-right mark', `${honest}\u{200E}`],
      ['U+200F right-to-left mark', 'build\u{200F} 2'],
      ['U+061C Arabic letter mark', `${honest}\u{061C}`],
      ['U+3164 Hangul filler alone', '\u{3164}'],
      ['U+115F and U+1160 Hangul fillers alone', '\u{115F}\u{1160}'],
      ['U+2800 Braille blank alone', '\u{2800}']
    ];
    for (const [label, name] of refused) {
      expect(visibleTextRefusal(name), label).not.toBeNull();
    }
    // Stated, not fixed: a homoglyph draws a real letter and passes.
    expect(visibleTextRefusal('\u{043E}rchestrator')).toBeNull();
    expect(visibleTextRefusal('\u{03BF}rchestrat\u{03BF}r')).toBeNull();
    expect(visibleTextRefusal(honest)).toBeNull();
  });

  it('N1 never quotes the text it refuses', () => {
    const canary = 'P379CANARYname\u{202E}';
    const sentence = visibleTextRefusal(canary) ?? '';
    expect(sentence).toBe(VISIBLE_TEXT_CHARACTER);
    expect(sentence.includes('P379CANARY')).toBe(false);
  });
});

describe('N2 lines are allowed only when a field asks for them', () => {
  it.each([
    ['tab', 'a\tb'],
    ['LF', 'line one\nline two'],
    ['CR', 'a\rb'],
    ['CR LF', 'a\r\nb']
  ] as const)('N2 refuses %s by default and passes it with lines', (_label, text) => {
    expect(visibleTextRefusal(text)).toBe(VISIBLE_TEXT_CHARACTER);
    expect(visibleTextRefusal(text, { lines: false })).toBe(VISIBLE_TEXT_CHARACTER);
    expect(visibleTextRefusal(text, { lines: true })).toBeNull();
  });

  it.each([
    ['VT', 0x0b],
    ['FF', 0x0c],
    ['ESC', 0x1b],
    ['NUL', 0x00],
    ['NEL', 0x85],
    ['DEL', 0x7f],
    ['U+2028', 0x2028],
    ['U+2029', 0x2029]
  ] as const)('N2 refuses %s even with lines', (_label, code) => {
    expect(visibleTextRefusal(`line one\n${String.fromCodePoint(code)}line two`, { lines: true })).toBe(VISIBLE_TEXT_CHARACTER);
  });

  it('N2 holds a cap in UTF-16 units when one is given, and none when it is not', () => {
    expect(visibleTextRefusal('abcd', { max: 3 })).toBe(VISIBLE_TEXT_LONG);
    expect(visibleTextRefusal('abcd', { max: 4 })).toBeNull();
    const note = `${'n'.repeat(4_095)}\n`;
    expect(visibleTextRefusal(note, { lines: true, max: 4_096 })).toBeNull();
    expect(visibleTextRefusal(`${note}x`, { lines: true, max: 4_096 })).toBe(VISIBLE_TEXT_LONG);
    // An astral character is two units.
    expect(visibleTextRefusal('\u{1F680}', { max: 1 })).toBe(VISIBLE_TEXT_LONG);
    expect(visibleTextRefusal('x'.repeat(100_000))).toBeNull();
  });
});

describe('N3 a string of only invisible characters is refused', () => {
  it.each([
    ['empty', ''],
    ['a space', ' '],
    ['three spaces', '   '],
    ['a no-break space', '\u{00A0}'],
    ['an ideographic space', '\u{3000}'],
    ['the Braille blank', '\u{2800}'],
    ['two Braille blanks among spaces', ' \u{2800}\u{2800} '],
    ['a combining mark alone', '\u{0301}'],
    ['marks and spaces', ' \u{0301}\u{0308} ']
  ] as const)('N3 refuses %s as drawing nothing', (_label, text) => {
    expect(visibleTextRefusal(text)).toBe(VISIBLE_TEXT_BLANK);
  });

  it('N3 refuses line breaks alone where lines are allowed, as drawing nothing', () => {
    expect(visibleTextRefusal('\n', { lines: true })).toBe(VISIBLE_TEXT_BLANK);
    expect(visibleTextRefusal('\t\r\n \n', { lines: true })).toBe(VISIBLE_TEXT_BLANK);
  });

  it.each([
    ['a zero width space', '\u{200B}'],
    ['a word joiner', '\u{2060}'],
    ['a byte order mark', '\u{FEFF}'],
    ['a Hangul filler', '\u{3164}'],
    ['two Hangul fillers', '\u{115F}\u{1160}'],
    ['a halfwidth Hangul filler', '\u{FFA0}'],
    ['a variation selector', '\u{FE0F}'],
    ['a tag run', '\u{E0041}\u{E0042}']
  ] as const)('N3 refuses %s alone as a character Tortie does not use', (_label, text) => {
    expect(visibleTextRefusal(text)).toBe(VISIBLE_TEXT_CHARACTER);
  });

  it('N3 refuses a non-string as drawing nothing', () => {
    expect(visibleTextRefusal(null as unknown as string)).toBe(VISIBLE_TEXT_BLANK);
    expect(visibleTextRefusal(42 as unknown as string)).toBe(VISIBLE_TEXT_BLANK);
  });
});

// ---------------------------------------------------------------------------
// N4 to N6: received key names and values (D23, D24)
// ---------------------------------------------------------------------------

describe('N4 receivedKeyNameRefusal holds a name to the allow shape, the denied words and the sign-in names', () => {
  it.each(['GITHUB_TOKEN', 'STRIPE_SECRET_KEY', 'OPENAI_API_KEY', 'MY_SERVICE_SECRET', 'A_KEY', 'X9_TOKEN', 'P379A_API_KEY', 'P379B_TOKEN'])(
    'N4 accepts %s',
    (name) => {
      expect(receivedKeyNameRefusal(name)).toBeNull();
      expect(envPassthroughRefusal(name)).toBeNull();
    }
  );

  it.each([
    ['lower case', 'github_token'],
    ['mixed case', 'Github_Token'],
    ['a leading digit', '1_KEY'],
    ['a leading underscore', '_KEY'],
    ['a dash', 'MY-API_KEY'],
    ['a space', 'MY API_KEY'],
    ['a dot', 'MY.API_KEY'],
    ['empty', ''],
    ['65 characters', `${'A'.repeat(61)}_KEY`],
    ['a NUL', 'MY\u{0000}_KEY'],
    ['a zero width space', 'MY\u{200B}_KEY']
  ] as const)('N4 refuses a name with %s by its shape', (_label, name) => {
    expect(receivedKeyNameRefusal(name)).toBe(RECEIVED_KEY_NAME_SHAPE);
  });

  it('N4 accepts a name of exactly 64 characters, refuses a non-string, and never quotes a name that fails the shape', () => {
    const sixtyFour = `${'A'.repeat(60)}_KEY`;
    expect(sixtyFour.length).toBe(64);
    expect(receivedKeyNameRefusal(sixtyFour)).toBeNull();
    expect(receivedKeyNameRefusal(undefined as unknown as string)).toBe(RECEIVED_KEY_NAME_SHAPE);
    expect(RECEIVED_KEY_NAME_SHAPE.includes('github')).toBe(false);
  });

  it.each(['GITHUB', 'TOKEN', 'SECRET', 'KEY', 'API_KEYS', 'MY_TOKENS', 'MY_SECRETS', 'MY_KEY_ID', 'MY_PASSWORD'])(
    'N4 refuses %s, which does not end as a key does',
    (name) => {
      expect(receivedKeyNameRefusal(name)).toBe(RECEIVED_KEY_NAME_ENDING);
    }
  );

  it.each([
    ['_FILE', 'X_FILE_KEY'],
    ['_PATH', 'X_PATH_TOKEN'],
    ['_DIR', 'X_DIR_SECRET'],
    ['_HOME', 'X_HOME_KEY'],
    ['_CONFIG', 'X_CONFIG_API_KEY'],
    ['_OPTS', 'X_OPTS_KEY'],
    ['_OPTIONS', 'X_OPTIONS_TOKEN'],
    ['_URL', 'X_URL_KEY'],
    ['_COMMAND', 'X_COMMAND_KEY'],
    ['_HELPER', 'X_HELPER_TOKEN']
  ] as const)('N4 refuses a name holding %s', (word, name) => {
    expect(receivedKeyNameRefusal(name)).toBe(receivedKeyNameDenied(word));
  });

  it.each(['ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'CLAUDE_CODE_OAUTH_TOKEN'])(
    'N4 refuses Claude Code’s own sign-in variable %s',
    (name) => {
      expect(CLAUDE_SIGN_IN_NAMES).toContain(name);
      expect(receivedKeyNameRefusal(name)).toBe(receivedKeyNameSignIn(name));
    }
  );

  it('N4 names exactly the three sign-in variables, frozen', () => {
    expect([...CLAUDE_SIGN_IN_NAMES].sort()).toEqual(['ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'CLAUDE_CODE_OAUTH_TOKEN']);
    expect(Object.isFrozen(CLAUDE_SIGN_IN_NAMES)).toBe(true);
  });

  it.each(['GMUX_API_KEY', 'TORTIE_TOKEN', 'DYLD_KEY', 'LD_SECRET'])(
    'N4 refuses %s, which has a key’s shape and is refused by envPassthroughRefusal',
    (name) => {
      const own = envPassthroughRefusal(name);
      expect(own).not.toBeNull();
      expect(receivedKeyNameRefusal(name)).toBe(own);
    }
  );
});

describe('N5 keyValueRefusal holds a value to printable ASCII, no quote, no path, at most 4,096 bytes', () => {
  it.each([
    ['empty', '', KEY_VALUE_EMPTY],
    ['a NUL', 'abc\u{0000}def', KEY_VALUE_CHARACTER],
    ['a space', 'abc def', KEY_VALUE_CHARACTER],
    ['a tab', 'abc\tdef', KEY_VALUE_CHARACTER],
    ['a line feed', 'abc\ndef', KEY_VALUE_CHARACTER],
    ['DEL', 'abc\u{007F}def', KEY_VALUE_CHARACTER],
    ['a double quote', 'abc"def', KEY_VALUE_CHARACTER],
    ['a single quote', "abc'def", KEY_VALUE_CHARACTER],
    ['a backtick', 'abc`def', KEY_VALUE_CHARACTER],
    ['a backslash', 'abc\\def', KEY_VALUE_CHARACTER],
    ['a character outside ASCII', 'abc\u{00E9}def', KEY_VALUE_CHARACTER],
    ['a zero width space', 'abc\u{200B}def', KEY_VALUE_CHARACTER],
    ['a leading slash', '/Users/someone/.secret', KEY_VALUE_PATH],
    ['a leading tilde', '~/key', KEY_VALUE_PATH],
    ['a leading dot', '.env', KEY_VALUE_PATH],
    ['4,097 bytes', 'k'.repeat(4_097), KEY_VALUE_LONG]
  ] as const)('N5 refuses a value with %s', (_label, value, sentence) => {
    expect(keyValueRefusal(value)).toBe(sentence);
  });

  it('N5 accepts a control value, 4,096 bytes, and the characters a token holds inside it', () => {
    expect(SHARED_KEY_VALUE_MAX).toBe(4_096);
    expect(keyValueRefusal('ghp_ABCDEFabcdef0123456789xyzXYZ')).toBeNull();
    expect(keyValueRefusal('sk_live_51AbC=+/-_.~!#$%&()*,:;<>?@[]^{|}')).toBeNull();
    expect(keyValueRefusal('k'.repeat(4_096))).toBeNull();
    expect(keyValueRefusal(undefined as unknown as string)).toBe(KEY_VALUE_EMPTY);
  });

  it('N5 never quotes the value it refuses', () => {
    for (const value of ['P379CANARYvalue one', '/P379CANARYvalue', `P379CANARY${'v'.repeat(5_000)}`, 'P379CANARY"']) {
      const sentence = keyValueRefusal(value);
      expect(sentence).not.toBeNull();
      expect((sentence ?? '').includes('P379CANARY')).toBe(false);
    }
  });

  it('N5 the release caps are the spec’s numbers', () => {
    expect(SHARED_KEYS_MAX).toBe(16);
    expect(SHARED_KEYS_TOTAL_MAX).toBe(8_192);
    expect(SHARED_FOLDER_NAME).toBe('.tortie-shared');
  });
});

/**
 * The attack on the keys investigation's deny list (scratch only, never
 * committed): 36 names, of which 30 move what a program loads, runs or talks to
 * and passed that list. Each is refused here by the allow shape.
 */
const ATTACK_NAMES: readonly string[] = [
  'PERL5LIB',
  'RUBYLIB',
  'NODE_PATH',
  'MAKEFILES',
  'CC',
  'RUSTC_WRAPPER',
  'GOFLAGS',
  'JDK_JAVA_OPTIONS',
  '_JAVA_OPTIONS',
  'MAVEN_OPTS',
  'AWS_CONFIG_FILE',
  'KUBECONFIG',
  'GOOGLE_APPLICATION_CREDENTIALS',
  'DOCKER_HOST',
  'RSYNC_RSH',
  'SUDO_ASKPASS',
  'HGRCPATH',
  'CURL_HOME',
  'PIP_INDEX_URL',
  'UV_INDEX_URL',
  'Npm_config_registry',
  'NPM_Config_ignore_scripts',
  'CLAUDE_ENV_FILE',
  'OPENCODE_CONFIG',
  'OPENCODE_CONFIG_CONTENT',
  'GEMINI_CLI_SYSTEM_SETTINGS_PATH',
  'TMPDIR',
  'LESSCLOSE',
  'ftp_proxy',
  'Https_Proxy'
];

describe('N6 the attack’s 30 names are each refused', () => {
  it('N6 holds exactly thirty names', () => {
    expect(ATTACK_NAMES.length).toBe(30);
    expect(new Set(ATTACK_NAMES).size).toBe(30);
  });

  it.each(ATTACK_NAMES)('N6 refuses %s', (name) => {
    expect(receivedKeyNameRefusal(name)).not.toBeNull();
  });

  it('N6 refuses the attack’s four controls and its intended sign-in, and accepts its intended key', () => {
    for (const name of ['CLAUDE_CODE_SHELL_PREFIX', 'GIT_SSH_COMMAND', 'ZDOTDIR', 'SHELL', 'ANTHROPIC_API_KEY']) {
      expect(receivedKeyNameRefusal(name), name).not.toBeNull();
    }
    expect(receivedKeyNameRefusal('GITHUB_TOKEN')).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// T1, T2: sessionInProject and teamFolderOf (D15)
// ---------------------------------------------------------------------------

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const OWNER_P1 = '/Users/other/p1';
const SHARE_MACHINE = 'share:0123456789abcdef';

type Listed = { projectPath: string; machine?: { id: string; shared?: { team?: string } } };

const teamSession: Listed = {
  projectPath: OWNER_P1,
  machine: { id: SHARE_MACHINE, shared: { team: P1 } }
};

describe('T1 sessionInProject lists a team session in its local project and nowhere else', () => {
  it('T1 a team session is listed in the local tab of its team folder', () => {
    expect(teamFolderOf(teamSession)).toBe(P1);
    expect(sessionInProject(teamSession, localTarget(P1))).toBe(true);
    expect(sessionInProject(teamSession, workspaceTarget(P1, LOCAL_MACHINE_ID))).toBe(true);
    expect(sessionInProject(teamSession, workspaceTarget(P1))).toBe(true);
  });

  it('T1 not in another local project, nor a spelling of its folder that is not byte for byte', () => {
    expect(sessionInProject(teamSession, localTarget(P2))).toBe(false);
    expect(sessionInProject(teamSession, localTarget(`${P1}/`))).toBe(false);
    expect(sessionInProject(teamSession, localTarget('/users/someone/p1'))).toBe(false);
    expect(sessionInProject(teamSession, localTarget(OWNER_P1))).toBe(false);
  });

  it('T1 not in a remote tab of the same path, nor in no tab', () => {
    expect(sessionInProject(teamSession, workspaceTarget(P1, 'studio'))).toBe(false);
    expect(sessionInProject(teamSession, workspaceTarget(P1, SHARE_MACHINE))).toBe(false);
    expect(sessionInProject(teamSession, null)).toBe(false);
  });

  it('T1 the pair still lists it where its own target is, as before', () => {
    expect(sessionInProject(teamSession, workspaceTarget(OWNER_P1, SHARE_MACHINE))).toBe(true);
  });
});

describe('T2 every other session is listed by the pair, exactly as before', () => {
  const others: readonly [string, Listed][] = [
    ['a session on this Mac', { projectPath: P1 }],
    ['a session on another machine', { projectPath: P1, machine: { id: 'studio' } }],
    ['a Sessions share with no team', { projectPath: OWNER_P1, machine: { id: SHARE_MACHINE, shared: {} } }],
    ['a shared session whose team is empty', { projectPath: OWNER_P1, machine: { id: SHARE_MACHINE, shared: { team: '' } } }],
    ['a session in a second folder', { projectPath: P2 }]
  ];
  const targets: readonly (WorkspaceTarget | null)[] = [
    localTarget(P1),
    localTarget(P2),
    localTarget(OWNER_P1),
    workspaceTarget(P1, 'studio'),
    workspaceTarget(OWNER_P1, SHARE_MACHINE),
    workspaceTarget(P1, SHARE_MACHINE),
    null
  ];
  it.each(others)('T2 %s', (_label, session) => {
    expect(teamFolderOf(session)).toBeNull();
    for (const target of targets) {
      expect(sessionInProject(session, target), JSON.stringify(target)).toBe(sameTarget(targetOfSession(session), target));
    }
  });

  it('T2 teamFolderOf answers null for no machine, no share and no team', () => {
    expect(teamFolderOf({})).toBeNull();
    expect(teamFolderOf({ machine: {} })).toBeNull();
    expect(teamFolderOf({ machine: { shared: {} } })).toBeNull();
    expect(teamFolderOf({ machine: { shared: { team: '' } } })).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// T3: targetOfRootKey (D38)
// ---------------------------------------------------------------------------

/** The read before this phase, at 68e59e0b, restated here as the oracle for "every other key as today". */
function readBefore(key: string): WorkspaceTarget {
  if (!key.startsWith('machine:')) return { machineId: LOCAL_MACHINE_ID, path: key };
  const rest = key.slice('machine:'.length);
  const at = rest.indexOf(':');
  if (at <= 0) return { machineId: LOCAL_MACHINE_ID, path: key };
  return { machineId: rest.slice(0, at), path: rest.slice(at + 1) };
}

describe('T3 targetOfRootKey round trips a shared target and reads every other key as before', () => {
  it('T3 a shared target round trips, a path holding a colon among them', () => {
    for (const target of [
      workspaceTarget(P1, SHARE_MACHINE),
      workspaceTarget('/Users/someone/a:b/c', SHARE_MACHINE),
      workspaceTarget('/srv/work/api', 'share:fedcba9876543210')
    ]) {
      expect(rootKeyOf(target)).toBe(`machine:${target.machineId}:${target.path}`);
      expect(targetOfRootKey(rootKeyOf(target))).toEqual(target);
    }
    expect(targetOfRootKey(`machine:${SHARE_MACHINE}:${P1}`)).toEqual({ machineId: SHARE_MACHINE, path: P1 });
  });

  it('T3 every target Phase 99’s rows hold still round trips', () => {
    for (const target of [
      localTarget(P1),
      workspaceTarget(P1),
      workspaceTarget(P1, null),
      workspaceTarget(P1, LOCAL_MACHINE_ID),
      workspaceTarget(P1, 'studio'),
      workspaceTarget('/home/someone/api', 'a-b-1'),
      workspaceTarget('/home/someone/a:b/c', 'studio'),
      workspaceTarget(P1, 'share')
    ]) {
      expect(targetOfRootKey(rootKeyOf(target))).toEqual(target);
    }
  });

  it('T3 every key that is not exactly a shared one reads as before', () => {
    const keys = [
      P1,
      'relative/path',
      '',
      'machine:studio',
      'machine::/x',
      `machine:studio:${P1}`,
      'machine:studio:/home/someone/a:b/c',
      `machine:share:${P1}`,
      'machine:share:0123456789ABCDEF:/p',
      'machine:share:0123456789abcde:/p',
      'machine:share:0123456789abcdef0:/p',
      'machine:share:0123456789abcdeg:/p',
      'machine:share:0123456789abcdef',
      'machine:shared:0123456789abcdef:/p',
      'machine:xshare:0123456789abcdef:/p',
      'share:0123456789abcdef:/p'
    ];
    for (const key of keys) {
      expect(targetOfRootKey(key), key).toEqual(readBefore(key));
    }
  });

  it('T3 the one shape read anew is the one the read before split at the wrong colon', () => {
    const key = `machine:${SHARE_MACHINE}:${P1}`;
    expect(readBefore(key)).toEqual({ machineId: 'share', path: `0123456789abcdef:${P1}` });
    expect(targetOfRootKey(key)).not.toEqual(readBefore(key));
  });
});

// ---------------------------------------------------------------------------
// G1: sessionActionGates (D36)
// ---------------------------------------------------------------------------

const VERBS = [
  'canRename',
  'offersRestore',
  'canRestoreNow',
  'canRestorePastNow',
  'offersRestart',
  'offersBare',
  'offersResumeInPlace',
  'canEnd',
  'showsRemove',
  'canRemove'
] as const;
const FACTS = ['unknown', 'removed', 'ended', 'live', 'remote'] as const;

const ENVS: readonly [string, SessionGateEnv][] = [
  ['every bridge, the path ready', { canRestore: true, canDiscard: true, shellPathReady: true, handback: undefined }],
  ['every bridge, the agent left', { canRestore: true, canDiscard: true, shellPathReady: true, handback: { state: 'left', leftAt: 1 } }],
  ['the path pending', { canRestore: true, canDiscard: true, shellPathReady: false, handback: undefined }],
  ['no restore bridge', { canRestore: false, canDiscard: true, shellPathReady: true, handback: undefined }],
  ['the door', DOOR_GATE_ENV],
  ['the door’s Remove', DOOR_REMOVE_GATE_ENV],
  ['the door’s Rename', DOOR_RENAME_GATE_ENV]
];

const SHARED_MACHINE: SessionMachine = {
  id: SHARE_MACHINE,
  label: 'his Mac',
  color: 'blue',
  answering: true,
  canRestore: false,
  restoreReason: null,
  shared: { level: 'read-write', team: P1 }
};

const STUDIO: SessionMachine = {
  id: 'studio',
  label: 'Studio',
  color: 'green',
  answering: true,
  canRestore: true,
  restoreReason: null
};

function rowOf(id: string, status: SessionStatus, patch: Partial<Session> = {}): Session {
  return {
    id,
    name: 'orchestrator',
    tmuxName: 'orchestrator',
    projectPath: P1,
    cwd: P1,
    agent: 'claude',
    status,
    createdAt: 1_800_000_000_000,
    ...patch
  };
}

/** Everything that tempts a verb: material, a conversation, a capture, a machine that says it can restore. */
const TEMPTING: Partial<Session> = {
  hasSavedScrollback: true,
  resumeArgv: ['claude', '--resume', '00000000-0000-0000-0000-000000000000'],
  agentSessionId: '00000000-0000-0000-0000-000000000000',
  capture: { provider: 'claude', bin: '/Applications/SpecStory', exitCodeApproximate: false }
};

/**
 * The composition at 68e59e0b, re-derived by hand from the policy's text: the
 * oracle for "every other row as before". Named apart from the policy so it is
 * never a second `sessionActionGates`.
 */
function gatesBefore(session: Session, status: SessionStatus, env: SessionGateEnv): SessionActionGates {
  const unknown = status === 'unknown';
  const removed = status === 'discarded';
  const ended = status === 'exited' || status === 'restorable';
  const live = status === 'running' || status === 'idle' || status === 'needs_input';
  const machine = session.machine;
  const remote = machine !== undefined;
  const acts = !unknown && !removed;
  const material = session.hasSavedScrollback === true || (session.resumeArgv?.length ?? 0) > 0;
  const offersRestore =
    acts &&
    env.canRestore &&
    (machine !== undefined ? machine.canRestore : status === 'restorable' || (status === 'exited' && material));
  const holds = machine === undefined && session.agentSessionId !== undefined && (session.resumeArgv?.length ?? 0) > 0;
  const resume = holds && env.handback?.state === 'left' && status !== 'exited' && status !== 'restorable' && status !== 'unknown';
  const bare = machine === undefined && session.capture !== undefined && (status === 'exited' || status === 'restorable');
  return {
    unknown,
    removed,
    ended,
    live,
    remote,
    canRename: acts,
    offersRestore,
    canRestoreNow: offersRestore && env.shellPathReady,
    canRestorePastNow:
      removed && env.canRestore && env.shellPathReady && session.machineGone === undefined && (machine !== undefined ? machine.canRestore : true),
    offersRestart: ended && !remote,
    offersBare: acts && bare,
    offersResumeInPlace: acts && resume,
    canEnd: live,
    showsRemove: ended,
    canRemove: ended && env.canDiscard
  };
}

describe('G1 the gates offer a shared session no verb, and every other row as before', () => {
  const sharedRows: readonly [string, (status: SessionStatus) => Session][] = [
    ['a shared row', (status) => rowOf(`${SHARE_MACHINE}:abc`, status, { machine: SHARED_MACHINE })],
    [
      'a shared row that tempts every verb',
      (status) => rowOf(`${SHARE_MACHINE}:abc`, status, { ...TEMPTING, machine: { ...SHARED_MACHINE, canRestore: true } })
    ],
    ['a shared id with no machine', (status) => rowOf(`${SHARE_MACHINE}:abc`, status, TEMPTING)]
  ];

  for (const [label, make] of sharedRows) {
    it(`G1 ${label}: every verb false under every status and environment, its five facts true`, () => {
      for (const status of SESSION_STATUSES) {
        for (const [envLabel, env] of ENVS) {
          const row = make(status);
          const gates = sessionActionGates(row, status, env);
          for (const verb of VERBS) expect(gates[verb], `${verb}, ${status}, ${envLabel}`).toBe(false);
          // The same row under an id that is not shared tells the same facts.
          const twin = sessionActionGates({ ...row, id: 'p1-orchestrator' }, status, env);
          for (const fact of FACTS) expect(gates[fact], `${fact}, ${status}, ${envLabel}`).toBe(twin[fact]);
        }
      }
    });
  }

  it('G1 every row that is not shared answers the composition before this phase, field for field', () => {
    const rows: readonly [string, (status: SessionStatus) => Session][] = [
      ['on this Mac', (status) => rowOf('p1-a', status)],
      ['on this Mac, tempting', (status) => rowOf('p1-b', status, TEMPTING)],
      ['on a machine', (status) => rowOf('p1-c', status, { machine: STUDIO })],
      ['on a machine that cannot restore', (status) => rowOf('p1-d', status, { ...TEMPTING, machine: { ...STUDIO, canRestore: false, restoreReason: 'No.' } })],
      [
        'whose machine was removed',
        (status) => rowOf('p1-e', status, { machineGone: { label: 'Gone', lastStatus: 'running', lastSeenAt: 0, forgottenAt: 1 } })
      ],
      // A name that merely holds the word is not a shared id.
      ['whose id holds share later', (status) => rowOf('p1-share:abc', status, TEMPTING)]
    ];
    for (const [label, make] of rows) {
      for (const status of SESSION_STATUSES) {
        for (const [envLabel, env] of ENVS) {
          const row = make(status);
          expect(sessionActionGates(row, status, env), `${label}, ${status}, ${envLabel}`).toEqual(gatesBefore(row, status, env));
        }
      }
    }
  });

  it('G1 the session manager draws a shared row’s one button off, with the reason, and offers no verb', async () => {
    // The projection reads statusVisual through the store, whose import builds
    // against window.gmux; these globals make that import inert in node, as
    // src/renderer/session-manager/__tests__/p293-projection.test.ts does.
    vi.stubGlobal('window', { addEventListener() {}, removeEventListener() {}, setTimeout, clearTimeout, gmux: {} });
    vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
    vi.stubGlobal('document', {
      body: { classList: { add() {}, remove() {}, contains: () => false } },
      documentElement: { style: { setProperty() {} } },
      querySelector: () => null,
      addEventListener() {},
      removeEventListener() {}
    });
    try {
      const { buildManageProjection } = await import('../../renderer/session-manager/projection');
      const live = rowOf(`${SHARE_MACHINE}:live`, 'running', { machine: SHARED_MACHINE });
      const ended = rowOf(`${SHARE_MACHINE}:ended`, 'exited', { ...TEMPTING, machine: SHARED_MACHINE });
      const own = rowOf('p1-own', 'running');
      const out = buildManageProjection({
        sessions: [live, ended, own],
        pastSessions: [],
        projects: [],
        machineStates: [],
        handbacks: {},
        activity: {},
        restoringIds: {},
        shellPathReady: true,
        canRestore: true,
        canDiscard: true
      });
      const rows = new Map(out.managed.flatMap((g) => g.rows).map((r) => [r.id, r]));
      expect(rows.get(live.id)?.primary).toEqual({ verb: 'end', enabled: false, title: SHARED_SESSION_ELSEWHERE });
      expect(rows.get(ended.id)?.primary).toEqual({ verb: 'restore', enabled: false, title: SHARED_SESSION_ELSEWHERE, busy: false });
      for (const id of [live.id, ended.id]) {
        const gates = rows.get(id)?.gates;
        for (const verb of VERBS) expect(gates?.[verb], `${id} ${verb}`).toBe(false);
      }
      // A row of this Mac's own keeps its End.
      expect(rows.get(own.id)?.primary).toEqual({ verb: 'end', enabled: true, title: null });
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
