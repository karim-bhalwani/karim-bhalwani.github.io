---
title: "The Core Resists Redesign. The Edge Doesn't."
section: "Research"
date: 2026-09-18 09:00:00 -0400
read-time: "18 min read"
reading_time: 18
author: "Karim Bhalwani"
description: "You cannot redesign an organization by editing it in place. The people and systems running it have every reason to protect its current shape. The alternative is building small, AI-native teams outside the org chart, then earning your way back in."
excerpt: "You cannot redesign an organization by editing it in place. The people and systems running it have every reason to protect its current shape. The alternative is building small, AI-native teams outside the org chart, then earning your way back in."
topic-hub: "multi-agent-orchestration"
topics: [multi-agent-orchestration, agent-harness, data-systems]
tags: [Org Adaptation, Multi-Agent Fleets, AI Governance, Production Systems, Agent Harness, AI-Native Operations, Labs Pipeline]
featured: true
hero_image: "/assets/core-resists-redesign/hero-main.webp"
revision_note: "Revised version incorporating field evidence from AI-native operators and labs-pipeline practitioners. Original at 2026-09-18-the-core-resists-redesign.md"
---

![The Core Resists Redesign](/assets/core-resists-redesign/hero-main.webp)

You cannot make an organization AI-native by editing it in place. You can bolt AI onto existing processes. You can watch the bolt-on plateau. But the transformation everyone promised will not arrive this way.

Most enterprise AI work today is enablement, not transformation. Take a process built for people, hand the people a copilot. It helps. Everyone reports moving faster. But the process underneath does not change. Same handoffs, same approval chains, same assumption that a human sits in the loop at every step deciding what happens next. The old machine runs louder. It is not a new machine.

The difference between enablement and transformation becomes visible when you compare how most companies use AI (faster emails, generated code, summarized meetings, automated support tickets) with what happens at genuinely AI-native companies. Field notes from inside one such company, now past 500M in ARR and approaching 500 employees, describe something qualitatively different: not better tooling layered on the same organizational model, but the org itself changing shape. Jobs, decision rights, information flow, and even what it means to be good at your work all shifted based on the assumption that AI is part of everything. That is a different project than handing everyone a copilot and calling it transformation.

The numbers confirm how wide the gap between intent and execution actually is. Deloitte's 2026 survey of 501 tech leaders found only 15% of organizations have scaled a multi-agent system, despite roughly half claiming a clear operating-model vision. McKinsey lands in the same place from a different angle: 62% of organizations are experimenting with or piloting AI agents, but no more than 10% have reached meaningful scale in any given business function. That is not a model-capability gap. It is a design gap, and design gaps do not close because the tool got better.

---

## Why the core resists

Large organizations are not badly managed. They are optimized for a different goal than transformation, and that goal actively works against what AI-native design requires.

Consider what gets a process owner promoted. It is not "I redesigned my function and shrank my own team." It is "I ran this reliably, on budget, with no surprises." Ask that same person to rebuild their function around agents that might make their headcount smaller, and you are asking them to work against their own interest. That is not a character flaw. It is what the incentives point at.

The inverse of this pattern exists at AI-native companies where the incentive structure was built differently from the start. At one such company, new hires routinely try to automate chunks of their own roles and get excited about it, because the implicit contract is clear: automate what you can so you can go figure out what your job should become next. Nobody is automating themselves into unemployment; they are automating themselves into higher-leverage work. But that contract only holds because the incentive structure was designed for it. In a traditional org, where headcount is political currency and role boundaries are defended territory, the same behavior gets punished. The incentive structure actively works against the very thing AI-native design requires people to do.

Then there is the compliance problem, which is quieter and arguably worse. The moment a project has "AI" attached to it, it gets routed through the same review as a full production launch, typically a standing council spanning security, legal, privacy, compliance, data governance, enterprise architecture, and a business unit representative. Each function is protecting something real. But getting five or six people with genuinely different priorities aligned on a two-week prototype is its own project, separate from the prototype itself. One governance benchmark found 56% of enterprises take six to eighteen months to move an AI project from intake into production, purely the internal approval pipeline, before any initiative gets built or even tested. Separately, while an employee can start using a new AI tool in under two minutes, the security review to formally sanction that same tool can take eleven weeks.

