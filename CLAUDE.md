**READ FIRST: the design rulebook lives in the product repo** - `Functional/next-gen-ui/DESIGN-LANGUAGE.md` on Azure DevOps (Motadata/NextGen/platform-documentation). Every number a part in this library carries is a rule there, with its status and who decided it; the parts keep their numbers in their own comments and stories, the book is where they are ruled. A rule changes only when the person running the session says so, recorded there with the date and their words. Console pages ride this library as a normal npm dependency — `@mtdt/nextgen-design-system` pinned in the console's `package.json`, resolved from the registry (the tarballs still in its `vendor/` are pre-2.0 leftovers and are not what builds). A capability the library lacks is built here first, with a story, then the console upgrades to it.

**Both repositories are on this machine, side by side** — see [Where the console lives](#-where-the-console-lives-and-the-one-rule-about-it). The rulebook is a file you can open, not a thing to ask about.

**On session start:** If `HANDOFF.md` exists in this directory, read it before anything else for the latest state of the work.

**Rulings already made are in [DECISIONS.md](DECISIONS.md).** Read it before arguing with a number
or a name — the question has often been settled already, with a reason. Add to it when a new one is
made.

---

## ⏱ Before you open a pull request — the five-line version

Everything below this section is the rulebook. This is the part that gets skipped, so it is first.

1. **`npm run find -- <words>` before you build anything.** Then write what you reused and what you
   built new **in the pull request body**. A rule that can be skipped in silence is skipped; a
   written list is either there or visibly missing.
2. **`npx changeset`** whenever `src/` changes. The published package comes out different, so it
   needs a line. If it genuinely ships nothing, label the pull request `no changeset` — the label is
   the record of that decision, which is why it is a label and not a silent pass.
3. **Name any default you changed.** A variant is opt-in; a default reaches every consumer whether
   they wanted it or not. It gets its own changeset saying so plainly.
4. **Name any token or public name you added.** `check:api` is a one-way ratchet — a published name
   never leaves by accident, so it is permanent from the day it ships.
5. **Cut the branch fresh from current `main`, and keep it up to date.** `main` requires it. A
   branch left to drift for a day lands as ten conflicting files instead of one.

**If CI has not run on your branch, you have no evidence of anything.** A conflicted branch gets no
checks at all — GitHub cannot build the merge it would test, so nothing is dispatched, and the pull
request page looks the same as one that passed. Resolve the conflict first; it is what buys the
first real signal.

---

## 🗃 Where a component sits in Storybook

Pranjal's rule, 2026-11-04. It applies to everyone, on every change.

- **New or worked on: `New Components`.** A component that is new, or that anyone has updated, sits under `New Components`. If the one you update still sits under `Components`, move it in the same change.
- **`Components` holds only what nobody has touched since it was added.**
- **A copy replaces the original.** The copy takes the name, becomes the original and goes to `New Components`. The previous original is renamed `<Name> Old` and moves to `Deprecated`.
- **A move changes the story's address.** Change the `title`, update its twin in `scripts/parity/twins/`, and run `npm run catalog`.

## 🗂 Where the console lives, and the one rule about it

Both halves of this work are on this machine, under one parent:

```
~/Claude-Projects/Next-Gen/
├── AI Ready Design System/            ← this repo. GitHub. Design-team owned.
└── platform-documentation/            ← Azure DevOps. Developer owned.
    └── Functional/next-gen-ui/        ← the console: the product that consumes us
        ├── DESIGN-LANGUAGE.md         the rulebook (the authority named at the top of this file)
        ├── DESIGN-SYSTEM-GAPS.md      what the console needed and we did not have — READ THIS
        ├── rulebook/                  the generated source of the book
        └── src/                       the pages
```

A session only sees the second tree if it has been added as a working directory
(`/add-dir ~/Claude-Projects/Next-Gen/platform-documentation`); it is saved in local settings, so
normally it is already there. If `DESIGN-LANGUAGE.md` cannot be read, that is the reason.

### The rule: read it, run it, do not write it

**That repository belongs to the developers, and it sits on their branches.** Read it freely. Run it.
**Never commit, push, branch, or stage there**, and never resolve a conflict in it. Anything the
console needs changed goes through _their_ pull request — the same rule as "merges into someone
else's branch go through their own pull request", for the same reason.

The one exception is `DESIGN-LANGUAGE.md`, where a ruling has to be recorded. Draft the line, show
it, and **leave the commit to the person running the session** — the rulebook records their words
with their date, so it is signed by them or it is worth nothing.

### The two documents are too large to read — use the generated source

`CLAUDE.md` there is ≈155k tokens and `DESIGN-LANGUAGE.md` ≈194k. Loading either is not an option,
and loading both is impossible. **The book is generated**, so query the source instead:

```bash
C=~/Claude-Projects/Next-Gen/platform-documentation/Functional/next-gen-ui
node -e "const j=require('$C/rulebook/design-language.json');
         console.log(j.counts, j.rules.length+' rules', j.open.length+' open')"
ls $C/rulebook/sections/          # 25 files: 2-2-colour, 2-6-icons, 7-open-register, …
```

`design-language.json` holds **1,908 rules, 158 checks and 94 open items**, machine-readable.
Read the one section that matters, never the book.

### What to check there before arguing here

- **`DESIGN-SYSTEM-GAPS.md`** is the console's own gap log, in the same shape as our
  `COMPONENT-GAP.md` — "Searched for", "What we did instead", "What would remove our workaround".
  It is the only backlog written by the consumer, which makes it the only one that is evidence.
- **`rulebook` → `open`** is their register of undecided questions. Check it before adding a ruling
  to `DECISIONS.md`, so the two do not contradict each other.
- **Which version the console is actually on** — `grep nextgen-design-system $C/package.json`.
  An upgrade note written without checking this is a guess.

# CLAUDE.md - AI Assistant Instructions

This file provides context and guidelines for AI assistants working on the Motadata React Library codebase.

## Project Overview

Production-ready React component library for building SaaS platforms. Provides accessible, customizable UI components built with modern React patterns.

**This repository is the design-team-owned copy.** The original lives on Azure DevOps
(`dev.azure.com/Motadata/NextGen/_git/motadata-react-library`) and is owned by developers. This
copy was moved to GitHub so designers can own it, and the CI was rebuilt to match. The wider goal
is an **AI-ready design system**: one whose primary consumer is a machine, so AI-generated UI comes
out on-system by default.

**Where this project lives:**

```
G:\Claude Project\Service_Ops\AI Ready Design System
```

Moved off `C:\Users\Pranjal Gupta\` on 2026-07-30. G is where the owner keeps every project, and
there is nothing left on C. Do not create a working copy anywhere else.

---

## Tech Stack

- **React 18+** with TypeScript strict mode
- **Tailwind CSS** with `mdt-` prefix for all classes
- **Radix UI** for accessible primitives
- **CVA** (Class Variance Authority) for variant management
- **Vite** for building
- **Vitest + React Testing Library** for testing
- **Storybook** for documentation, deployed to GitHub Pages on every push
- **GitHub Actions** for CI (`.github/workflows/`) - the Azure DevOps pipeline was removed
- **ESLint** with `eslint-plugin-sonarjs` for local quality checks

---

## 🚨 MANDATORY: Quality Standards

> **What actually runs here:** GitHub Actions (`.github/workflows/ci.yml`) - design token check,
> lint, typecheck, tests with coverage, library build, Storybook build. **SonarCloud and the Azure
> DevOps pipeline are not connected to this repository.** They still run against the original Azure
> DevOps repo, so if work is merged back there it must satisfy them.
>
> The standards below are kept in full because they are the bar this codebase was written to, and
> because code merged back to Azure DevOps still has to clear them. Treat them as the rules, and
> GitHub Actions as the gate that enforces most of them here.

All code MUST pass these before committing.

### Quality Gate — Build FAILS If Any Condition Is Violated

```
QUALITY GATE: Production Gate

FAIL IF:
├── Reliability
│   ├── New Bugs > 0
│   └── Reliability Rating < A
├── Security
│   ├── New Vulnerabilities > 0
│   ├── Unreviewed Security Hotspots > 0
│   └── Security Rating < A
├── Maintainability
│   ├── New Critical Code Smells > 0
│   ├── New Major Code Smells > 0
│   └── Maintainability Rating < B
├── Coverage
│   ├── Overall Code Coverage < 85%
│   └── Coverage on New Code < 85%
└── Duplication
    └── Duplications on New Code > 3%
```

### What This Means for Every Code Change

- **Every new/modified line** must be covered by tests (SonarCloud checks NEW code)
- **Zero new bugs** — no unreachable code, dead branches, self-assignments, nil risks
- **Zero new vulnerabilities** — no injection risks, no hardcoded credentials/IPs
- **Zero critical/major code smells** — no `any`, no unused vars, no high complexity
- **Duplication ≤ 3%** — no copy-pasted code blocks

---

## SonarQube Enforced Rules (React.js)

### Reliability (Bugs) — Zero Tolerance

- No unreachable or dead code
- No identical logic in conditional branches
- No duplicate conditions in `if / else if`
- No self-assigned variables
- No useless `if(true)` / `if(false)` blocks
- No infinite loops

### Security — Zero Tolerance

- No hardcoded credentials or secrets
- No hardcoded IP addresses
- No SQL/command/path injection patterns
- Weak cryptographic algorithms flagged
- Insecure random number generation flagged

### Maintainability & Complexity

- Cognitive complexity per function: **≤ 15** (recommended)
- No deeply nested `if`, `for`, `switch` statements
- No overly complex expressions

### Function Constraints

| Constraint                 | Threshold   | Enforcement |
| -------------------------- | ----------- | ----------- |
| Empty functions            | Not allowed | Blocker     |
| Identical implementations  | Not allowed | Blocker     |
| Maximum parameters         | 5           | Blocker     |
| Maximum lines per function | 80          | Blocker     |

### File Constraints

| Constraint             | Threshold | Enforcement |
| ---------------------- | --------- | ----------- |
| Maximum lines per file | 1000      | Blocker     |
| Maximum line length    | 150 chars | Warning     |

### Coding Standards

- No `any` types — use proper types or generics
- No unused variables or imports (prefix unused with `_`)
- Use `type` imports for type-only imports
- No redundant boolean checks (`if (flag === true)` → `if (flag)`)
- No empty nested blocks
- No magic numbers — use named constants
- No `console.log` — only `console.warn` / `console.error` allowed
- No duplicated string literals (< 3 occurrences)
- No duplicated code blocks (< 10 lines)
- `TODO` / `FIXME` must have linked issue reference
- Exported functions should have JSDoc documentation

### Prohibited Patterns

```tsx
// ❌ BLOCKED by SonarQube
const handler = (value: any) => {}; // any type
console.log('debug'); // console.log
const x = 3.14159; // magic number
if (flag === true) {
} // redundant boolean
const unused = 'hello'; // unused variable
function empty() {} // empty function
const API_KEY = 'sk-abc123'; // hardcoded secret

// ✅ CORRECT
const handler = (value: string | number) => {}; // proper type
console.warn('Deprecation notice'); // warn/error OK
const PI = 3.14159 as const; // named constant
if (flag) {
} // clean boolean
const _unused = 'hello'; // prefixed unused
const API_KEY = process.env.VITE_API_KEY; // env variable
```

---

## Key Conventions

### 1. CSS Classes

All Tailwind classes use `mdt-` prefix:

```tsx
// ✅ Correct
className = 'mdt-flex mdt-items-center mdt-bg-primary';

// ❌ Wrong
className = 'flex items-center bg-primary';
```

### 2. Semantic Colors

Always use semantic color names, never hardcoded:

```tsx
// ✅ Correct
'mdt-bg-primary mdt-text-primary-foreground';
'mdt-bg-secondary mdt-text-secondary-foreground';

// ❌ Wrong
'mdt-bg-blue-500 mdt-text-white';
```

Available: `primary`, `secondary`, `accent`, `destructive`, `muted`, `background`, `foreground`, `border`, `input`, `ring`

### 3. Component Naming

Simple names without prefix:

```typescript
// Component: Button (not MotadataButton)
// Variants: ButtonVariants
// Props: ButtonProps
// Types: ButtonVariantsType
```

---

## Component Structure

```
src/components/Button/
├── Button.tsx           # Main component
├── Button.types.ts      # TypeScript types
├── Button.test.tsx      # Unit tests (MANDATORY)
├── Button.stories.tsx   # Storybook stories
└── index.ts             # Exports
```

---

## Component Template

### Button.tsx

````tsx
import { cva } from 'class-variance-authority';
import { forwardRef } from 'react';
import { cn } from '@/utils';
import type { ButtonProps } from './Button.types';

/**
 * Button component for user interactions.
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="md">Click me</Button>
 * ```
 */
export const ButtonVariants = cva(
  [
    'mdt-inline-flex mdt-items-center mdt-justify-center',
    'mdt-rounded-md mdt-font-medium mdt-transition-colors',
    'focus-visible:mdt-outline-none focus-visible:mdt-ring-2',
    'disabled:mdt-pointer-events-none disabled:mdt-opacity-50',
  ],
  {
    variants: {
      variant: {
        primary: 'mdt-bg-primary mdt-text-primary-foreground hover:mdt-bg-primary/90',
        secondary: 'mdt-bg-secondary mdt-text-secondary-foreground hover:mdt-bg-secondary/80',
      },
      size: {
        sm: 'mdt-h-8 mdt-px-3 mdt-text-sm',
        md: 'mdt-h-9 mdt-px-4 mdt-text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => (
    <button ref={ref} className={cn(ButtonVariants({ variant, size }), className)} {...props}>
      {children}
    </button>
  )
);

Button.displayName = 'Button';

export { Button };
````

### Button.types.ts

```tsx
import type { VariantProps } from 'class-variance-authority';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import type { ButtonVariants } from './Button';

export type ButtonVariantsType = VariantProps<typeof ButtonVariants>;

export interface ButtonProps extends ComponentPropsWithoutRef<'button'>, ButtonVariantsType {
  children: ReactNode;
}
```

### index.ts

```tsx
export { Button, ButtonVariants } from './Button';
export type { ButtonProps, ButtonVariantsType } from './Button.types';
```

---

## 🧪 Testing Guidelines — SonarQube Enforced

### Coverage Thresholds (MANDATORY)

| Metric     | Minimum | Current Baseline |
| ---------- | ------- | ---------------- |
| Statements | ≥ 85%   | 97.69%           |
| Branches   | ≥ 85%   | 95.43%           |
| Functions  | ≥ 85%   | 97.15%           |
| Lines      | ≥ 85%   | 98.20%           |

**SonarCloud checks coverage on NEW code.** Every line you add or modify MUST be tested.
**Overall coverage must NEVER decrease** below the current baseline.

### Test Structure

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  describe('rendering', () => {
    it('renders with default props', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('renders with custom className', () => {
      render(<Button className="custom">Click me</Button>);
      expect(screen.getByRole('button')).toHaveClass('custom');
    });
  });

  describe('variants', () => {
    it('applies primary variant', () => {
      render(<Button variant="primary">Test</Button>);
      expect(screen.getByRole('button')).toHaveClass('mdt-bg-primary');
    });

    it('applies secondary variant', () => {
      render(<Button variant="secondary">Test</Button>);
      expect(screen.getByRole('button')).toHaveClass('mdt-bg-secondary');
    });
  });

  describe('interactions', () => {
    it('calls onClick when clicked', async () => {
      const onClick = vi.fn();
      render(<Button onClick={onClick}>Click me</Button>);
      await userEvent.click(screen.getByRole('button'));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('does not respond when disabled', () => {
      render(<Button disabled>Click me</Button>);
      expect(screen.getByRole('button')).toBeDisabled();
    });
  });

  describe('accessibility', () => {
    it('forwards ref correctly', () => {
      const ref = { current: null as HTMLButtonElement | null };
      render(<Button ref={ref}>Button</Button>);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });

    it('supports keyboard activation', async () => {
      const onClick = vi.fn();
      render(<Button onClick={onClick}>Test</Button>);
      screen.getByRole('button').focus();
      await userEvent.keyboard('{Enter}');
      expect(onClick).toHaveBeenCalled();
    });
  });
});
```

### What MUST Be Tested (Every Component)

1. **Default rendering** — renders without crashing with required props only
2. **All prop variants** — every value that changes UI or classes
3. **All conditional branches** — every `if/else`, ternary, `&&`, `switch`
4. **User interactions** — click, hover, focus, keyboard, typing
5. **Callback props** — verify called with correct arguments
6. **Edge cases** — empty arrays, null/undefined optionals, boundary values
7. **Accessibility** — ARIA attributes, keyboard nav, focus management
8. **Error/disabled/loading states** — each state path exercised

### Important Testing Rules

1. **Radix UI Components** (Tooltip, Popover, etc.):
   - May render content multiple times (visible + screen reader)
   - Use `queryAllByText()` and check `length > 0` instead of `getByText()`
   - Use unique text strings per test to avoid conflicts

2. **Portal Components** (Toast, Dialog):
   - May render outside test container
   - Use flexible selectors or check `container.firstChild`

3. **SVG Attributes**: Use kebab-case: `stroke-width`, not `strokeWidth`

4. **Compiled Classes**: Don't test specific Tailwind classes (they may be compiled). Test functionality and rendering instead.

5. **Use `userEvent`** over `fireEvent` for realistic interactions

---

## 📋 Known Coverage Gaps — Fix When Touching These Files

When modifying any of these components, cover the missing lines as part of your change:

| Component      | Uncovered Lines                     | Issue                    | Priority |
| -------------- | ----------------------------------- | ------------------------ | -------- |
| Select.tsx     | 184-186, 458-459, 508, 800, 969-973 | 88.55% branch coverage   | HIGH     |
| Icon.tsx       | 191, 196-197, 231, 468              | 92.53% branch coverage   | HIGH     |
| HoverCard.tsx  | 94                                  | 50% function coverage    | HIGH     |
| OTPInput.tsx   | 69-76, 103, 157, 187                | 93.15% branch coverage   | MEDIUM   |
| Button.tsx     | 202, 342                            | 98.21% branch coverage   | LOW      |
| Combobox.tsx   | 177, 334                            | 92.3% function coverage  | LOW      |
| Command.tsx    | 65                                  | 88.88% function coverage | LOW      |
| ScrollArea.tsx | 100                                 | 75% function coverage    | LOW      |
| Separator.tsx  | 286                                 | 96.87% branch coverage   | LOW      |

**Rule:** If you modify a HIGH priority component, fix the uncovered lines even if not explicitly asked.

---

## Accessibility Requirements

All components must be accessible:

```tsx
// ✅ Interactive elements need labels
<Button>Click me</Button>
<Button aria-label="Close"><XIcon aria-hidden /></Button>

// ✅ Form controls need labels
<Input label="Email" type="email" />
<Input type="search" aria-label="Search" />

// ✅ Decorative icons hidden
<svg aria-hidden="true">...</svg>

// ❌ Never do this
<Button><XIcon /></Button>  // No accessible name
<Input placeholder="Email" />  // No label
```

---

## Storybook Stories

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Click me',
  },
};

export const Variants: Story = {
  render: () => (
    <div className="mdt-flex mdt-gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
    </div>
  ),
};
```

---

## 🔁 MANDATORY Reuse — Run Before You Write ANY Code

Every other check in this file runs **after** the code exists. That is why the
same mistake kept shipping: `DataTable` was built with a hand-rolled pager while
`Pagination` sat in the library with seven stories, and shipped without the
column controls and bulk actions that had been built for it weeks earlier. Both
were caught by the design owner in review. Nothing automatic even looked.

Reuse is not a preference here. **A second way to do something is a defect** —
it doubles what has to be maintained, and it guarantees the two drift.

### Step 1: List what the thing needs, as nouns

Before writing anything, write down the parts. Not "build a data table" —
"page numbers, prev/next, a row count, rows-per-page, a drag handle, a way to
hide a column".

### Step 2: Search for each one. Search, not remember

```bash
npm run find -- pagination        # searches names, docs, props
npm run find -- freeze column     # every term must appear; synonyms count
npm run catalog                   # regenerate after adding anything
```

**Read the `matched:` line under every result before believing it.** The search
finds terms near each other; it cannot tell a real answer from a coincidence,
and it does not pretend to. Searching `row drag` returns `TableCell`, because
its documentation says "measures the header **row** to work out where a
**dragged** column would land" — adjacent, genuine, and completely the wrong
answer, since row dragging does not exist. The phrase makes that obvious in a
second; the component name alone would have been believed.

`CAPABILITIES.md` is the same list to read by eye, and
`capability-catalog.json` is it in machine-readable form. Both are generated —
never edit them.

Also worth a look for anything visual: `component-catalog.json` holds every CVA
variant and its allowed values, and `TOKENS.md` every token.

### Step 3: Write down what you found

**In the commit message or the pull request body.** Not in your head:

```
Reused: Pagination, useTableSelection, TableBulkBar
Built new: pageList - searched "page numbers", "ellipsis", "page window", nothing there
```

This is the load-bearing step. A rule that can be skipped in silence fails the
same way the last four did; a written list is either there or visibly missing.

### Step 4: Build only what the search did not find

If you build something new, it goes in **its own file** with a JSDoc first
sentence saying what it does — that sentence is what the next search will match
on. An undocumented export is unsearchable, and an unsearchable capability gets
built again by someone else.

### Step 5: Log what was missing

Anything you looked for and did not find goes in `COMPONENT-GAP.md` under
**Searched for, not found** — the same way a missing token goes in
`MISSING-TOKENS.md`. Say what you searched for, not just what was absent: the
next person searches with words, and yours are evidence.

**None of this is enforced by CI**, deliberately — the same choice
`check:tokens` makes. A gate that fails someone's pull request because a
generated file is a commit behind is a gate people learn to route around.

---

## 🔄 MANDATORY Validation — Run Before EVERY Task Completion

After writing or modifying ANY code, run these checks in order. **Do NOT mark a task complete until all pass.**

### Step 1: Component-Level Coverage

```bash
npx vitest run src/components/<ComponentName> --coverage
```

Verify changed files: ≥ 85% statements, ≥ 85% branches, ≥ 85% functions, ≥ 85% lines.
If below, write additional tests before proceeding.

### Step 2: ESLint with Zero Warnings

```bash
npx eslint src/components/<ComponentName> --ext .ts,.tsx --max-warnings 0
```

Fix ALL errors and warnings. Do not suppress rules without explicit justification.

### Step 3: Full Test Suite

```bash
npm run test:coverage
```

ALL tests must pass. Overall coverage must NOT decrease below baseline.

### Step 4: Self-Review Checklist

- [ ] No `any` types in new/modified code
- [ ] No unused imports or variables
- [ ] No `console.log` statements
- [ ] No magic numbers (use named constants)
- [ ] No hardcoded credentials, secrets, or IP addresses
- [ ] No empty functions or redundant boolean checks
- [ ] No duplicated code blocks (> 10 lines)
- [ ] All functions: cognitive complexity ≤ 15, ≤ 80 lines, ≤ 5 parameters
- [ ] All files: ≤ 1000 lines
- [ ] `type` imports for type-only imports
- [ ] Test file covers ALL branches of changed code
- [ ] Coverage on changed files ≥ 85%
- [ ] ESLint passes with 0 warnings
- [ ] Full test suite passes, no coverage regression
- [ ] All CSS classes use `mdt-` prefix
- [ ] Semantic colors only (no hardcoded)
- [ ] JSDoc on exported functions
- [ ] Accessibility: ARIA labels, keyboard nav, semantic HTML
- [ ] Storybook stories created/updated (if UI changed)

---

## Common Pitfalls

### 1. Type Circular References

```tsx
// ❌ Wrong
import type { ButtonVariants } from './Button';
export type ButtonVariants = VariantProps<typeof ButtonVariants>;

// ✅ Correct
import type { ButtonVariants as ButtonVariantsCVA } from './Button';
export type ButtonVariantsType = VariantProps<typeof ButtonVariantsCVA>;
```

### 2. Missing forwardRef

```tsx
// ❌ Wrong
const Button = ({ children }: Props) => <button>{children}</button>;

// ✅ Correct
const Button = forwardRef<HTMLButtonElement, Props>(({ children }, ref) => (
  <button ref={ref}>{children}</button>
));
Button.displayName = 'Button';
```

### 3. Testing Portal Components

```tsx
// ❌ Wrong - Toast renders in portal
expect(container.querySelector('.mdt-toaster')).toBeInTheDocument();

// ✅ Correct
const toaster = container.querySelector('ol') || document.querySelector('ol');
expect(toaster || container.firstChild).toBeTruthy();
```

### 4. Testing Radix UI Multiple Renders

```tsx
// ❌ Wrong - Tooltip renders twice
expect(screen.getByText('Tooltip content')).toBeInTheDocument();

// ✅ Correct
expect(screen.queryAllByText('Tooltip content').length).toBeGreaterThan(0);
```

### 5. Skipping Tests / Leaving `any` for Later

```tsx
// ❌ Wrong — SonarQube won't wait
const handler = (e: any) => {}; // "I'll fix types later"
it.skip('todo test', () => {}); // .skip in committed code

// ✅ Correct — Fix now
const handler = (e: React.ChangeEvent<HTMLInputElement>) => {};
```

### 6. High Complexity Functions

```tsx
// ❌ Wrong — Cognitive complexity > 15, deeply nested
const getStyle = (variant, size, disabled, loading) => {
  if (variant === 'primary') {
    if (size === 'sm') {
      if (disabled) {
        if (loading) {
          return '...';
        }
      }
    }
  }
};

// ✅ Correct — Flat lookup, low complexity
const STYLE_MAP = {
  'primary-sm': 'mdt-px-2 mdt-py-1 mdt-bg-primary',
  'primary-md': 'mdt-px-4 mdt-py-2 mdt-bg-primary',
} as const;

const getStyle = (variant: Variant, size: Size) =>
  STYLE_MAP[`${variant}-${size}`] ?? STYLE_MAP['primary-md'];
```

---

## Common Commands

```bash
npm run dev              # Vite dev server
npm run build            # Build library
npm run test             # Run tests
npm run test:coverage    # Run with coverage
npm run lint             # Lint code
npm run storybook        # Start Storybook

# Quality validation (run before every commit)
npx eslint src --ext .ts,.tsx --max-warnings 0
npx vitest run src/components/<Name> --coverage
```

---

## Workflow

### New Component

1. Create file structure (component, types, test, stories, index)
2. Use `forwardRef` for ref forwarding
3. Use CVA for variants with semantic colors
4. Add comprehensive tests (85%+ coverage, all branches)
5. Create Storybook stories
6. Add accessibility (ARIA labels, semantic HTML, keyboard support)
7. Export from `src/components/index.ts`
8. Use `mdt-` prefix for all CSS classes
9. **Run `npx eslint ... --max-warnings 0`** on new files
10. **Run `npm run test:coverage`** — verify no regression

### Modifying Existing Component

1. Check coverage gaps table — fix uncovered lines if listed
2. Maintain backward compatibility
3. Update tests to cover ALL changed/added lines
4. Update Storybook stories if UI changes
5. **Run component-level coverage** — verify ≥ 85%
6. **Run ESLint with `--max-warnings 0`**
7. **Run full test suite** — verify no regression
8. Create a changeset if publishable
9. Let user handle git commits

---

## 🔒 The token rule - never break this

**Components always use tokens. If the token you need does not exist, stop and say so.**

Do not hardcode a value, do not approximate with a nearby token, and do not reach for a raw hex or
pixel value. A missing token is a design decision for the design owner to make, not an
implementation detail to work around.

- Every token that exists: `TOKENS.md`
- Every category that does not exist yet: `MISSING-TOKENS.md`
- Where the rule is currently broken: `TOKEN-REPORT.md`

`npm run check:tokens` reports violations. It **reports only** - there are known violations from
before this rule existed, so blocking on them would stop every push. Switch CI to
`check:tokens:strict` once that count reaches zero.

**Spacing is tokenised; the type scale is not yet.** Twenty-three spacing steps, first shipped 2026-12-16
(`--mdt-space-0` … `--mdt-space-2000`, 4px base, rem) and the utilities are namespaced:
`mdt-p-space-300`, not `mdt-p-150`, because Tailwind's numbers are a ratio to 4px and ours to 8px.
Most components still write the old `mdt-p-3` form, which resolves to the same pixels and is a
rename backlog, not a violation. The type scale still runs on Tailwind's defaults and is logged in
`MISSING-TOKENS.md`.

**Measure the product before deciding anything about a token.** `npm run census:consumer` reports
this library beside the console's real usage, read-only. Three spacing decisions were wrong when
made from `src/` alone: 28px was invisible here (the library writes it `mdt-p-7`, a real Tailwind
step no escape scan flags) while the platform used it 31 times, and 18px and 22px looked like a
3-use tail against ~31 each. The console writes about eleven times more spacing in its own CSS than
in our utilities, so a scan of `mdt-` classes sees almost none of its demand. See the ruling of
2026-12-17.

**An off-scale spacing value is allowed, but it has to say why.** A scale that cannot express an
optical correction is one people route around, so `mdt-p-[18px]` is legitimate when a comment within
reach cites the number and gives the reason. `npm run check:tokens:spacing` FAILS the build on a
bare one, and `TOKEN-REPORT.md` lists every recorded exception with its reason. See the ruling of
2026-12-16 in `DECISIONS.md`.

**Do not add colours.** The count lives in `TOKENS.md` and `tokens.json`, both **generated** from
`globals.css` by `npm run tokens` and verified in CI by `npm run tokens:check`. Read it there, and
never quote a palette size from memory — this line used to do exactly that. It said "88 primitives
and 25 semantic pairs" until 2026-10-15, by which point it was wrong by 59, and the console's
rulebook caught the drift before we did (open item O-83). It then said "297 tokens today" until
2026-12-16, against 360 actually shipped. That is twice, which is why the number is generated now
and this sentence carries a pointer instead.

**The size was never the rule. The rule is that the palette grows only when the design owner says
so** — and it has, twice: the five category families on 2026-09-10 (`indigo`, `teal`, `magenta`,
`cyan`, `lime`, 55 tokens) and the `--mdt-fixed-*` set in 2.3.0. Both were ruled, both are recorded.
A third set is proposed on the 2026-10-28 charts branch: the ten `--mdt-chart-*` colours Pranjal picked
for the console's Health charts on 2026-10-15, moved here with the charts (`TOKENS.md`, "Chart
palette") — named in its changeset so the growth is not silent, and his to confirm for the library.
A count going up is not evidence the rule was broken; a count going up _silently_ is.

If a borrowed design needs a colour we do not have, map
it to the nearest step we own and say what shifted - a second green makes "which green" a live
question on every component after it. The `--mdt-feedback-*` set is the model: its own names for a
tinted surface, every value pointing at a ramp that already existed.

---

## ⚠️ Class order matters - read before touching any `cn()` call

`src/utils/cn.ts` uses `extendTailwindMerge({ prefix: 'mdt-' })`. Without that prefix the merger
cannot tell two of our classes apart, so **both survive** and the browser falls back to whichever
Tailwind emitted later - which is alphabetical. That is why a `color="error"` button rendered black
while `color="success"` rendered green: `destructive` sorts before `primary`, `success` sorts after.

Now that the merger works, **the last class wins**, and that changes how you write these:

```tsx
// ❌ Wrong - `px-3` sets both sides, so it overwrites the `pr-9` written before it
cn(closable && 'mdt-pr-9', 'mdt-px-3 mdt-py-1.5');

// ✅ Right - the narrower rule goes last
cn('mdt-px-3 mdt-py-1.5', closable && 'mdt-pr-9');
```

The same applies to CVA: variants are applied in declaration order, so a `size` declared after a
`shape` overrides it. A reset belongs in `compoundVariants`, which run last - see `BARE_RESET` in
`Badge.tsx`.

**When you change this file, re-render every story and diff it.** The fix alone changed 39 of 521
stories - every one a latent bug finally applying: error borders that had been grey, large buttons
stuck at the wrong text size, skeleton circles that were not round, tag pill sizes that were all
identical. Nothing regressed, but only a full sweep could prove that.

---

## Git Workflow

This repository is owned by the design team. Claude runs git - staging, committing, pushing,
branches, pull requests - when asked. Ask first before anything outward-facing or hard to undo:
pushing to `main`, changing repository visibility, rewriting published history, adding
collaborators, publishing to npm.

Use a message file (`git commit -F <file>`) rather than an inline message. Long messages passed
inline get mis-parsed by the shell here - git reads part of the message as a file path and fails.

### `main` is protected

Never commit to `main` directly. Every change goes through a branch and a pull request, and CI has
to be green before it merges. One-word documentation fixes included.

### Branch naming: `person/what-changed`

```
nirav/banner                 pranjal/stat-tile
nirav/banner-spacing         pranjal/stat-tile-no-data
nirav/banner-dark-border     pranjal/fix-toast-gap
```

**Name the branch after the change, not the component.** A component gets touched many times - the
first build, a spacing fix three weeks later, a dark-mode border after that. Calling all three
`nirav/banner` collides with your own deleted branch names and makes the history unreadable.

**One branch per thing you would merge or revert as a unit.** Usually that is one component, but not
always: a component plus the token it needs plus its stories is one branch, while Banner and Card
are always two, because they ship independently.

**Branches are disposable, and nothing of value lives only in one.** A merged branch has done its
whole job and gets deleted - the work is in `main` now. To change something later, cut a _new_
branch from current `main`; it will contain that component plus everything merged since. Never
reopen an old branch, which is stale by definition.

Note that squash-merging makes git report a merged branch as "not fully merged" on delete. That is a
false alarm - the content landed as a new commit. Confirm with `git diff <branch> main` (empty means
landed), then `git branch -D`.

Your role: implement solutions, run tests/builds/lint, create code changes.

---

## Quality Standards

- ✅ **Accessibility:** WCAG 2.1 AA
- ✅ **TypeScript:** Strict mode, zero `any`, zero unused
- ✅ **Testing:** ≥ 85% coverage (verified by running tests)
- ✅ **Linting:** ESLint + sonarjs passes with 0 warnings
- ✅ **Styling:** `mdt-` prefix, semantic colors
- ✅ **Documentation:** JSDoc + Storybook stories
- ✅ **Functions:** ≤ 15 complexity, ≤ 80 lines, ≤ 5 params
- ✅ **Files:** ≤ 1000 lines
- ✅ **SonarQube:** Production quality gate passing

---

## Important Files

| File                                     | Purpose                                                                                |
| ---------------------------------------- | -------------------------------------------------------------------------------------- |
| `src/components/index.ts`                | Component exports                                                                      |
| `src/utils/cn.ts`                        | Class merger - **see the class order note below**                                      |
| `src/components/Icon/icons/`             | 1209 generated icon files - **never edit by hand**                                     |
| `src/components/Icon/icons/index.ts`     | Generated registry: every name, and the `IconName` type                                |
| `src/components/Toast/ToastBody.tsx`     | The toast surface: six tones, one calm text colour                                     |
| `src/components/Toast/ToastPromo.tsx`    | The promotional toast: picture, paragraph, one action                                  |
| `src/components/Toast/promoStore.ts`     | Holds the one promotional toast, outside the library                                   |
| `src/components/Tabs/useEditableTabs.ts` | The rules for adding and closing tabs                                                  |
| `tailwind.config.ts`                     | Tailwind config - **see the dark mode note below**                                     |
| `src/styles/globals.css`                 | All design tokens, light and the generated dark block                                  |
| `scripts/theme-dark.cjs`                 | Generates the dark block from the colour map - **never hand-edit it**                  |
| `scripts/colour-gate.cjs`                | Refuses a new typed-in colour or `dark:` rule; ratchets the rest down                  |
| `vitest.config.ts`                       | Test config                                                                            |
| `eslint.config.js`                       | ESLint + sonarjs                                                                       |
| `.github/workflows/ci.yml`               | Tests, lint, typecheck, build, token check, and both Pages publishes                   |
| `.github/workflows/preview-cleanup.yml`  | Takes a pull request's preview down when it closes                                     |
| `TOKENS.md`                              | Every token that exists, grouped by category                                           |
| `MISSING-TOKENS.md`                      | Every token category that does **not** exist yet                                       |
| `TOKEN-REPORT.md`                        | Generated: hardcoded values, **and every off-scale spacing exception with its reason** |
| `COMPONENT-GAP.md`                       | This library vs the four product design systems                                        |
| `component-catalog.json`                 | Generated: every component and variant, machine-readable                               |
| `CAPABILITIES.md`                        | Generated: every component, hook and utility - **search this first**                   |
| `capability-catalog.json`                | The same list, machine-readable                                                        |
| `scripts/check-tokens.mjs`               | Finds values that should be tokens                                                     |
| `scripts/generate-tokens.mjs`            | Generates `TOKENS.md` and `tokens.json` — never edit those by hand                     |
| `scripts/consumer-census.mjs`            | This library's token usage beside the console's, read-only                             |
| `scripts/check-exports.mjs`              | Finds components that exist but cannot be imported                                     |
| `scripts/check-api.mjs`                  | Refuses to drop a name the package has published - **see below**                       |
| `scripts/api-baseline.json`              | Every published name. Generated by `--record`; never edit by hand                      |
| `scripts/extract-variants.mjs`           | Builds `component-catalog.json` from the CVA definitions                               |
| `scripts/extract-capabilities.mjs`       | Builds the capability catalogue, and answers `npm run find`                            |
| `scripts/generate-icons.mjs`             | Rebuilds the icon set from Lucide - **see the icon rule below**                        |

### Extra commands

```bash
npm run find -- <words>       # what do we already have for this? SEARCH BEFORE BUILDING
npm run catalog               # rebuild CAPABILITIES.md and capability-catalog.json
npm run check:exports         # every component reachable from the package root? FAILS if not
npm run check:stories         # load every story in a browser; FAILS if one throws (needs `npm run storybook`)
npm run check:stories -- chart   # ...only the stories whose title matches
npm run check:api             # has a published name disappeared? FAILS if so
npm run check:tokens          # report hardcoded values (does not fail)
npm run check:tokens:strict   # same, but exits non-zero on violations
npm run check:tokens:report   # also writes TOKEN-REPORT.md
node scripts/extract-variants.mjs --json   # rebuild component-catalog.json
npm run generate-icons        # re-cut the Lucide icons; Tabler ones are kept as-is
```

---

## 🎨 The icon rule - read before adding any icon

**Two sources, and nothing outside them: Tabler and Lucide** (Nirav, 2026-10-08). Tabler is the one
reached for most - it is what the console draws, and what Toast and Banner take their tone glyphs
from since 2026-09-29. **Lucide is the fallback**, and still the bulk of the set: 1,209 of the icons
here came from it. If neither has what you need, say what you looked for and what was missing - do
not quietly substitute the nearest thing, and do not bring in a third set.

**A Tabler icon is named `tabler-<name>`** where it sits beside a Lucide icon for the same shape,
which is most of them so far: `tabler-x` beside `x`, `tabler-alert-circle` beside `alert-circle`,
`tabler-circle-check` beside `check-circle`. That prefix is the whole disambiguation, so **reach for
the one the surface you are building already uses** rather than whichever name you remember. The
nine that exist today are the feedback glyphs: `bulb`, `tabler-info-circle`, `tabler-alert-triangle`,
`tabler-alert-circle`, `tabler-circle-check`, `tabler-circle-x`, `tabler-x`, `tabler-loader-2`,
`tabler-sparkles`.

**The generator only knows Lucide**, and that is a gap, not a design. `scripts/generate-icons.mjs`
re-cuts from `node_modules/lucide-static`; there is no Tabler devDependency, so the nine Tabler
icons were added by hand and the generator reports them under _"No longer in the source, kept as-is"_
with the seventeen brand logos. They survive a refresh - that path is deliberate and tested - but
they never refresh FROM anything. Twenty-six icons now sit in that bucket. Wiring a Tabler source
into the generator is the fix; until someone does, a new Tabler icon is a hand-add.

**One icon means one thing.** Never use the same glyph for two different features. Before reusing an
icon, check where it is already used; if it is taken, find a different one. An icon is often the only
label a control has, so a repeated glyph teaches people the wrong meaning.

**Every icon goes through `<Icon name="..." />`.** Do not hand-draw an inline `<svg>` in a component.
Inline SVG cannot be sized, coloured or restyled by the design system, and it is invisible to anyone
auditing which icons the library uses.

Exactly **two** inline `<svg>` are allowed to remain in shipped code, and both have a reason:

| Where         | Why it stays                                                                          |
| ------------- | ------------------------------------------------------------------------------------- |
| `Icon.tsx`    | Renders external SVGs and its own error fallback. It cannot call itself.              |
| `Spinner.tsx` | An animated circle, not a symbol. Lucide has no equivalent because it is not an icon. |

Anything else is a defect. Find them with:

```bash
grep -rn "<svg" src/components --include="*.tsx" | grep -v "/icons/" | grep -v ".stories." | grep -v ".test."
```

Story files are **not** yet clean - 84 hand-drawn icons remain across 10 demo pages. They ship to
nobody, but they are what a designer sees while browsing, so they teach the wrong habit. Worth a
separate pass.

### How the set is built

The artwork is **copied in, not imported**. `lucide-static` is a devDependency that exists only so
`scripts/generate-icons.mjs` has SVG files to read; the built library has no icon dependency at all,
so a product using it gains nothing to install and no icon ever changes shape without a commit.

```bash
npm install --save-dev lucide-static@latest   # only when bumping Lucide
npm run generate-icons                        # re-cut all 1209
npx prettier --write "src/components/Icon/icons/**"
npm run typecheck && npm run lint && npm test
```

The registry is **frozen at the names it already has**. Refreshing artwork must never quietly add
hundreds of names to a public API - pass `--all` to opt into adding every icon Lucide ships.

**Two rules the generator exists to enforce**, both learned by breaking them:

- **Inner elements carry no stroke attributes.** The old generator wrote `strokeWidth="2"` onto every
  path. An element's own attribute beats an inherited one, so the `strokeWidth` prop on `<Icon>` was
  silently ignored by **1208 of 1209 icons**. Only the outer `<svg>` sets stroke properties.
- **`fill` on a child is kept.** Ten Lucide icons set `fill="currentColor"` to make a shape solid -
  the dots in `scatter-chart`, for instance. Stripping it turns each into a hollow ring. Only a
  redundant `fill="none"` is dropped.

**Seventeen brand logos** (`github`, `figma`, `slack`, `twitter`, …) were dropped by Lucide for
trademark reasons — there is nothing upstream to refresh them from. We keep our own copies, and the
generator still runs them through the same pipeline so they behave like every other icon. It reports
them by name on every run, so the list stays visible rather than becoming invisible debt.

Do **not** simply skip an icon that has no upstream file. The first version of this script did, and
it left those seventeen as the only icons in the set where `strokeWidth` still did nothing.

### Why neither set is imported as a package

Deliberate, and worth not undoing. Written about `lucide-react`, and it applies to
`@tabler/icons-react` word for word:

|                                     | Import the package                                | Copy the artwork in                            |
| ----------------------------------- | ------------------------------------------------- | ---------------------------------------------- |
| Products installing this library    | Gain a dependency                                 | Gain nothing                                   |
| Who owns the icon names             | Lucide — an upstream rename breaks our public API | We do                                          |
| Can artwork change without a commit | Yes, on any update                                | No                                             |
| The 17 brand logos                  | Lost                                              | Kept                                           |
| Offline / air-gapped builds         | No                                                | Yes                                            |
| Cost                                | —                                                 | 1209 files in the repo, one command to refresh |

---

## 🔒 The public API ratchet - a published name never leaves by accident

`npm run check:api` compares the built `dist/` against `scripts/api-baseline.json` and
**fails if a name the package has published is gone**. Added names are free; the ratchet
turns one way.

**It exists because of a specific morning.** 1.0.0 published `OPERATORS`, `isGroup`,
`isComplete`, `liveItems` and `matchRow`. The console imported the qualified forms -
`ADVANCED_FILTER_OPERATORS`, `isFilterGroup` and the rest - which #121 carried and the fold
of #121 did not keep. Lint passed, 3,600 tests passed, the build passed, the package
published, and the first anyone knew was **every table with More filters failing to load in
the console**. The gate was tested by reproducing exactly that: remove the five, and it
names all five and exits 1.

**If a name moves, export both.** The old name beside the new one costs nothing and breaks
nobody - that is what the AdvancedFilter helpers do now. Renaming is only worth it when the
old name is actively wrong, and then it is a major with a line in the changeset.

**A deliberate removal is recorded, not silenced:**

```bash
node scripts/check-api.mjs --record --reason "TableOld retired in 3.0.0"
```

It refuses to record a removal without a reason, keeps the reason in the file, and the
dropped names show up as deleted lines in the diff - which a live lookup against npm never
would. That is also why it reads a committed baseline rather than the registry: a gate that
needs the network fails when the network does.

**It reads `dist/`, so it runs after the build** - the package as a consumer gets it, not
the source we hope matches it. Three sources, because none is complete alone: the
`export declare` lines in `index.d.ts`, the runtime keys of `index.cjs`, and **every
`--mdt-*` token in `styles.css`**.

**The tokens are in the ratchet for a reason.** The first version covered the JavaScript
names only, which left a token free to vanish with every gate green - a consumer's
`hsl(var(--mdt-gone))` resolves to nothing, painting no colour rather than erroring. The
console asked whether we had dropped one; answering took a hand comparison of three
tarballs, which is the shape of a question a gate should already answer. 952 names and 278
tokens today, and nothing has ever been removed from either.

---

## 🔎 Per-pull-request Storybook previews

Every pull request from a branch in this repository gets its own Storybook at
`…github.io/nextgen-design-system/pr-preview/pr-<number>/`, linked in one sticky
comment that updates on each push and is rewritten when the pull request closes.

**Same pattern as the console's design system** (`niravbhatt1317/motadata-design-system`),
deliberately: the same `rossjrw/pr-preview-action@v1`, the same `pr-preview` umbrella
directory, the same comment. Two design-system repositories that publish differently
are two things to learn instead of one.

**The site is a branch, not an artifact.** GitHub Pages serves exactly one deployment
per repository, so `main` and the previews cannot be separate deployments - they are
directories on `gh-pages`:

```
/                        what `main` publishes
/pr-preview/pr-123/      a preview, while pull request 123 is open
```

**The one line that matters** is `clean-exclude: pr-preview/` on the `deploy` job in
`ci.yml`. A publish to the site root otherwise deletes everything else on the branch,
so merging ONE pull request would silently take down every other open preview and
leave their comments linking at a 404. The console's design system has no such line
and does not need one: nothing automated writes its root. Here, every merge does.

**Previews cost no extra build.** Storybook was already built on every pull request to
prove it compiles; that same artifact is the preview. The deploy and the removal are
split across two workflows for the same reason - ci.yml does not trigger on `closed`,
and adding it would run the full suite to delete a directory.

**Fork pull requests get no preview, deliberately.** Their token is read-only by
design, and a preview built from untrusted code would be served from this site's own
origin, sharing storage with the real Storybook. They still get every check.

---

## ⚠️ Dark mode - read before writing any `dark:` class

**Do not write one.** The theme is tokens, and the switch is `<html data-theme="dark">`
(2026-09-26; the console's since 2026-09-24). `globals.css` carries a `[data-theme='dark']` block
**generated** by `scripts/theme-dark.cjs` from `scripts/dark-theme/tokens.cjs`. Never hand-edit
that block; run the script, and `node scripts/theme-dark.cjs --check` says whether the file matches
the map.

**Every ramp step carries its own dark value.** `blue-10` is `#EBF4FF` in light and `#1D3754` in
dark; `blue-80` is `#003899` and `#A3CDFF`. So a component that names a wash and an ink already
gets a dark wash under a light ink, unaided:

```tsx
// ✅ Right - two classes, both themes
'mdt-bg-blue-10 mdt-text-blue-80';

// ❌ Wrong - the twin names the OTHER end of the ramp, so dark renders a near-white chip
'mdt-bg-blue-10 mdt-text-blue-80 dark:mdt-bg-blue-90 dark:mdt-text-blue-30';
```

That second line is not hypothetical: nineteen of them were removed in one pass once the switch
changed, each painting a near-white control on the dark page while 3,600 tests passed.
`scripts/colour-gate.cjs` counts the remainder down and refuses a new one.

**`darkMode: ['class', '[data-theme="dark"]']` in `tailwind.config.ts` is still an attribute
selector on purpose**, and must not be simplified to `'class'` or named as a class. With
`prefix: 'mdt-'`, Tailwind prefixes a class selector too - it would emit `.mdt-dark` while the root
says something else, and every `dark:` utility would silently do nothing. It is kept only so that a
`dark:` class which does slip in follows the same switch.

**`.dark` still matches, as a migration aid.** The generated block carries both selectors
(`[data-theme='dark'], .dark`) and the `dark:` variant is configured for both, so an app coming
from 1.0.0 upgrades without moving its toggle. It is dated: out in 3.0.0, and **nothing in this
library sets it** - the storybook, the console and every component use `data-theme`.

**The second selector must stay an attribute selector.** `tailwind.config.ts` writes it as
`[class~="dark"]`, not `.dark`, and that is not a style choice: with `prefix: 'mdt-'` Tailwind
prefixes a class even inside a literal variant string, so `&:is(.dark *)` compiles to
`:is(.mdt-dark *)` and matches nothing. Measured in the built CSS, which is the only way to know.

**Also:** the class merger treats `dark:bg-*` and `bg-*` as separate groups. If something does
still set a dark background, a plain `mdt-bg-transparent` will clear the light one and leave the
dark one. Pair them: `mdt-bg-transparent dark:mdt-bg-transparent` (`Callout` is the one place left
that needs this).

---

## Remember

**The goal is to require minimal user input while delivering maximum quality.**

When a user says "Create a [Component]", you should deliver:

- A fully functional, accessible component
- Comprehensive Storybook documentation
- Complete test coverage **(verified by running `npm run test:coverage`)**
- Type-safe TypeScript **(zero `any`, zero lint warnings)**
- SonarQube production quality gate compliance **(validated before task completion)**
- Following all conventions automatically

**Don't ask for details that should be standard!**

---

## Verify in a browser, not just in tests

Unit tests pass while the pixels are wrong. Several real bugs this codebase has hit were invisible
to a green test run and obvious in a screenshot:

- Badge text measured **2.0:1** contrast in light mode - unreadable, all tests passing
- "Bare" badges rendered as filled pills in dark mode
- Avatar initials were eaten by the stack overlap at small sizes
- The dark CodeWell was the same colour as the page, so it read as a bordered hole
- The `strokeWidth` prop did nothing on 1208 of 1209 icons, and had not since the day it was written

After any visual change, render the story in a real browser in **both themes** and look at it.
Playwright is already a dependency.

**Two ways a screenshot lies to you**, both hit during the icon work:

- **You photograph the loading spinner, not the story.** Storybook compiles on demand, so the page
  answers immediately with a spinner. Waiting on a selector does not help - hidden control-panel
  markup matches most of them. Wait for the story root to hold real text:

  ```js
  await page.waitForFunction(() => {
    const r = document.querySelector('#storybook-root');
    return !!r && (r.innerText || '').trim().length > 15;
  });
  ```

- **You photograph a surface that needs a click.** Dialogs and toasts render nothing until something
  opens them. A "0 changed pixels" result on those stories means you tested an empty page.

Where the difference is too small to trust your eye, **measure it**: render both versions into a
canvas and compare the pixels. That is how "the Sidebar swap is invisible" became a number (0.01%)
instead of an opinion.

**A chart's unit tests cannot catch a chart that throws.** `echarts/core` is mocked in them, because
jsdom has no layout and no SVG measurement, so they assert the OPTION rather than the drawing — and
a mocked `setOption` accepts anything. A zones gauge handed the engine an empty colour list on
2026-12-13; the unit test asserted that empty list and passed, and the real engine read `[i][1]` off
it and threw, taking the whole Storybook page down. `npm run check:stories` loads every story in a
browser and fails on a runtime error, which is the only thing that would have caught it. Run it
after changing anything that draws.

---

## Handoff

Latest session state is in [HANDOFF.md](HANDOFF.md) - read it first.
