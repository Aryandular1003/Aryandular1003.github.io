/**
 * A tiny purpose-built highlighter for the three languages this site shows
 * (Rust, TOML, Markdown). It keeps the bundle small and avoids loading a full
 * grammar engine for a few hundred lines of code.
 */
export type TokenType =
  | 'keyword'
  | 'fn'
  | 'type'
  | 'string'
  | 'number'
  | 'comment'
  | 'macro'
  | 'attr'
  | 'punct'
  | 'heading'
  | 'plain'

export interface Token {
  text: string
  type: TokenType
}

export type Lang = 'rust' | 'toml' | 'markdown'

const RUST_KEYWORDS = new Set([
  'as', 'async', 'await', 'break', 'const', 'continue', 'crate', 'dyn', 'else', 'enum', 'false', 'fn',
  'for', 'if', 'impl', 'in', 'let', 'loop', 'match', 'mod', 'move', 'mut', 'pub', 'ref', 'return',
  'self', 'Self', 'static', 'struct', 'super', 'trait', 'true', 'type', 'unsafe', 'use', 'where', 'while',
])

const isIdentStart = (c: string) => /[A-Za-z_]/.test(c)
const isIdent = (c: string) => /[A-Za-z0-9_]/.test(c)
const isDigit = (c: string) => /[0-9]/.test(c)

function push(tokens: Token[], text: string, type: TokenType) {
  if (!text) return
  const last = tokens[tokens.length - 1]
  if (last && last.type === type) last.text += text
  else tokens.push({ text, type })
}

function readString(line: string, start: number): number {
  let i = start + 1
  while (i < line.length) {
    if (line[i] === '\\') i += 2
    else if (line[i] === '"') return i + 1
    else i++
  }
  return line.length
}

function rustLine(line: string): Token[] {
  const tokens: Token[] = []
  let i = 0
  while (i < line.length) {
    const c = line[i]

    if (line.startsWith('//', i)) {
      push(tokens, line.slice(i), 'comment')
      break
    }
    if (c === '"') {
      const end = readString(line, i)
      push(tokens, line.slice(i, end), 'string')
      i = end
      continue
    }
    if (c === '#' && line[i + 1] === '[') {
      const end = line.indexOf(']', i)
      const stop = end === -1 ? line.length : end + 1
      push(tokens, line.slice(i, stop), 'attr')
      i = stop
      continue
    }
    if (c === "'" && isIdentStart(line[i + 1] ?? '')) {
      let j = i + 1
      while (j < line.length && isIdent(line[j])) j++
      if (line[j] !== "'") {
        push(tokens, line.slice(i, j), 'type')
        i = j
        continue
      }
    }
    if (isDigit(c)) {
      let j = i
      while (j < line.length && /[0-9_.]/.test(line[j])) j++
      push(tokens, line.slice(i, j), 'number')
      i = j
      continue
    }
    if (isIdentStart(c)) {
      let j = i
      while (j < line.length && isIdent(line[j])) j++
      const word = line.slice(i, j)
      if (line[j] === '!') {
        push(tokens, word + '!', 'macro')
        i = j + 1
      } else if (RUST_KEYWORDS.has(word)) {
        push(tokens, word, 'keyword')
        i = j
      } else if (line[j] === '(' || (line[j] === '<' && /^[a-z_]/.test(word) && false)) {
        push(tokens, word, 'fn')
        i = j
      } else if (/^[A-Z]/.test(word) || word === 'u32' || word === 'str' || word === 'bool' || word === 'i32' || word === 'usize') {
        push(tokens, word, 'type')
        i = j
      } else {
        push(tokens, word, 'plain')
        i = j
      }
      continue
    }
    if (c === ' ' || c === '\t') {
      push(tokens, c, 'plain')
      i++
      continue
    }
    push(tokens, c, 'punct')
    i++
  }
  return tokens
}

function tomlLine(line: string): Token[] {
  const tokens: Token[] = []
  const trimmed = line.trimStart()
  if (trimmed.startsWith('#')) return [{ text: line, type: 'comment' }]
  if (trimmed.startsWith('[')) return [{ text: line, type: 'heading' }]
  let i = 0
  const eq = line.indexOf('=')
  if (eq > -1) {
    push(tokens, line.slice(0, eq), 'fn')
    push(tokens, '=', 'punct')
    i = eq + 1
  }
  while (i < line.length) {
    const c = line[i]
    if (c === '"') {
      const end = readString(line, i)
      push(tokens, line.slice(i, end), 'string')
      i = end
    } else if (c === '#') {
      push(tokens, line.slice(i), 'comment')
      break
    } else if (isDigit(c)) {
      push(tokens, c, 'number')
      i++
    } else {
      push(tokens, c, c === ' ' ? 'plain' : 'punct')
      i++
    }
  }
  return tokens
}

function markdownLine(line: string): Token[] {
  if (/^#{1,6}\s/.test(line)) return [{ text: line, type: 'heading' }]
  const tokens: Token[] = []
  const bullet = line.match(/^(\s*[-*]\s)/)
  let rest = line
  if (bullet) {
    push(tokens, bullet[1], 'punct')
    rest = line.slice(bullet[1].length)
  }
  const parts = rest.split(/(`[^`]+`)/)
  for (const part of parts) {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 1) push(tokens, part, 'string')
    else push(tokens, part, 'plain')
  }
  return tokens
}

export function highlightLine(line: string, lang: Lang): Token[] {
  if (line === '') return []
  if (lang === 'rust') return rustLine(line)
  if (lang === 'toml') return tomlLine(line)
  return markdownLine(line)
}

/** Returns the tokens that fit within the first `count` characters. */
export function sliceTokens(tokens: Token[], count: number): Token[] {
  const out: Token[] = []
  let left = count
  for (const t of tokens) {
    if (left <= 0) break
    out.push(left >= t.text.length ? t : { ...t, text: t.text.slice(0, left) })
    left -= t.text.length
  }
  return out
}