Gartner is right that ungoverned agent deployment is a genuine cause of failure. But when a rough idea has to survive the same approval process as a finished system before anyone knows if it works, most good ideas die of overhead, not of being bad.

Put these two forces together, incentives protecting the status quo and review processes taxing new ideas at full price, and the outcome is predictable. Transformation attempted inside a live function gets killed by review, starved by whoever's turf it threatens, or watered down until it is just another dashboard. This is close to universal, which is exactly why treating it as a culture problem fixable with a better memo from the C-suite does not work.

If an organization cannot redesign itself while running, the redesign has to happen somewhere structurally separate.

---

## The alternative architecture: Edge teams

The model that works is what I call **edge teams**: small, structurally independent squads of three to five people, sitting outside the normal corporate hierarchy, paired with a fleet of AI agents doing most of the execution work. Give them one specific business function. Give them access to data that does not force them into a multi-month governance queue before they have built anything. Give them a real mandate: if we were building this function today, assuming agents are the default tool, what would it actually look like?

**On data access**, start on synthetic or sandboxed data while the team is still figuring out the shape of the workflow. That is the phase where waiting on data governance kills momentum for no good reason. But before anyone calls the thing proven, graduate to scoped, read-first access to live systems, the way a software team promotes code from a local environment to staging before it reaches production. If the team never makes that jump, you have built something optimized for a fictional dataset, and you will not find out how fictional until it is already live.

This is not hypothetical. Contact centers are the clearest proof. The organizations that moved fastest did not try to convert their existing call center in place. They stood up a separate, AI-native operation and ran it alongside the old one until it proved itself, then moved volume over. NTT DATA reports real deployments seeing total cost of ownership drop by up to 60%, and Gartner projects agentic AI will resolve 80% of common customer service issues autonomously by 2029, cutting operational costs by around 30%. That is not incremental. That is a different operating curve, and it came from building outside, not editing inside.

Inside each team, the shift in how the human core operates is worth being explicit about, because it is a different job than what "human in the loop" usually means. [In the loop](/writing/2026-04-26-building-the-control-layer/) means a person checks or approves each step before the next one happens. That is exactly the assumption baked into most of today's workflows, and exactly why the old process cannot just be handed to agents without redesign. [Above the loop](/writing/2026-06-14-human-ceiling/) means something else: the human sets the goal, defines what a good outcome looks like, and steps in only where judgment genuinely cannot be delegated, while the agents run the steps in between without a person rubber-stamping each one.

McKinsey's research on the agentic organization describes this directly. Not a single assistant bolted onto a workflow, but small groups of specialized agents, each handling one piece of a process, with humans positioned above the loop to steer. [The value migrates](/writing/2026-04-03-code-got-cheap/) from doing the work to deciding what "better" means for this function, and handling the calls the agents genuinely cannot make.

---

## What the edge actually looks like from inside

The structural argument for edge teams is clean on paper. What it actually feels like to work inside one is messier, and the messiness is worth understanding because it determines whether these teams survive long enough to prove anything.

Field notes from inside AI-native companies that have scaled past the startup phase reveal three things that look like organizational defects from the outside but turn out to be load-bearing features.

### Flat structure and the death of the title ladder

One AI-native company at scale runs on just three title levels: individual contributors (ICs), Leads, and Heads. Nothing more granular. The reasoning is practical, not ideological. When a company grows fast enough, a Director today might have the scope of a Manager next year purely because the company got bigger. Granular titles turn that into a demotion conversation nobody wants to have.

But flattening titles does more than avoid awkward HR conversations. It removes the infrastructure that most organizations use to gate information. In a typical enterprise, a promotion unlocks new meetings, new Slack channels, new decision threads, access to information that was apparently too sensitive 24 hours earlier. In a flat AI-native org, this inverts: nearly all channels are public, people opt themselves into conversations, and information does not travel exclusively up and down a management chain.

This maps directly onto the edge team design. An edge team that has to route every insight through a reporting chain before anyone can act on it is just a miniature version of the hierarchy it was built to escape. The flatness is not a cultural preference. It is a structural requirement for the speed these teams need.

