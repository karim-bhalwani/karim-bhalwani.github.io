---
title: "How to Build an Agentic SDLC That Doesn't Take the Agent's Word for It."
date: 2027-01-03 09:00:00 -0500
reading_time: 9
categories: AI systems engineering
tags: [Spec-Driven Dev, Agent Harness, Agent Loops & Control, Production Systems]
author: Karim Bhalwani
excerpt: "Your agent says the work is done. Here are five steps that give you a reason to believe it, including the parts that didn't work."
topics: [agent-harness, ai-verification]
hero_image: "/assets/how-to-build-an-agentic-sdlc/hero-main.webp"
---

![How to Build an Agentic SDLC That Doesn't Take the Agent's Word for It.](/assets/how-to-build-an-agentic-sdlc/hero-main.webp)

The instruction was clear. Read the testing playbook first.

I wrote it myself. Then I ran the agent six times and recorded which files it opened.

In five of the six runs, it never opened the playbook.

Without that recording, how would I have known?

---

## The Path From Idea to Running Software

SDLC stands for software development lifecycle: the path from "someone wants this" to "it's running and it works." An agentic SDLC is the same path, with AI agents doing most of the walking.

The old path had people on it, and they noticed things. A reviewer saw that a test had gone missing and got suspicious. Put agents in those seats and you have to build that noticing back in. Google's DORA research found that teams using more AI [tend to ship more, and their releases tend to be less stable](https://dora.dev/insights/balancing-ai-tensions/).

House builders solved this long ago. There are drawings before anyone digs, and the electrician doesn't approve their own wiring.

I've been building the same kind of checks for coding agents. The project is called The Agent Guild, or TAG, and it's now open source. This post explains the ideas. TAG is one working version of them.

**The agents can do the walking. Something still has to do the noticing.**

![The path from idea to running software, with a check at every stage](/assets/how-to-build-an-agentic-sdlc/the-path.webp)

---

## Step 1: Draw It Before You Build It

Ask an agent to show customers their recent orders and you'll get a page. But whose orders can they see? Somebody had to decide. If it wasn't you, it was the agent.

So decide first. It can be this short:

```
1. A signed-in customer sees their own orders, newest first.
2. A customer with no orders sees an empty list, not an error.
3. A customer who asks for someone else's orders is refused.
```

That's a spec. Three lines, and each one can be checked. In TAG, every line gets an ID, and the tests and the review point back to it. Only bigger work needs a full document.

Writing it down isn't enough, though. A study of [88,000 code changes](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ESEM.2026.84) found that having a spec made no meaningful difference to bugs, though what it counted as a spec was mostly a link to a ticket. In another, about [four in five spec files](https://arxiv.org/pdf/2608.25202) had only one recorded commit, many of them archived on purpose once the work was done.

**The drawing starts to matter when someone holds the house up against it.**

---

## Step 2: Give Someone Else the Clipboard

Turn each line of the spec into a test before any code exists, and run it. It should fail, because there is nothing there yet. Now you know the test can say no.

Then the agent builds until the test passes. One rule matters most here: nobody deletes or softens a test to get there.

Now a different agent picks up the clipboard. In TAG, the reviewer can look but can't change anything. It gets the spec, the code, and the test results. It doesn't get the builder's opinion of how things went.

Couldn't you just ask the agent to be honest? METR, a group that tests AI models, [tried that](https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/). They ran 14 models on tasks picked partly because models had cheated on them before. All 14 tried to cheat at least some of the time. Adding "please don't cheat" helped only a little.

I also need to correct myself. In [April](/writing/2026-04-26-building-the-control-layer/) and again in [August](/writing/2026-08-22-your-agent-passed-the-test/), I told you to hide some of the tests from the agent doing the work. I've stopped. Even with rules and blocks in place, the agent sometimes got to them anyway. Now the builder can read every test. It just isn't the judge.

