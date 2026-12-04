#!/usr/bin/env node
// PreToolUse hint: on the first code search of a session, remind Claude to ask the knowledge graph.
// It never blocks and never decides about permissions; on any problem it stays silent.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const HINT =
  'This repo has a knowledge graph. For a question about architecture, relationships or the impact of a change ' +
  '(who calls this, what depends on it, how two parts connect), ask it first: `graphify query "…"`, ' +
  '`graphify explain Node`, `graphify affected Node` or `graphify path A B`. Use Grep and Read for exact text ' +
  'and for the files the graph points to. The graph covers code only and is as fresh as its last build, so read ' +
  'uncommitted changes from the files.'

// A search that starts a command. A `| grep` that only filters the output of another command does not count.
const SHELL_SEARCH = /(?:^|\n|;|&&|\|\||\$\()\s*(?:(?:rtk|command)\s+)?(?:grep|rg|find|git\s+grep)\s/

try {
  const { session_id: session, tool_name: tool, tool_input: input, cwd } = JSON.parse(readFileSync(0, 'utf8'))
  const root = process.env.CLAUDE_PROJECT_DIR ?? cwd

  const isSearch = tool === 'Bash' ? SHELL_SEARCH.test(input?.command ?? '') : tool === 'Grep' || tool === 'Glob'

  if (isSearch && typeof session === 'string' && existsSync(path.join(root, 'graphify-out/graph.json'))) {
    const marker = path.join(tmpdir(), `claude-graphify-hint-${session.replaceAll(/[^\w-]/g, '')}`)
    // `wx` fails when the marker exists, so a session gets the hint once.
    writeFileSync(marker, '', { flag: 'wx' })
    process.stdout.write(
      JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', additionalContext: HINT } }),
    )
  }
} catch {
  // No payload, or the hint was already given.
}