### The blurriness is a feature (until it is not)

Roles in these environments are deliberately blurry. People jump into work that is not technically theirs. They start projects, build things, fix things, occasionally duplicate effort in different directions. The cost is real: ownership collisions happen constantly, and the experience of discovering that someone else has already taken your project in a different direction is disorienting every time.

A useful lens for understanding when this blurriness is productive and when it is just chaos comes from how effective edge teams pair two modes of work: the "pirate," who runs dozens of messy experiments in parallel and throws most of them away, and the "architect," who takes whatever survives and shapes it into something extensible. The key insight is that these two modes need to coexist on the same team, not live in separate phases or behind separate approval gates. That is what lets small teams move at research speed without drowning in their own output.

The failure mode is equally clear: high agency becomes a flattering label for duplicated work, unclear accountability, or someone trampling on work already in progress. The implication for enterprise edge teams is that blurry roles require either enough trust that people resolve collisions informally, or enough structure that collisions are at least visible. What they cannot survive is a management layer that responds to every collision by drawing a boundary, because the boundaries are what killed the last attempt at transformation.

### Senior ICs as the default, not the exception

One of the strongest signals from AI-native companies at scale is that very senior people, people who previously managed large teams, are working happily as individual contributors. Going back to IC does not carry the stigma of having stalled out.

This is not just a morale story. It is a structural insight about what AI does to leverage. When one highly capable person can research, build, analyze, write, prototype, launch, and iterate using AI tools, the traditional reason for building a management layer underneath them weakens. They no longer need a team to execute their vision; they need good judgment and good tools. Research suggests that 71% of people, including managers, want to spend at least half their time on IC work. The AI-native org simply stops fighting that preference.

For edge teams, the implication is that the right staffing model is a small number of senior ICs with high judgment, not a manager plus a team of juniors following a plan. The edge team's job is to make calls the agents cannot make, not to manage a headcount.

---

## The pipeline: How the edge earns its way in

The edge team model solves the structural isolation problem: how to do AI-native work without being killed by the core's antibodies. But isolation creates its own problem. If edge teams build great things that never make it back into the main operation, you have an innovation theater, not a transformation engine.

The clearest model I have seen for solving this separates exploration from exploitation. Run many experiments in parallel, expect to throw away 90% of it, and push the surviving 10% through a staged pipeline toward the product team.

### Why separation works now when it did not before

A single person on the team can now go explore what a new model makes possible, build a working demo over a weekend, and come back with something concrete. The coordination overhead that used to make small labs teams impractical, needing designers, engineers, and PMs to produce even a prototype, largely collapses.

The Anthropic example is instructive. Claude Code, MCP, Skills, and Claude Design all came from a small group inside Anthropic experimenting in an edge-style structure. Thousands of experiments never shipped. The ones that worked earned progressively more investment. Codex at OpenAI follows the same pattern: a small team working outside the main app, trying different form factors for the future of coding, eventually shipping something that grew fast enough to merge into and become the foundation of the main product.

### The pipeline stages

A well-run research pipeline has clear stages, each with its own success criteria:

1. **Experiments.** High volume, low commitment. Most fail. The metric is not "did it work" but "did we learn what is now possible." When a new model drops, team maps what changed.

2. **Internal use.** The first real filter is whether other people on the team start using the thing voluntarily. This is a proxy for genuine value without requiring customer exposure. That progression from hack to measured internal tool is the signal that something is ready for the next stage.

3. **Early customer exposure.** Only after internal adoption proves the thing is useful does it go in front of external users, and even then through an early adopter program, not a general release.

4. **Product integration.** The product team adopts the capability and integrates it into the roadmap. The labs team built it; the product team scales it.

### Decision criteria that matter

The criteria for moving an idea through the pipeline are deliberately simple:

- **Are people using it and coming back?** Usage over time, not initial excitement. Novelty wears off; sustained use does not lie.
- **Is it 10x better than what currently exists?** New feels exciting. A month later, is it actually better? Time is the filter.
- **Is it affordable at scale?** A demo that works at lab volume but costs $50 per invocation in production is not a product.

The pipeline should be reviewed weekly in an all-hands. Every experiment's status is visible. This gives the product team advance notice of what might be coming without requiring them to do their own frontier exploration, which is exactly the distraction the labs structure was designed to prevent.

