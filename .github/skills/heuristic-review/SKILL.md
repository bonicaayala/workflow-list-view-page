---
name: heuristic-review
description: >
  Run a heuristic usability analysis on the current experiment page. Evaluates the rendered UI
  against Nielsen's 10 usability heuristics, adapted for the Azure Portal context, and produces
  a prioritized report with specific, actionable findings. Use this skill whenever the user asks
  for a "heuristic review", "UX review", "usability review", "heuristic analysis", "usability audit",
  "UX analysis", "UX check", "evaluate my experience", "how usable is this", "check usability",
  "Nielsen heuristics", or "heuristic evaluation". Also triggers on: "does this feel right",
  "is this intuitive", "review the experience", "UX feedback", "analyze the UX",
  "what are the UX issues", "usability problems", "heuristic check".
---

# Heuristic Review Skill

Performs a structured usability analysis of the current experiment by evaluating the rendered page against Jakob Nielsen's 10 usability heuristics and additional Azure Portal-specific UX considerations. The output is a prioritized report with concrete, actionable findings — not abstract commentary.

This skill complements the `page-review` skill (which focuses on code quality: tokens, component coverage, visual regressions) by focusing on the **user experience** — whether the page is intuitive, consistent, forgiving, and efficient for the person using it.

## When to Run

- **On demand** — when the user asks for a UX/usability/heuristic review
- **After building a page** — as an optional quality gate alongside page-review
- **During design iteration** — to compare the UX quality of variations

## Prerequisites

- The Vite dev server must be running on port 5173
- Playwright MCP must be available for visual analysis

If Playwright MCP isn't running, tell the user:
> "The Playwright MCP server isn't running. Open the Command Palette (`Cmd+Shift+P`), type **MCP: List Servers**, and click **Start** next to **playwright**."

## Procedure

### Step 1: Capture the Page

1. Navigate to `http://localhost:5173` using Playwright MCP.
2. Take a **full-page screenshot** of the rendered page.
3. Take a **DOM snapshot** (accessibility tree) to analyze structure, labels, roles, and interactive elements.
4. If the page has multiple states (empty, loading, populated), try to capture those too by interacting with the page (clicking tabs, opening dialogs, filtering to zero results, etc.).

### Step 2: Read the Source

1. Identify the target page file(s) — check `src/main/index.tsx` and any variation the user specifies.
2. Read the `.tsx` source to understand:
   - What interactive elements exist (buttons, inputs, links, checkboxes, dialogs)
   - What data is displayed and how
   - What actions are available to the user
   - Navigation structure and information architecture
3. If a `.schema.json` exists, read it for the intended design spec.

### Step 3: Evaluate Against the 10 Heuristics

For each heuristic, analyze both the visual screenshot and the code. Produce findings only where there are genuine issues — don't force findings for every heuristic just to fill out the list. If a heuristic is well-satisfied, say so briefly and move on.

---

#### H1: Visibility of System Status

*The design should always keep users informed about what is going on, through appropriate feedback within a reasonable amount of time.*

**What to look for in Azure Portal pages:**

- **Loading states:** When data is being fetched, does the page show a spinner, skeleton, or progress indicator? Or does it show a blank area with no explanation?
- **Action feedback:** After clicking a command bar action (e.g., "Delete", "Enable", "Refresh"), does the user get confirmation that the action was received? Look for toast messages, inline status updates, or MessageBars.
- **Selection state:** When rows are selected in a DataGrid, is the selection count visible? Does the command bar update to reflect what actions are available for the selection?
- **Filter/search activity:** When the user types in a search or filter bar, is it clear that the results are being filtered? Is there a result count?
- **Empty states:** When a list/grid has no items (or filtering produces zero results), does the page show a helpful NullState explaining why it's empty and what to do next?
- **Status indicators:** Are resource statuses (Enabled/Disabled, Running/Stopped, Healthy/Unhealthy) clearly communicated with appropriate icons and colors?

**Azure-specific signals to check:**
- Breadcrumb reflects current location
- Page title accurately describes what the user is viewing
- Tab selection is visually clear when using PageTabs

---

#### H2: Match Between System and Real World

*The design should speak the users' language. Use words, phrases, and concepts familiar to the user, rather than internal jargon.*

**What to look for:**