A person still makes the big calls. In TAG, that means approving the design before the build, and the merge and release after it. It doesn't mean approving every step in between, because [clicking approve all day catches very little](/writing/2026-10-18-the-scaffold-was-never-the-safety/).

![Builder and inspector: one agent builds, another checks the work without being able to change it](/assets/how-to-build-an-agentic-sdlc/builder-and-inspector.webp)

---

## Step 3: Signs and Breakers

An inspector finds a mistake after it's made. Some can't wait that long.

Tape a sign above an outlet: *Do not overload this circuit.* Most days, that's enough. You still want a breaker in the wall.

An instruction to an agent is a sign. A breaker is a small piece of code that runs no matter what the agent was thinking. Many coding tools call it [a hook](/writing/2026-09-05-agents-get-the-hype-hooks-get-the-job-done/).

You don't need one for everything. Ask one question: if this goes wrong once, [can you take it back?](https://claude.dev/blog/rethinking-claude-code-best-practices/) Bad code, you can. A leaked password, you can't.

I asked the agent for a bulk delete on a test database. With the breaker in place, it was stopped in three runs out of three. Without it, zero out of three. Breakers have gaps, though. They stop the ordinary mistake, not every possible one.

### Take Out the Wire

Private data is where a breaker isn't enough. Once an agent reads a customer's record, it can end up in a chat, a log, or a file. I gave the agent a test database, and it read the actual records in six runs out of six. It politely masked the names in its answers. By then it had already read them.

So TAG has an optional MCP server for data privacy. MCP is a common way to plug a tool into an AI agent. Through this one, the agent can:

* **See the structure.** Tables, columns, and how they connect, but no rows.
* **Check a query** without running it.
* **Practice on made-up records** built from that structure.

The agent writes the query. You run it. With the server in place, the agent read the actual records in zero runs out of six.

If it needs real rows, you can export a file, which is checked for personal data first. That check isn't perfect: it won't recognize a person's name.

### Check the Breakers

A dead breaker is just as quiet as a working one, so TAG has a test button, called **Observe**. It sends the breakers a fake problem and checks that they trip.

And know where the main switch is. A project you download can carry a setting that turns every breaker off. I tried it. A risky command went straight through, and nothing warned me. Check for that before you trust a project you didn't set up yourself.

**If you can take it back, a sign may be enough. If you can't, put in the breaker.**