### Making the 90% that fails still useful

Even the experiments that never make it into the product are not wasted. They become external content (people want to see what was tried and what did not work), they feed early adopter programs, and they keep the product team's understanding of model capabilities current. The edge team is not just a feature factory. It is the organization's sensing apparatus for a frontier that moves every few weeks.

---

## Agents as coworkers: The org chart nobody planned

One of the patterns that emerges from both the edge team model and the experience of AI-native companies at scale is that AI agents stop being tools and start occupying organizational roles that used to belong to people. The org has to figure out what that means.

At one AI-native company, people now interact with AI agents almost as much as they interact with humans during a normal workday. The company runs marketing agents, analytics agents, codebase agents, a general Company Brain, and swarms of GitHub agents that review every PR. To manage quality, they created a role called an "agent parent": the human responsible for the agent's output quality. The parent teaches the agent, updates it, corrects it when it drifts, and makes sure it stays useful. The parent is typically the person who already holds the relevant domain knowledge and would otherwise be answering the same questions repeatedly for the rest of the company.

This maps onto a pattern that enterprise edge teams will encounter immediately. Once you build an agent that handles customer verification, fraud detection, or document summarization, someone has to own its quality the way a manager owns a team member's output. Agent stewardship is not in any HR system. It is not a formal title. It is an emergent job that shows up the moment agents start doing real work, and ignoring it means quality degrades silently until a customer notices.

The organizational implication is that edge teams need to plan for agent stewardship as a first-class concern, not an afterthought. The human headcount on an edge team may be three to five people, but the effective team, humans plus agents, may be considerably larger. The humans' primary job shifts toward the judgment calls the agents cannot make and the quality oversight the agents require.

---

## What happens to management

The edge team model does not just relocate work. It redefines what management means.

Most of what traditional management does, distribute information, coordinate work, approve decisions, assign ownership, becomes less necessary when the org structure is flat, information is public, and execution speed makes waiting for approval more expensive than occasionally being wrong. In AI-native environments, management has shifted toward creating context, raising the quality bar, developing people, and keeping highly autonomous humans pointed in roughly the same direction.

The deeper observation is that much of what organizations historically called "management" may have actually been the work required to make information and decisions travel through a hierarchy. When the hierarchy flattens and agents handle information distribution, that work disappears. What remains is pure judgment: what should we build, what does good look like, when is something actually done, and where should we intervene. That is a harder job than managing a process. It requires taste, the ability to know whether something is good enough in a domain where there is no checklist and no metric that answers the question for you.

This has direct implications for how edge teams are led. The edge team lead is not a project manager tracking tasks through a sprint board. They are the person with the best judgment about what the function should become, the person who can look at an agent's output and know whether it is good enough, and the person who decides when an experiment has learned enough to move to the next stage. That is a fundamentally different skill set than what most organizations select and train managers for.

---

## The cost of speed

The case for edge teams is strong enough that it is worth being honest about what it costs, because the cost is real and pretending it is not will kill these teams faster than any political resistance.

Accounts from inside AI-native companies are unflinching on this point. The pace is relentless. A one-week vacation can leave you feeling like you are re-onboarding into a totally different company because everything moved while you were gone. The organization is in a constant state of reorg, not because leadership is confused, but because the structure that was right six months ago probably should not be the structure that is right today. Teams change, responsibilities move, new teams appear, old ones disappear. This is the natural consequence of operating at the speed the frontier demands. It is also exhausting, and it is not for everybody.

For enterprise edge teams, this creates a selection problem. The people who thrive on these teams are high-agency generalists who see something that needs to happen and chase after it without waiting for a plan. Call them cowboys. But as a company scales, it also needs farmers, people who put down roots and build reliable, predictable systems. The tension also shows up as pirates-versus-architects: the pirate's job is divergent exploration, the architect's job is convergent refinement. Both are necessary. Neither works without the other. The skill is pairing them, not choosing one. Getting the ratio wrong in either direction breaks the team.

---

## Sell it to the core, do not just outflank it

