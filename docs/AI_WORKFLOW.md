# AI-Assisted Development Workflow

## Roles
- ChatGPT: architecture decisions, task decomposition, review criteria, code review, risk analysis.
- Grok in IDE: codebase-aware analysis, implementation assistance, refactoring suggestions.
- AI Agent: bounded execution of approved tasks, tests, and Git changes.
- Human owner: approves scope, credentials, deployment actions, and phase acceptance.

## Task protocol
Every task given to an agent must state:
1. Objective and non-goals.
2. Relevant files/modules.
3. Acceptance criteria.
4. Required tests/checks.
5. Explicit stop condition.

## Agent execution prompt template
Read `AGENTS.md` and the relevant docs first. Inspect the current Git branch, HEAD, working tree, repository structure, and available scripts. Implement only the task below. Do not expand scope or overwrite unrelated work. Follow existing conventions and strict TypeScript rules. Add or update tests for behavior and security boundaries. Run the relevant formatter, lint, type-check, tests, and build commands that exist. Report exact commands and results, changed files, branch, HEAD, and remaining risks. Do not claim checks that were not run. Stop after this task and wait for review.

## Human review gate
Do not merge or deploy solely because an agent says the work is complete. Review the diff, test evidence, security-sensitive changes, and migration behavior.