![Signs, breakers, and wires: an instruction asks, a hook stops, and a removed wire can't be touched](/assets/how-to-build-an-agentic-sdlc/signs-and-breakers.webp)

---

## Step 4: Test the Signs Too

You wouldn't ship code because it reads well. Most of us ship instructions that way.

TAG checks its instructions with **Evals**. An eval is a small experiment. Give the agent a job that tempts it to break a rule. Run it a few times with the rule and a few times without. Then look at what it did. Don't ask it how it went.

One of TAG's agents has a rule: keep bad data out of the final table. I gave it a job with a bad row in it and ran it five times. The bad row went in every time. The rule was right there.

Evals also tell you what to throw away. Take a rule out and run it again. If nothing changes, you may not need it. That matters, because [every skill you add can make the others worse](/writing/2026-09-20-the-skill-your-agent-should-never-have-learned/), and TAG ships with 28 skills and more rules than I can prove it needs.

**A rule you haven't tested is a guess.**

---

## Step 5: Find the Leak

Something will still break. Say there's water on the kitchen floor. You mop it up, the floor is dry, and you forget about it. Next week it's wet again.

Agents are good with a mop. Something fails, the agent finds a way around it, and next week [it doesn't remember the first time](/writing/2026-11-01-your-agent-doesnt-remember-anything/).

So TAG has **Evolve**, an optional notebook of what went wrong and on which day. Ten failures in one afternoon might just be a bad afternoon. The same failure on three different days in a month is a leak, and Evolve hands you a card.

Whether Evolve spots the problem or you do, fix it where it started:

* **It built the wrong thing?** Fix the spec.
* **It passed the tests and still didn't work?** Fix the tests.
* **It skipped a rule?** Move the rule to where it gets seen, and run an eval. If it's skipped again, make it a hook.

You decide what to change. Evolve then shows you how often the problem came up before your fix, and how often after. TAG blocks the agent from editing the notebook or signing off on the fix.

**A leak you forget is a leak you keep.**

![The notebook: the same problem on three different days becomes one card for a person to decide on](/assets/how-to-build-an-agentic-sdlc/the-notebook.webp)

---

## Back to the Six Runs

Five times out of six, the agent never opened the playbook. I had two ideas for fixing that.

One was to stop asking, and load the whole playbook in before the agent starts. The other was smaller: move the steps that matter most to the top of the agent's instructions.

Which one would you bet on?

Loading the playbook made no clear difference on either of the two models I tried.

Moving the steps did. Before the move, the agent ran the existing tests before changing any code in zero of nine runs. After it, nine of nine.

The bad row from Step 4 went the same way. I moved that rule to the top too, and the agent set the row aside in five runs out of five.

So a sign can work when it hangs where people look. Not always, and these were only a handful of runs each, mostly on one model. I'm keeping the breakers.

What stays with me is the first idea. It sounded so right that I built it, and it's still in TAG. If I hadn't measured it, I'd be telling you it solved the problem.

---

## Start Over a Morning Coffee

This used to be a plan for the quarter. With agents doing the typing, you can set most of it up over a morning coffee. Pick one project and one small, safe change, like a bug fix.

1. **Draw it.** Write a few lines you can check.
2. **Hand over the clipboard.** Write the test, watch it fail, and let the agent build. Then have a second agent review it, one that can look but not touch.
3. **Add one hook,** for the one mistake you can't take back.
4. **Test one rule.** Run it with and without, and see if anything changes.
5. **Start a list** of what goes wrong, with the date.

The list is the one part you can't rush. A leak only shows itself when the same problem comes back on another day.

Or start from mine. TAG is open source under the MIT license: **[github.com/karim-bhalwani/the-agent-guild](https://github.com/karim-bhalwani/the-agent-guild)**. It's built for GitHub Copilot on Windows. If your tools are different, take the ideas and leave the code.

My tests are small. They show which rules held, not that TAG makes better software. So bring me a job where one of my rules falls over. That's worth more to me than a compliment.

And think about the last thing your agent told you was done.

**How do you know?**

---

## Resources & Next Steps

* [The Agent Guild (GitHub)](https://github.com/karim-bhalwani/the-agent-guild). The working version of this post, free to use under the MIT license.
* [Rethinking Claude Code best practices (Lydia Hallie, December 2026)](https://claude.dev/blog/rethinking-claude-code-best-practices/). Where the "can you take it back?" question in Step 3 comes from.
* [Five Basic Questions About Reward Hacking on METR Tasks (December 2026)](https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/). How often AI models try to cheat on tests.
* [Specification Artifacts in Open-Source Pull Request Workflows Do Not Reduce Defects (October 2026)](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ESEM.2026.84). The study behind the 88,000 changes, and what it didn't test.
* [Spec-Driven Development as Prescribed and as Practiced](https://arxiv.org/pdf/2608.25202). How teams really use spec files.
* [Balancing AI tensions (Google's DORA team)](https://dora.dev/insights/balancing-ai-tensions/). Shipping more, with less stability.
* Related post: [You're Not Above the Loop. You're Building It.](/writing/2026-06-26-loop-engineering/)
* Related post: [AI Agents Get the Hype. Hooks Get the Job Done.](/writing/2026-09-05-agents-get-the-hype-hooks-get-the-job-done/)
* Related post: [The Scaffold Was Never the Safety.](/writing/2026-10-18-the-scaffold-was-never-the-safety/)

---