Everything above about incentives is true, and also incomplete on its own. If the edge team's posture toward the core is "we are building around you because you will block us," that posture is exactly what gets edge teams politically strangled. Nobody cooperates with something built to make them obsolete.

The version that survives treats the edge team like an internal vendor. Its pitch to the function it eventually replaces is not "we are going to do your job better." It is "you have this process, what is your actual pain point? Let us fix that specific thing." That is a different conversation. It is an offer, not an ambush, and one the function can accept, push back on, or ignore the way you would treat any vendor showing up with a proposal.

The structural independence does not change. The edge team still operates outside the function's chain of command, builds on its own timeline, skips the full production review while prototyping. What changes is the target. It builds toward a problem the function already knows it has, not toward proving the function unnecessary. An edge team that has shipped a few things that visibly made someone else's week easier has an easier time getting the next function to say yes. A track record as a vendor worth working with, not a rumor about a team trying to replace people. Work migrates because the receiving team wants it, not because it was mandated from three levels up.

The labs pipeline model adds a specific mechanism for reducing handoff friction: weekly visibility into what the labs team is building, what stage each experiment is at, and what the decision criteria are. When the core function can see what is coming, the eventual handoff is not a surprise. It is an expected event that people have had time to prepare for. The team is progressively demonstrating value until adoption becomes the obvious move, not springing a finished replacement on a function that did not know it was being replaced.

---

## From systems to platforms: Composable capabilities

If each edge team produces one finished system for one function, you have solved one problem and you are starting from zero on the next. That is not a model. That is a lucky outcome.

What makes it a model is that these teams build **reusable capabilities**, not monoliths. A fraud-detection agent. A customer-verification workflow. A routing rule. Pieces that get shared across the organization instead of staying locked inside the team that built them. If one team has already built and cleared a fraud-detection capability and a verification workflow, and another team needs both plus one new piece, the second team only builds the new piece. Everything else comes off the shelf, already approved.

A handful of these capabilities show up needing the same shape everywhere:

- **Call and document summarization.** Any LOB that talks to customers or processes legal, medical, or policy documents needs a version of "read this, extract what matters, produce a clean summary."
- **Internal knowledge.** HR needs it for policy questions, IT for troubleshooting, sales for product specs. Same retrieval-plus-citation pattern underneath.
- **[PII and PHI redaction](/writing/2026-01-17-context-matters-redacting-health-records/).** Anywhere a document moves between systems, or between a person and a model, something has to strip sensitive details before content goes where it should not. Build that once with jurisdiction-specific rules baked in, and any LOB pulls from the same certified capability.

The pattern across all of these: each is a horizontal capability many LOBs need, not a business-specific one-off. Build them the way you would build shared infrastructure, a small number of well-governed AI services sitting underneath the enterprise that any edge team can call instead of building from scratch.

Organize this as **one edge team per line of business**, not a generic innovation team floating above the company. A team tied to a specific LOB has a real business owner, a real functional problem, and a real customer for its work. But teams organized by LOB still have to coordinate. The non-negotiable habit is **checking before building**: into the capability registry, or straight to another LOB's edge team, asking what already exists. Has claims processing already solved customer verification? Has retail banking already built a fraud-detection capability this team needs? Reuse avoids a duplicate build and a duplicate compliance review.

That coordination does not happen automatically just because a registry exists. Someone has to own keeping it current and searchable, and someone has to make shopping-before-building a real habit under deadline pressure. When it works, the payoff compounds across the whole portfolio. Each LOB is still solving its own problem on its own timeline, but none of them is starting from zero.

This is where [governance stops being the enemy of speed](/writing/2026-04-26-building-the-control-layer/) and starts compounding advantage. Right now, every new AI project pays full compliance and security review price, even when it reuses logic already reviewed elsewhere. Gartner has documented this failure mode in platform teams: when governance gets implemented as an approval queue instead of infrastructure, cycle times stretch from days into months, and people start finding workarounds. That is worse for governance than the slow process was trying to prevent.

The fix is what platform engineers call the **golden path**: build the compliant option so it is also the easy option. A capability gets reviewed once, earns an internal seal, and anyone can pull it into a new solution without re-litigating the same compliance questions from scratch. Access controls, spend limits, data handling, all enforced automatically at the platform layer. You are not removing governance. You are moving it earlier and paying for it once instead of every time.

