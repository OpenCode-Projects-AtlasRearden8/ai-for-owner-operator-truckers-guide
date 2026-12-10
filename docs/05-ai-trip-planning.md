# AI-assisted trip planning without leaking data

AI tools can be genuinely helpful for trip planning. They can help you think through routes, fuel stops, weather questions, and paperwork checklists. They can also be confidently wrong, and they can leak information if you paste the wrong thing into the wrong tool. This chapter shows a safe, practical way to use AI as a planning assistant.

> **The rule:** use AI to prepare and explain, not to decide. Verify anything safety-critical, legal, or financial against an official source.

## What AI is good at

AI is useful for tasks where a first draft saves time and a human reviews the result:

- Brainstorming questions to ask a broker or shipper.
- Turning a messy list of notes into a checklist.
- Explaining a confusing term in plain English.
- Drafting a message to a broker about detention or a rate change.
- Summarizing a long document you already have.
- Suggesting a starting point for a route or a fuel plan that you then verify.
- Helping you organize receipts or categorize expenses.

## What AI is bad at

AI can be wrong in ways that sound confident. It is a poor choice for:

- Current fuel prices, tax rates, or IFTA rules.
- Bridge heights, weight limits, or road closures.
- Hours-of-service interpretations that depend on your exact situation.
- Legal advice about a contract.
- Tax advice about a deduction.
- Anything where a mistake could hurt someone or cost you your authority.

For those, use official sources or a professional. The [verifying rules](07-verifying-rules.md) chapter shows where to look.

## Privacy first: what never to paste

Before you type anything into a public AI tool, assume it could be stored, reviewed, or used to train a model. Even tools with privacy settings can change their terms. A safe rule is to never paste:

- Customer or shipper names and addresses.
- Pickup and delivery addresses.
- Driver license, passport, or Social Security numbers.
- Bank account, routing, or card numbers.
- Broker or carrier account credentials.
- Medical information.
- Anything covered by a confidentiality agreement.
- Photos of documents with personal data visible.

If you need help with a real document, redact it first. Replace names with "Broker A," addresses with "Pickup City," and account numbers with "XXXX." The AI can still help with the structure and the questions without seeing the sensitive details.

## A safe trip-planning workflow

Here is a workflow that gets useful help without handing over your business.

### Step 1: Define the question without private data

Bad prompt: "Plan a route from Acme Cold Storage, 1234 Main St, Joliet, IL to blah blah, and tell me the fuel stops."

Safer prompt: "I am planning a dry van trip from northern Illinois to central Ohio, about 350 miles, with a 53-foot trailer. What categories of things should I check before I commit to a route? Give me a checklist, not specific road directions."

The safer prompt gets you a useful framework. You fill in the specifics using official tools.

### Step 2: Ask for a checklist, not a verdict

AI is at its best when it helps you think. Ask for "what should I check?" rather than "what should I do?" A checklist keeps you in control.

### Step 3: Verify with official sources

Take the checklist and check the safety-critical items against official sources: state DOT 511 systems, FMCSA guidance, your ELD, your routing software, and the broker's written instructions. The AI gives you the questions; the official source gives you the answer.

### Step 4: Keep a record

Save the prompt and the useful output in your trip folder. If the plan changes, you have a record of what you considered. Do not treat the AI output as an official document.

## Prompt templates you can copy

These prompts are written to avoid private data. Replace bracketed parts with general descriptions, not exact addresses or names.

### Prompt: pre-trip planning checklist

> I am an owner-operator with a [dry van / reefer / flatbed] and a [53-foot / other] trailer. I am planning a trip of about [number] miles from [region] to [region]. Give me a plain-English checklist of things to verify before I accept the load. Include route restrictions, weather, fuel planning, paperwork, and hours-of-service considerations. Do not give me exact turn-by-turn directions. Tell me what to verify and where to verify it.

### Prompt: questions for a broker

> I am reviewing a rate confirmation for a [type] load. List ten plain-English questions I should ask the broker before signing, covering payment, accessorials, detention, cancellation, insurance, and paperwork. Keep the questions short enough to ask on the phone.

### Prompt: explain a clause

> Here is a contract clause with names and numbers removed: "[paste redacted clause]". Explain in plain English what it means and what questions I should ask a transportation attorney about it. Do not tell me whether to sign it.

### Prompt: organize a week of notes

> Here is a list of notes from my week, with locations generalized: [paste notes]. Turn this into a checklist of paperwork I should file and gaps I should investigate. Do not invent details I did not provide.

### Prompt: draft a detention message

> Draft a short, professional email to a broker about a detention claim. The facts are: arrived at [time], checked in at [time], loaded from [time] to [time], left at [time]. The rate confirmation says [detention term]. Ask for the detention pay and offer the documentation. Keep it under 150 words.

## A note on local and private AI

If you want to use AI with more sensitive information, consider a local model that runs on your own computer. Local models can be slower and less capable than the largest cloud models, but the data stays on your machine. For document organization and drafting, a local model may be enough. If you go this route, keep the model updated and understand its limits. It is still not a lawyer or an accountant.

## Using AI for paperwork without the risk

AI can help you build a filing system, draft labels, or create a checklist. It can also help you write a plain-English summary of your own notes. Keep the input general and the output reviewed. For example:

- "Turn this list of expense categories into a folder structure for a one-truck operation."
- "Write a one-page weekly checklist for a driver who wants to close paperwork in fifteen minutes."
- "Explain the difference between a bill of lading and a rate confirmation in plain English."

These are low-risk, high-value uses.

## What to do when the AI is wrong

It will be wrong sometimes. When it is, do not argue with it. Check the official source, correct your notes, and move on. If the error could affect safety or money, treat it as a lesson about where AI belongs in your workflow. The tool is a draft generator, not an authority.

## A simple policy you can tape to the dash

1. No customer names, addresses, account numbers, or ID numbers in a public AI tool.
2. Ask for checklists and explanations, not decisions.
3. Verify safety, legal, and tax items with an official source or a professional.
4. Save useful outputs; they are notes, not documents.
5. If in doubt, redact more.

That policy takes a minute to read and prevents most of the problems people run into.

## The takeaway

AI is a useful planning assistant when you keep it on a short leash. Give it general questions, ask for checklists, verify the important parts, and never paste private data. Used that way, it saves time without taking over decisions that belong to you.

Next: [Maintenance receipts and a simple repair history](06-maintenance-receipts.md).