- **Labels and terminology:** Are column headers, button labels, and section titles using language an Azure user would expect? For example, "Logic App" not "LA resource", "Resource group" not "RG".
- **Icon meaning:** Do icons match their associated action? A trash icon for delete, a plus for create, a refresh icon for refresh — not arbitrary icon choices.
- **Data formats:** Are dates, sizes, and numbers formatted in standard, human-readable ways? (e.g., "3 days ago" or "Mar 12, 2026", not a raw ISO timestamp)
- **Natural ordering:** Is information organized in a logical order that matches user expectations? (Most important info first, metadata second, actions where you'd expect them)
- **Azure conventions:** Does the page follow Azure Portal naming conventions? (e.g., "Overview" not "Dashboard", "Properties" not "Details", "Activity log" not "Audit trail")

---

#### H3: User Control and Freedom

*Users often perform actions by mistake. They need a clearly marked "emergency exit" to leave unwanted actions without an extended process.*

**What to look for:**

- **Undo/cancel options:** After performing an action, can the user reverse it? Are there Cancel buttons on dialogs and forms?
- **Dialog escape:** Can dialogs be closed via an X button, Escape key, or clicking outside?
- **Selection management:** Can users deselect all items easily? Is there a "Clear all" for filters?
- **Navigation freedom:** Can users navigate back via breadcrumb? Is there a way to return to the list from a detail view?
- **Destructive actions:** Are destructive operations (Delete, Disable) behind a confirmation dialog? Do confirmation dialogs have clear Cancel options?
- **Batch undo:** If the page supports multi-select actions, can users undo batch operations?

---

#### H4: Consistency and Standards

*Users should not have to wonder whether different words, situations, or actions mean the same thing. Follow platform and industry conventions.*

**What to look for:**

- **Internal consistency:** Are similar elements styled the same way throughout the page? (Same button styles, same icon sizes, same spacing patterns)
- **Azure Portal consistency:** Does the page follow the standard Azure Portal layout? (Global header at top, side nav on left, breadcrumb below header, command bar above content, content area filling remaining space)
- **Interaction patterns:** Do similar actions behave the same way? (All "delete" buttons trigger confirmation, all "create" buttons navigate to a create form)
- **Terminology consistency:** Is the same concept always referred to with the same term? (Don't call it "Workflow" in one place and "Logic App" in another unless there's a meaningful distinction)
- **Component consistency:** Are the same Fluent/Storybook components used for the same UI patterns? (All status indicators use the same Badge style, all list pages use DataGrid)
- **Standard command bar order:** Azure Portal convention is typically: primary action (Add/Create) at the left, then secondary actions, then Refresh, with overflow on the right.

---

#### H5: Error Prevention

*Good error messages are important, but the best designs carefully prevent problems from occurring in the first place.*

**What to look for:**

- **Confirmation on destructive actions:** Does clicking "Delete" immediately delete, or ask for confirmation first?
- **Input validation:** Are form inputs validated before submission? Are there constraints (character limits, format hints) that prevent invalid input?
- **Disabled states:** Are actions that can't be performed in the current state properly disabled with tooltips explaining why?
- **Search/filter resilience:** Does the search bar handle empty input, special characters, and very long strings gracefully?
- **Multi-select safety:** If a user selects all items and clicks "Delete", is there a clear warning about the scope of the action?

---

#### H6: Recognition Rather Than Recall

*Minimize the user's memory load by making elements, actions, and options visible.*

**What to look for:**

- **Visible actions:** Are important actions visible in the command bar, or buried in overflow menus? Primary actions should be always visible.
- **Contextual information:** Does the user need to remember information from one part of the page to use another part? (e.g., having to remember a resource name while navigating away)
- **Filter state visibility:** When filters are applied, is it clear which filters are active? Can the user see their filter selections without re-opening the filter panel?
- **Column clarity:** Do DataGrid columns have clear, descriptive headers? Is it obvious what each column represents?
- **Breadcrumb trail:** Does the breadcrumb show the full navigation path so the user knows where they are without remembering?
- **Tooltips:** Do icons and abbreviated labels have tooltips to explain their meaning?

---

#### H7: Flexibility and Efficiency of Use

*Shortcuts — hidden from novice users — may speed up the interaction for expert users so the design caters to both inexperienced and experienced users.*

**What to look for:**

- **Keyboard navigation:** Can the page be navigated effectively with keyboard only? Tab order, Enter to activate, Escape to dismiss?
- **Bulk operations:** Does the page support multi-select for batch actions? Can power users act on multiple items at once?
- **Search/filter speed:** Is there a search bar or filter bar for quickly finding items in large lists?
- **Sorting:** Can DataGrid columns be sorted? Is the current sort direction indicated?
- **Column customization:** Can users show/hide columns to focus on the data they care about?
- **Quick actions:** Are there row-level quick actions (context menu, inline buttons) for common operations?
- **View options:** Does the page offer different view modes (list, card, compact) for different user preferences?

---

#### H8: Aesthetic and Minimalist Design

*Interfaces should not contain information that is irrelevant or rarely needed. Every extra unit of information competes with relevant information.*

**What to look for:**

- **Information density:** Is the page showing the right amount of information? Not too sparse (wasting space) and not too dense (overwhelming)?
- **Visual hierarchy:** Is there a clear visual hierarchy guiding the eye? (Title → command bar → content → details) Or does everything compete for attention?
- **Whitespace:** Is whitespace used intentionally to group related elements and separate unrelated ones?
- **Decorative elements:** Are there decorative elements (borders, backgrounds, icons) that don't serve a functional purpose?
- **Content priority:** Is the most important information prominently displayed? Are secondary details demoted or hidden behind expandable sections?
- **Column relevance:** In DataGrids, are all visible columns relevant to the primary task? Would some be better as optional/hidden by default?

---

#### H9: Help Users Recognize, Diagnose, and Recover from Errors

*Error messages should be expressed in plain language, precisely indicate the problem, and constructively suggest a solution.*

**What to look for:**

- **Error states in code:** Does the page handle error scenarios? (API failures, missing data, invalid states) Check the `.tsx` source for error handling.
- **Error message quality:** Are error messages in plain, user-friendly language? Or do they show raw error codes, stack traces, or jargon?
- **Recovery paths:** When an error occurs, does the page suggest what the user can do? (Retry, contact support, check permissions)
- **Inline validation:** Do form fields show specific error messages next to the offending field, rather than a generic error at the top?
- **MessageBar usage:** Are errors displayed using Fluent MessageBar components with appropriate intent (error, warning, info)?

---

#### H10: Help and Documentation

*It's best if the system doesn't need additional explanation. However, it may be necessary to provide documentation to help users understand how to complete their tasks.*

**What to look for:**

- **Self-explanatory UI:** Can a new Azure user understand the page without reading documentation?
- **Learn more links:** Are there "Learn more" links for complex features or unfamiliar concepts?
- **Onboarding:** For first-use scenarios, is there any guidance? Empty states with "Get started" messages?
- **Tooltips and info icons:** Are complex fields or settings accompanied by info icons with explanatory tooltips?
- **Accessible labels:** Are all interactive elements properly labeled for screen readers (check the DOM snapshot)?

---

### Step 4: Azure Portal-Specific UX Checks

Beyond Nielsen's heuristics, evaluate these Azure-specific patterns:

| Check | What to verify |
|-------|---------------|
| **Container pattern** | Page uses Azure Container with AzureGlobalHeader as first child |
| **Navigation model** | SideNavigation present with correct items for the resource type |
| **Breadcrumb accuracy** | Breadcrumb reflects realistic Azure hierarchy (Home > Resource Group > Resource) |
| **Command bar placement** | Command bar sits between breadcrumb/header and content area |
| **Resource list conventions** | List pages show Name, Type, Status, Resource Group, Location columns at minimum |
| **Responsive behavior** | Page handles narrow viewports without breaking layout |
| **Theme compatibility** | Page works in both light and dark themes (if theme toggle available) |

### Step 5: Produce the Report

Generate a structured report with the following format:

```
# Heuristic Review Report

## Summary
[2-3 sentence overall assessment — is this page in good shape, or are there significant UX concerns?]

## Severity Scale
- 🔴 **Critical** — Breaks core usability; users will get stuck, lose data, or misunderstand the UI
- 🟠 **Major** — Significant friction; users can work around it but shouldn't have to
- 🟡 **Minor** — Small polish issues; noticeable but not blocking
- 🟢 **Good** — Heuristic is well-satisfied (listed briefly for completeness)

## Findings

### H1: Visibility of System Status — [🔴/🟠/🟡/🟢]
[Specific findings with references to what was observed in the screenshot and/or code]
**Recommendation:** [Concrete fix]

### H2: Match Between System and Real World — [🔴/🟠/🟡/🟢]
...

[Continue for all 10 heuristics]

### Azure Portal Conventions — [🔴/🟠/🟡/🟢]
[Azure-specific findings]

## Priority Action List
1. [Most critical fix first — reference the heuristic]
2. [Next most critical]
3. ...

## Scores
| Heuristic | Rating |
|-----------|--------|
| H1: Visibility of System Status | 🟢/🟡/🟠/🔴 |
| H2: Match Between System and Real World | ... |
| ... | ... |
| Azure Portal Conventions | ... |
```

### Severity Guidelines

Use these to calibrate your ratings:

- **🔴 Critical**: The page has no loading state and shows blank content while data loads. Destructive actions have no confirmation. Users cannot tell if an action succeeded or failed. Core navigation is broken.
- **🟠 Major**: Important actions are hidden in overflow menus. Filter state isn't visible. No empty state when filtering to zero results. Inconsistent terminology for the same concept. Error messages show technical jargon.
- **🟡 Minor**: Tooltips missing on icon-only buttons. Sort direction not visually indicated. Slightly inconsistent spacing in one area. A "Learn more" link would be helpful for a complex feature.
- **🟢 Good**: The heuristic is well-satisfied. Mention briefly what's working well — positive feedback helps identify patterns to replicate.

### Important Guidance

- **Be specific, not generic.** Don't say "could improve error handling." Say "The Delete button at line 142 dispatches the action with no confirmation dialog and no success/failure feedback — add a Dialog before the action and a MessageBar after."
- **Reference what you see.** Point to specific elements in the screenshot, specific lines in the code, or specific DOM nodes from the snapshot.
- **Prioritize ruthlessly.** A page might have 20 minor quibbles, but if there are 2 critical issues, lead with those. Users get the most value from knowing the biggest problems first.
- **Consider the prototype context.** These are playground experiments, not production apps. Don't flag the absence of real API integration as a usability issue — but do flag the absence of loading/error states that would exist in a real version.
- **Compare against Azure Portal patterns.** The gold standard is the real Azure Portal. If this page deviates from established Portal patterns (command bar position, side nav behavior, breadcrumb format), flag it — users expect consistency with the rest of the Portal.