![Edge Team Structure and Composable Architecture](/assets/core-resists-redesign/edge-to-capabilities.webp)

---

## Break it before it ships

Every AI system deployed will eventually get pushed past what it can reliably handle. That is not a risk to manage down to zero. It is a guarantee. The only question is where the ceiling gets discovered.

If it surfaces in production against a real customer, that is an incident. Someone is writing a postmortem and probably apologizing to someone. If it surfaces inside the edge team's own sandbox, on purpose, before anything ships, that is just a Tuesday. Same failure, completely different cost.

The edge team's mandate should include actively trying to break what it builds, pushing volume, edge cases, and adversarial inputs until something gives, then watching how it fails and how it recovers. That produces a different kind of learning than a risk-assessment meeting. A meeting speculates about where an agent might go wrong. Actually watching it go wrong tells you the real ceiling.

This gives capability certification teeth. A capability earning its internal seal should not just mean "it worked in testing." It should mean someone deliberately tried to break it, and it survived, or the team fixed what did not. That is a meaningfully higher bar than most compliance review applies, and the edge team can clear it faster because they are doing the breaking on their own schedule instead of waiting for someone else to find the failure for them.

The labs pipeline model reinforces this naturally. Each stage of the pipeline, from lab experiment to internal use to early customers, represents a progressively higher bar. Testing whether people come back after the novelty wears off filters for excitement bias. Requiring a 10x improvement over what already exists filters for incrementalism dressed up as innovation. Checking whether it can run at production economics filters for demos that cannot survive real volume. Each stage is a different kind of stress test, and the pipeline structure ensures the breaking happens before the scaling.

![Adversarial Sandbox and Failure Testing Loop](/assets/core-resists-redesign/adversarial-break-loop.webp)

---

## The numbers, in one place

The data points woven through this analysis converge on a single conclusion: the constraint is organizational design, not model capability.

| Research Benchmark & Source | Quantitative Metric / Finding | Core Systems Implication |
| :--- | :--- | :--- |
| **Gartner (2025 AI Survey)** | **>40% cancellation rate** for agentic AI projects by end of 2027 | Failure driven by escalating cost and missing risk controls, not model smarts. |
| **Gartner (2026 MAS Inquiries)** | **17% enterprise deployment**, despite **1,445% surge** in inquiries | Widest adoption-intent gap recorded; organizations want agents but lack operating models. |
| **Deloitte (2026 Tech Leader Survey)** | Only **15% of enterprises** scaled multi-agent systems to production | Scaling requires architectural redesign, not tool enablement. |
| **McKinsey (2026 Enterprise Pilot Data)** | **62% piloting agents**, but **<10% reaching scale** in any business unit | Incremental pilots fail when bolted onto existing human approval loops. |
| **Gartner (2026 Workforce Outlook)** | **~80% of software orgs** shifting to AI-assisted "tiny teams" by 2030 | Small cross-functional edge teams replace monolithic departmental sprint structures. |
| **Anthropic Economic Index** | AI task execution split: **57% augmentation vs. 43% automation** | Work remains trapped human-in-the-loop until workflows are re-architected above-the-loop. |
| **IC Preference Research** | **71% of people** (including managers) want ≥50% IC time | The management-track default is fighting the workforce's actual preference. |

---

## The vendor objection

Why not buy a comprehensive agentic AI suite from a major vendor and skip the internal building?

A purchased platform, however good, still gets deployed inside your existing structure. Same reporting lines, same functional boundaries, same approval chains. It makes those boundaries move faster. It does not redraw them, and redrawing them is the actual point.

There is a competitive problem underneath. If you and your closest competitor both buy the same vendor's agent catalog, neither gets ahead. You have both purchased the identical cost reduction. [Real advantage comes from proprietary process knowledge](/writing/2026-07-19-stop-renting-the-intelligence/) that builds up inside your own operations, and that only comes from your own people doing the work on your own workflows. You cannot buy that off a shelf, by definition. And when one vendor supplies your orchestration layer, governance tooling, and core systems, your ability to evolve is tied to their roadmap, not yours.

This does not argue against using vendor tools. Edge teams should use the best available models and infrastructure instead of reinventing everything. The distinction is between vendor tools as components inside a structure you control, versus a vendor's entire operating model standing in for actually redesigning your own.

---

## Where this lands

The organizations ahead in five years will not be the ones with the best models. At this point basically everyone has access to good models. They will be the ones that figured out early that adding AI to an existing process and becoming genuinely AI-native are two different projects, and that you cannot do the second by editing the first in place.

The experience of AI-native companies at scale demonstrates what the destination looks like from inside: flat structures, blurry roles, senior ICs as the default, agents occupying real organizational roles with human stewards, judgment as the scarcest resource, and a pace that is both exhilarating and exhausting. The labs pipeline model demonstrates the mechanism for getting there: structured experimentation, staged handoffs, clear criteria, and the discipline to throw away 90% of what you build so the 10% that survives is genuinely better.

But the critical lesson is that none of these individual pieces work in isolation. Fewer meetings without transparent information systems means nobody knows what is going on. Autonomy without shared direction means everyone runs fast in different directions. Flat titles without a culture that already distributes access means the old status hierarchy just goes underground. These practices work as a system, or they do not work at all.

The harder part is not the architecture. Small teams, reusable capabilities, governance done once and shared, labs pipelines with clear stages. None of that is a particularly novel idea on its own. The harder part is the discipline. Letting these teams actually operate independently instead of quietly pulling them back under normal reporting the first time they threaten someone's turf. Treating most individual teams failing as the normal cost of running a real portfolio, not proof the approach was wrong. Keeping a sponsor in the room long enough for the capability library to actually start compounding, which takes longer than most executives are comfortable waiting. And accepting that the cost of speed, the exhaustion, the blurriness, the constant reorg, is not a bug to be fixed but a price to be managed.

That discipline, not the technology, is what separates the companies that get to AI-native from the ones still running a faster version of the same old process five years from now.

---

## Resources

- **McKinsey Agentic Organization**: [The agentic organization: A new operating model for AI](https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/the-agentic-organization-contours-of-the-next-paradigm-for-the-ai-era)
- **McKinsey Agent Scaling**: [Report shows AI interest but slow scaling](https://itbrief.co.uk/story/mckinsey-report-shows-ai-interest-but-slow-scaling) (IT Brief)
- **Deloitte Tech Leaders Survey**: [Agentic AI Years Away for Most Enterprises](https://www.ciodive.com/news/agentic-ai-years-away-enterprises/827737/) (CIO Dive)
- **Gartner Project Cancellation Forecast**: [Over 40% of Agentic AI Projects Will Be Canceled by End of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- **Gartner Agentic Hype Cycle**: [5 Hard Truths from the First-Ever Agentic AI Hype Cycle](https://tray.ai/blog/gartner-agentic-ai-hype-cycle-2026/) (Tray.ai)
- **Gartner Software Engineering 2030**: [Future of Software Engineering 2030: AI-Native Tiny Teams](https://www.gartner.com/en/documents/7530885)
- **Anthropic Economic Index**: [The Anthropic Economic Index](https://www.anthropic.com/research/the-anthropic-economic-index)
- **NTT DATA Contact Center Outcomes**: [Agentic AI Use Cases and Cost Outcomes](https://nj-resources.nojitter.com/free/w_defa9660) (No Jitter)
- **Gartner Contact Center Projections**: [Agentic AI for Contact Centers](https://www.avaya.com/en/insights/agentic-ai-for-contact-centers/) (Avaya)
- **AI-Native Company Field Notes**: [What it's like to work at an AI-native company](https://www.elenaverna.com/p/what-its-like-to-work-at-an-ai-native) (Elena's Growth Scoop, Sep 2026)
- **Labs Pipeline Framework**: [How to build products on a moving frontier](https://danshipper.com/) (Every / Dan Shipper, Sep 2026)
- **Related research & posts**: [The Agents Work. The Organization Does Not.](/writing/2026-03-13-the-agents-work-the-organization-does-not/) · [Three People, Ten Agents, Zero Sprints](/writing/2026-03-19-three-people-ten-agents-zero-sprints/) · [Beyond the Million-Token Window](/research/2026-06-28-beyond-million-token-window/)
