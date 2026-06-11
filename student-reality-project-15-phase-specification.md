# The Student Reality Project: 15-Phase Startup Specification

Version: 1.0  
Date: 2026-06-11  
Deliverable type: Product, research, design, data, security, and technical specification  
Primary source: `D:\Codex\student-reality-project-master-blueprint.md`  
Initial deployment assumption: GitHub Pages frontend with Firebase backend  
Important boundary: This is a research platform specification, not code generation, clinical diagnosis, therapy, crisis response, or a production community launch plan.

---

## Executive Context

The Student Reality Project is a trust-first research platform designed to understand the hidden emotional, psychological, behavioral, and social struggles of students preparing for competitive examinations and demanding academic pathways. It should feel less like a survey and more like a guided reflection that leaves students thinking: "Someone finally understands what students go through."

The project begins with a research experience because the team should not prematurely build interventions before understanding the actual mechanisms behind student distress. The core hypothesis is plausible but incomplete:

Pressure -> overwhelm -> loss of control -> anxiety -> avoidance -> internet overuse -> guilt -> poor performance -> lower confidence -> more pressure.

The stronger working thesis is that internet overuse is often not the root problem. It can be a coping behavior, a symptom, a reinforcing mechanism, or a separate behavioral risk depending on the student. Loneliness, emotional burden, low autonomy, weak support, poor sleep, shame, financial pressure, unclear strategy, perfectionism, and repeated setbacks may all contribute.

This document translates that thesis into a complete 15-phase startup-grade specification package.

---

## Phase 1: Product Requirements Document

### Mission

Understand the hidden emotional, psychological, behavioral, and social struggles of students in high-pressure academic journeys so that future support systems can be built with evidence, empathy, and safety.

The first product must collect high-quality research data while also giving participants a meaningful reflective experience. The product should respect students as whole humans, not reduce them to marks, productivity, attention span, or screen time.

### Vision

Build the most trusted student resilience platform for serious learners navigating competitive exams, academic pressure, loneliness, burnout, distraction, failure, and recovery.

Long term, the platform can become a student emotional operating system:

- A place to reflect honestly.
- A place to understand patterns.
- A place to recover after setbacks.
- A place to find safe support.
- A place to rebuild agency without shame.
- A place where institutions can learn aggregate truths without surveilling individuals.

### Problem Statement

Millions of students preparing for JEE, NEET, UPSC, CA, university exams, professional certifications, and demanding academic pathways experience intense pressure. Their visible symptoms may be procrastination, internet overuse, inconsistent study, emotional shutdown, avoidance, or poor performance. Their hidden reality may include loneliness, shame, loss of control, family pressure, identity collapse, fear of failure, and lack of safe support.

Existing products typically solve only one layer:

- Ed-tech platforms deliver content.
- Coaching systems optimize marks and tests.
- Productivity apps optimize focus sessions and streaks.
- Communities provide peer presence but can create distraction or comparison.
- Mental health apps are often generic, clinical, or culturally distant.

The gap is a research-grade, student-specific, emotionally intelligent platform that listens deeply before intervening.

### User Pain Points

| Pain point | Hidden mechanism | Product implication |
|---|---|---|
| "I waste time online even when I know I should study." | Avoidance, loneliness, fatigue, fear, boredom, habit loop | Ask what emotion comes before internet use, not only how many hours |
| "I feel guilty even when I rest." | Identity fused with productivity, family sacrifice, fear of falling behind | Measure guilt, recovery, and self-worth |
| "No one understands what this feels like." | Emotional loneliness despite social contact | Measure felt understanding, not number of friends |
| "One bad mock test ruins me for days." | Low resilience, shame, fragile self-trust | Measure recovery latency and recovery supports |
| "I keep planning but do not execute." | Perfectionism, overwhelm, unclear next action | Ask what makes starting emotionally difficult |
| "I cannot tell my parents the truth." | Fear of judgment, disappointment, conflict | Measure support safety and disclosure barriers |
| "I am tired all the time." | Burnout, poor sleep, chronic stress, low recovery | Include sleep, exhaustion, and recovery deficit |
| "I feel behind everyone else." | Comparison, social media, rank culture | Avoid leaderboards and public performance status |

### Research Goals

Primary research goals:

- Validate or challenge the pressure -> avoidance -> internet overuse loop.
- Identify whether loneliness and emotional burden are major hidden factors.
- Segment students by struggle pattern rather than exam category alone.
- Understand the emotional triggers behind distraction and avoidance.
- Measure recovery after setbacks, not only consistency.
- Discover what support students want but do not currently receive.
- Identify barriers to help-seeking, disclosure, and community participation.
- Produce high-quality quantitative and qualitative data for future product design.

Secondary research goals:

- Build a language bank using the actual words students use.
- Identify protective factors: autonomy, competence, relatedness, sleep, routine, social support, exercise, clarity, mentorship.
- Determine which future product wedge has strongest demand.
- Learn what students consider unsafe, cringe, judgmental, or untrustworthy.

### Core Product Requirements

- Mobile-first responsive experience.
- Anonymous participation by default.
- Clear consent before sensitive data collection.
- 10-14 minute questionnaire target.
- Multi-section guided flow with progress.
- Quantitative scales, multiple choice, and optional open text.
- Autosave and return session support.
- Optional waitlist after completion.
- Research-grade response metadata.
- Admin dashboard for analysis and exports.
- Privacy policy, consent record, data retention plan, and safety resources.
- No mandatory email, phone, name, school, coaching center, roll number, or exact address.

### Success Metrics

Research quality:

- 1,000+ high-quality responses in initial validation wave.
- 65%+ questionnaire completion rate from started sessions.
- 40%+ optional open-ended response rate on at least one deep reflection question.
- Median open-ended answer length above 80 characters for key prompts.
- Balanced distribution across at least four target segments.

User experience:

- 70%+ of completers agree: "This felt relevant to my real student life."
- 60%+ of completers agree: "I felt safe answering honestly."
- Under 14 minutes median completion time.
- Under 3 seconds initial load on typical mobile networks where feasible.

Growth and trust:

- 20%+ share intent among completers.
- 15%+ waitlist opt-in after completion.
- Low privacy-related abandonment after consent page.
- Meaningful organic acquisition from student communities and peer sharing.

Safety:

- Crisis resources visible and accessible.
- No individual-level data sharing with parents, coaching institutions, or schools.
- All admin exports audited.
- Sensitive raw text access limited to approved research/admin roles.

### Non-Goals

The first version will not:

- Diagnose depression, anxiety, ADHD, addiction, or any mental health condition.
- Provide therapy, crisis counseling, or medical advice.
- Launch an open student social network.
- Show distress scores publicly.
- Rank students by discipline, resilience, loneliness, or risk.
- Require account creation.
- Sell or share individual data with institutions.
- Optimize for daily addictive engagement.
- Promise improved marks or exam outcomes.

### Risks

Product risks:

- Feels like a long survey rather than a meaningful experience.
- Too emotionally heavy for first-time visitors.
- Drop-off during consent or open-ended questions.
- Waitlist feels extractive if results page gives little value.

Research risks:

- Self-selection bias toward highly distressed students.
- Confirmation bias around loneliness and internet addiction.
- Non-validated custom indices.
- Cross-sectional data misread as causal.
- English-first bias.

Ethical risks:

- Minors disclose sensitive emotional data without adequate safeguards.
- Users believe the product is therapy.
- Open-text responses contain identifying details.
- Future institutional partners pressure for individual-level insights.

Technical risks:

- Misconfigured Firestore rules.
- Spam or bot submissions.
- Excessive analytics write volume.
- Data export leakage.

### Ethical Considerations

- Participation must be voluntary.
- Users can skip sensitive questions.
- Anonymous participation must be real, not marketing language.
- Data minimization is a core requirement.
- Email must be separated from research responses.
- The consent system must explain use of anonymized data and AI-assisted analysis.
- The platform must be honest that it is not an emergency service.
- Any future intervention involving minors, mental health claims, AI coaching, or community support requires professional review.

### Long-Term Product Vision

Stage 1: Research platform  
Collect deep student insights, validate segments, and build trust.

Stage 2: Reflection and insight product  
Offer personalized non-clinical reflection, anonymous benchmarks, and resource suggestions.

Stage 3: Resilience companion  
Help students recover after bad days, rebuild consistency, manage internet relapse, and restore self-trust.

Stage 4: Safe support circles  
Launch moderated small-group support, mentorship, and accountability with strict safety guardrails.

Stage 5: Institutional insights  
Offer aggregate-only wellbeing intelligence to schools, colleges, coaching centers, and NGOs without individual surveillance.

---

## Phase 2: User Research Analysis

### Research Lens

The target audience is not one user type. It includes adolescents, young adults, repeat exam takers, high achievers, isolated students, university students, financially pressured students, and students who may already be emotionally vulnerable. The platform must segment by lived struggle, not just exam category.

### Persona 1: Burned-Out JEE Aspirant

| Attribute | Detail |
|---|---|
| Demographics | 16-20, school student or drop-year student, Tier 1-3 cities, often coaching-supported |
| Goals | Clear JEE Main/Advanced, justify effort, regain confidence, secure respectable engineering path |
| Fears | Backlog becoming impossible, rank collapse, disappointing parents, friends moving ahead |
| Daily routine | Coaching classes, test series, DPPs, lectures, late-night revision, irregular breaks |
| Emotional triggers | Low mock score, unattempted chapters, topper comparison, parent questions, wasted day |
| Technology usage | YouTube lectures, Telegram material, test portals, rank predictors, reels after exhaustion |
| Pain points | Emotional exhaustion, guilt while resting, fragile self-worth, avoidance of hard chapters |

Key insight: This user may not need more content. They need recovery, prioritization, and non-shaming rebuilding of control.

### Persona 2: Isolated NEET Student

| Attribute | Detail |
|---|---|
| Demographics | 16-21, often repeat aspirant, high family investment, home/coaching/hostel environment |
| Goals | Government medical seat, stable career, family pride, prove sacrifice was worth it |
| Fears | Missing cutoff, physics weakness, repeat failure, being judged by relatives |
| Daily routine | Biology revision, physics problem avoidance, coaching modules, mock tests, late-night study |
| Emotional triggers | Bad physics marks, parent comparison, illness, loneliness after class, friend success |
| Technology usage | Lecture apps, doubt groups, WhatsApp, YouTube strategy, short videos at night |
| Pain points | Loneliness, guilt, hidden panic, repetitive failure fear, inability to disclose emotional strain |

Key insight: The product must capture "felt alone even when supported" because family care can coexist with emotional unsafety.

### Persona 3: Overwhelmed UPSC Candidate

| Attribute | Detail |
|---|---|
| Demographics | 22-28, graduate, often self-study or coaching city resident, financially dependent or working |
| Goals | Clear prelims/mains/interview, build meaningful career, preserve dignity through uncertainty |
| Fears | Aging out, attempt exhaustion, employability loss, family questions, identity collapse |
| Daily routine | Newspaper, current affairs, optional subject, test series, essay practice, long solitary hours |
| Emotional triggers | Prelims failure, current affairs overload, comparison with selected candidates, family events |
| Technology usage | Telegram PDFs, YouTube analysis, online tests, Reddit/Quora, note apps |
| Pain points | Existential stress, isolation, fatigue, unclear progress, cynicism, fear of alternate paths |

Key insight: This user needs emotional endurance and dignified alternate-path planning, not motivational slogans.

### Persona 4: CA Student in Repeated Failure Loop

| Attribute | Detail |
|---|---|
| Demographics | 18-25, commerce background, balancing articleship/classes/exams |
| Goals | Clear Foundation/Inter/Final, enter profession, maintain momentum |
| Fears | Repeated attempts, being stuck while peers graduate or earn, family doubt |
| Daily routine | Classes, articleship or office work, late-night study, revision, mock papers |
| Emotional triggers | Result day, pending lectures, audit/tax backlog, fatigue after work |
| Technology usage | Lecture platforms, WhatsApp peer groups, YouTube revisions, spreadsheets |
| Pain points | Time poverty, exhaustion, shame, fragmented routine, pressure to appear mature |

Key insight: This persona requires support that respects work-study constraints and repeated failure recovery.

### Persona 5: University Student Facing Directionlessness

| Attribute | Detail |
|---|---|
| Demographics | 18-23, undergraduate, uncertain career direction |
| Goals | Find direction, build skills, secure internships/jobs, feel competent |
| Fears | Wasting college, being unemployable, having no passion, LinkedIn comparison |
| Daily routine | Classes, irregular self-study, scrolling, social life, sporadic skill-building |
| Emotional triggers | Seeing peers succeed, internship rejection, unclear career advice, empty weekends |
| Technology usage | Instagram, YouTube, LinkedIn, AI tools, Discord, Notion, online courses |
| Pain points | Lack of direction, comparison, weak structure, low confidence, procrastination |

Key insight: Directionlessness can look like laziness but may be an autonomy and identity problem.

### Persona 6: High-Performing but Emotionally Fragile Student

| Attribute | Detail |
|---|---|
| Demographics | 15-24, top batch, strong marks, praised by family/teachers |
| Goals | Maintain rank, enter elite institution, preserve identity as excellent |
| Fears | First major failure, losing status, disappointing everyone, becoming ordinary |
| Daily routine | High study hours, mock tests, mistake reviews, limited rest |
| Emotional triggers | Score dips, careless mistakes, peer outperforming, feeling tired |
| Technology usage | Test analytics, topper videos, focused apps, limited but comparison-heavy social use |
| Pain points | Perfectionism, anxiety, inability to rest, emotional brittleness |

Key insight: High performance does not mean low risk. The platform must avoid assuming only low performers struggle.

### Persona 7: First-Generation Competitive Aspirant

| Attribute | Detail |
|---|---|
| Demographics | 16-25, lower/middle-income, first in family aiming for elite education or government role |
| Goals | Social mobility, stable career, family uplift, respect |
| Fears | Wasting family money, not understanding the system, language disadvantage |
| Daily routine | Study plus household duties, free resources, low-cost coaching, shared devices |
| Emotional triggers | Paid resource ads, English-heavy material, family sacrifice, lack of guidance |
| Technology usage | YouTube, Telegram PDFs, free mock tests, WhatsApp, low-bandwidth resources |
| Pain points | Information asymmetry, financial pressure, low confidence, limited mentorship |

Key insight: Accessibility, language, low-bandwidth design, and affordability are not secondary issues.

### Persona 8: Student Living Away From Home

| Attribute | Detail |
|---|---|
| Demographics | 16-23, hostel/PG/coaching hub resident |
| Goals | Build routine, survive away from home, perform well |
| Fears | Becoming invisible, wasting parents' money, illness, unsafe environment |
| Daily routine | Coaching, mess food, room study, library, peer comparison, late-night loneliness |
| Emotional triggers | Sundays, illness, bad food, homesickness, seeing roommates study more |
| Technology usage | Video calls, entertainment apps, group chats, online food, study rooms |
| Pain points | Loneliness, poor recovery, lack of adult support, emotional crashes at night |

Key insight: Local environment and nighttime vulnerability matter for both research and safety.

### Persona 9: Hidden Mental Health Struggler

| Attribute | Detail |
|---|---|
| Demographics | 15-28, any exam or university path, may mask depression/anxiety/panic/self-harm thoughts |
| Goals | Keep functioning, avoid exposure, find help safely |
| Fears | Stigma, parents overreacting, being forced to stop studying, confidentiality breach |
| Daily routine | Variable; may appear normal while struggling with sleep, concentration, energy |
| Emotional triggers | Failure, conflict, isolation, hopelessness, body symptoms, online comparison |
| Technology usage | Symptom searches, anonymous forums, mental health reels, private notes |
| Pain points | Safety, shame, fear of disclosure, lack of trusted professional pathway |

Key insight: The platform must be designed around non-clinical boundaries and crisis resource access from day one.

### Persona 10: Parent-Pressured Low-Autonomy Student

| Attribute | Detail |
|---|---|
| Demographics | 15-20, path heavily shaped by family expectations |
| Goals | Reduce conflict, avoid disappointment, discover own preferences |
| Fears | Saying "I do not want this," being seen as ungrateful, losing family approval |
| Daily routine | Parent-controlled coaching/school, monitored study, hidden entertainment |
| Emotional triggers | Parent lectures, relatives, forced comparisons, feeling trapped |
| Technology usage | Private chats, entertainment escape, anonymous communities |
| Pain points | Low autonomy, resentment, guilt, avoidance, weak intrinsic motivation |

Key insight: The platform must distinguish lack of motivation from lack of autonomy.

### Cross-Persona Research Themes

- Shame often blocks truth before lack of resources does.
- Students may have support but not safe support.
- Internet overuse has different functions across segments.
- Recovery after a setback may be more predictive than raw motivation.
- Sleep and basic self-care are core variables, not wellness extras.
- Identity fusion with academic outcome increases risk.
- Community demand exists, but open community design is high-risk.

---

## Phase 3: User Journey Maps

### Journey A: First-Time Visitor From Peer Share

| Step | User action | Thoughts | Emotions | Friction | Drop-off risk | Opportunity |
|---|---|---|---|---|---|---|
| Link click | Opens shared link on phone | "What is this?" | Curious, skeptical | Slow load | High if page feels generic | Fast, emotionally precise hero |
| Landing scan | Reads headline and privacy cue | "Is this safe?" | Guarded | Too much text | Medium | State anonymous, time, purpose |
| Trust check | Looks for privacy/consent | "Will this expose me?" | Concerned | Legalistic language | High | Plain-language consent summary |
| Start | Taps begin | "Maybe this gets me." | Hopeful | Mandatory signup | Very high | Start without email |
| Early questions | Answers context items | "Easy enough." | Calm | Too many demographics | Medium | Keep first section lightweight |

Mermaid journey:

```mermaid
flowchart LR
  A["Peer link"] --> B["Landing page"]
  B --> C["Privacy reassurance"]
  C --> D["Start reflection"]
  D --> E["Easy context questions"]
  E --> F["Deeper emotional sections"]
```

### Journey B: Deep Reflection Completion

| Step | User action | Thoughts | Emotions | Friction | Drop-off risk | Opportunity |
|---|---|---|---|---|---|---|
| Emotional section | Reads question about hidden burden | "This is accurate." | Seen, vulnerable | Too intense too early | Medium | Warm section intro |
| Open text | Types personal answer | "I have never said this." | Relief, sadness | Long typing on phone | Medium | Optional, autosaved text |
| Internet section | Reports loss of control | "I hate admitting this." | Shame, honesty | Judgmental wording | High | Function-focused wording |
| Recovery section | Reflects on bad test | "This is my pattern." | Recognition | Repetition | Medium | Mix scales and choices |
| Submit | Finishes questionnaire | "What now?" | Relief | No value returned | High for trust | Reflection summary |

### Journey C: Abandoned Survey and Return

| Step | User action | Thoughts | Emotions | Friction | Drop-off risk | Opportunity |
|---|---|---|---|---|---|---|
| Starts flow | Answers 2 sections | "I will finish later." | Neutral | Interruption | Medium | Autosave every answer |
| Leaves | Closes tab/app | "Hope it saves." | Mild concern | No confirmation | Medium | Save state locally |
| Returns | Opens same link/device | "Do I restart?" | Uncertain | Lost progress | Very high | Resume screen |
| Continues | Picks up section | "Good, it remembered." | Trust | Context forgotten | Low | Show section recap |

Return flow:

```mermaid
flowchart TD
  A["Partial completion"] --> B["Autosave local session"]
  B --> C["User leaves"]
  C --> D["Returns on same device"]
  D --> E{"Session found?"}
  E -->|Yes| F["Resume last section"]
  E -->|No| G["Offer restart and explain privacy"]
```

### Journey D: Sensitive Disclosure Moment

| Step | User action | Thoughts | Emotions | Friction | Drop-off risk | Opportunity |
|---|---|---|---|---|---|---|
| Sensitive question appears | Reads self-harm or hopelessness item if included | "Can I answer safely?" | Fear, shame | Unclear consequence | Very high | Make optional and explain limits |
| Chooses response | Answers or skips | "Will someone know?" | Vulnerable | Fear of surveillance | High | No parent/institution sharing |
| Resource trigger | Sees support resources | "This is serious." | Mixed relief | Alarmist language | Medium | Calm, clear, non-punitive resources |

Safety requirement: Never imply live crisis monitoring unless the team has trained staff and operational coverage.

### Journey E: Post-Submission and Waitlist

| Step | User action | Thoughts | Emotions | Friction | Drop-off risk | Opportunity |
|---|---|---|---|---|---|---|
| Completion | Sees thank-you | "Did this matter?" | Relief | Generic copy | Medium | Specific gratitude and impact |
| Reflection | Reads non-diagnostic pattern summary | "That sounds like me." | Validated | Score anxiety | Medium | Avoid labels and rankings |
| Waitlist | Considers email | "Can I trust updates?" | Interested, cautious | Email linked to answers | High | Store separately, explain |
| Share | Shares with friend | "They might need this." | Hope | Too personal | Medium | Privacy-safe share card |

### Critical Drop-Off Points

- Landing page does not create immediate emotional relevance.
- Consent feels legalistic or scary.
- Mandatory account/email appears before value.
- First section asks too many demographics.
- Open-text questions feel required or exhausting.
- Sensitive sections feel diagnostic or judgmental.
- User receives no meaningful post-submit experience.

### Completion Rate Design Levers

- Put easiest questions first.
- Show accurate time estimate.
- Use section progress, not only percent progress.
- Alternate tap-based questions with optional reflection.
- Let users skip without guilt.
- Save every answer.
- Provide visible privacy reassurance at sensitive moments.
- Give something back after submission.

---

## Phase 4: User Flows

### Primary Flow: Landing Page -> Questionnaire -> Submission -> Results -> Waitlist

```mermaid
flowchart TD
  A["Landing page"] --> B["Privacy summary"]
  B --> C["Consent"]
  C --> D["Create anonymous session"]
  D --> E["Questionnaire sections"]
  E --> F["Review optional skipped sensitive items"]
  F --> G["Submit response"]
  G --> H["Reflection results"]
  H --> I{"Join waitlist?"}
  I -->|Yes| J["Separate email capture"]
  I -->|No| K["Share or close"]
  J --> L["Confirmation"]
```

### Landing Page Flow

Required elements:

- First viewport headline: "What students carry is often invisible."
- Subcopy: "A confidential research experience for students preparing for demanding exams and academic paths."
- Trust strip: "Anonymous by default", "10-14 minutes", "Skip any question", "No marks, no judgment".
- Primary action: "Start the reflection".
- Secondary links: Privacy, Resources, About the Research.
- No email field on landing.

Mobile behavior:

- CTA fixed near bottom after first scroll.
- Privacy trust strip visible without horizontal scrolling.
- Hero text not inside a decorative card.
- No heavy imagery that slows load.

### Consent Flow

```mermaid
flowchart TD
  A["Consent page"] --> B["Purpose"]
  B --> C["Data collected"]
  C --> D["Data not collected"]
  D --> E["Voluntary and skippable"]
  E --> F["Anonymous limits"]
  F --> G["Accept and continue"]
  F --> H["Exit"]
```

Consent must state:

- This is research, not therapy.
- Responses may be analyzed in aggregate.
- Optional open text may be used for anonymized theme analysis.
- Email is optional and stored separately.
- Anonymous responses may be hard to delete without a recovery key.
- Users can skip any question.
- Immediate danger requires local emergency help or trusted people nearby.

### Questionnaire Flow

```mermaid
flowchart LR
  A["About You"] --> B["Daily Life"]
  B --> C["Emotional Reality"]
  C --> D["Loneliness and Support"]
  D --> E["Internet and Distraction"]
  E --> F["Failure and Recovery"]
  F --> G["Motivation"]
  G --> H["Existing Solutions"]
  H --> I["Community Research"]
  I --> J["Dream Solution"]
```

Question screen requirements:

- Section label and progress.
- One question per screen on mobile for emotional sections.
- Multi-question compact screens allowed only for simple demographics.
- Back and Next controls.
- Save state indicator.
- "Skip" for sensitive or open-ended questions.
- Resource link always available.

### Progress Flow

Progress should communicate momentum without pressure:

- Section-based progress: "Section 4 of 10: Loneliness and Support".
- Microcopy after sections: "Saved. You can pause anytime."
- Avoid gamified streaks or urgency timers.
- Completion estimate updates gently: "About 6 minutes left."

### Submission Flow

Before final submit:

- Remind user they can submit skipped answers.
- State that submission contributes to anonymized research.
- Confirm optional email is separate and not required.
- Submit button label: "Submit my anonymous response".

Edge cases:

- Network failure: Store locally and retry.
- Duplicate submit tap: Disable button after first tap.
- Partial offline state: Show "saved on this device, not yet submitted".
- Invalid answer: Explain plainly and preserve input.

### Results Flow

Results should not diagnose. They should reflect themes.

Recommended result modules:

- "Thank you. Your response matters."
- "A few patterns your answers suggest" with non-clinical language.
- "You are not alone in this" with aggregate context when enough sample exists.
- "Resources if this brought up something heavy."
- Optional waitlist.
- Optional share.

Do not show:

- "You are addicted."
- "You are high risk."
- Scores compared to peers in a shaming way.
- Any rank or performance prediction.

### Waitlist Flow

```mermaid
flowchart TD
  A["Reflection results"] --> B["Optional waitlist CTA"]
  B --> C["Email input"]
  C --> D["Interest tags"]
  D --> E["Consent for updates"]
  E --> F["Confirmation"]
```

Waitlist fields:

- Email.
- Optional interest: personal reflection, support circles, mentor access, research updates, productivity recovery, student community.
- Consent checkbox for updates.
- Unsubscribe statement.

### Abandoned Survey Flow

```mermaid
flowchart TD
  A["User leaves mid-flow"] --> B["Local autosave"]
  B --> C["Partial response status"]
  C --> D["Return on same device"]
  D --> E["Resume prompt"]
  E --> F["Continue from last completed question"]
```

Rules:

- Partial answers are marked `in_progress`.
- Do not include partial responses in final research analysis unless consent allows partial aggregation.
- Admin dashboard should separate completed, partial, abandoned, and low-quality responses.

### Return Session Flow

Return session requirements:

- Local anonymous session ID.
- Optional recovery key if user wants cross-device resume.
- No email required for resume.
- If session expired, explain and offer restart.

### Mobile-First Flow Principles

- Thumb-friendly controls.
- One primary action per screen.
- No tiny checkboxes for critical consent.
- Large text areas with comfortable keyboard behavior.
- Sticky bottom action bar.
- Avoid long tables in user-facing mobile views.
- Reduce typing burden by using well-designed options first.

---

## Phase 5: Questionnaire Optimization

### Questionnaire Strategy

The questionnaire should feel like guided self-recognition. It should use a hybrid of:

- Quantitative scales for statistical analysis.
- Multiple choice questions for segmentation.
- Optional open-ended prompts for depth.
- Branching to reduce fatigue.
- Sensitive questions only when safety handling exists.

Target length:

- 49-60 core items.
- 8-10 optional open-ended prompts.
- 10-14 minutes median completion.

### Global Wording Rules

Use:

- "In the past 2 weeks..."
- "How often..."
- "What usually happens..."
- "Which feels closest..."
- "You can skip this."
- "This is not a diagnosis."

Avoid:

- "Why are you addicted?"
- "Why are you lazy?"
- "Do your parents support you?"
- "Do you waste your time?"
- "Are you mentally ill?"
- "How many hours did you study honestly?" with accusatory tone.

### Response Scales

Frequency:

- Never
- Rarely
- Sometimes
- Often
- Almost always

Agreement:

- Strongly disagree
- Disagree
- Not sure
- Agree
- Strongly agree

Control:

- Fully in control
- Mostly in control
- Somewhat in control
- Mostly out of control
- Completely out of control

Recovery:

- Same day
- Next day
- 2-3 days
- A week or more
- I usually do not fully recover before the next setback

### Section 1: About You

Goal: Segment without over-identifying.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| A1 | Which best describes your current academic path? | Single select | Exam/user segmentation |
| A2 | What is your age range? | Range | Age and consent design |
| A3 | What is your current study setup? | Multi-select | Context: coaching, self-study, college, job plus study |
| A4 | Where do you usually study? | Single select | Environment effect |
| A5 | Are you currently in a repeat/drop year or additional attempt phase? | Single select | Attempt status without shame |
| A6 | Which language would feel most natural for a future version? | Single select | Localization planning |

Bias to avoid: Asking for exact city, coaching center, school, phone, name, or roll number.

### Section 2: Daily Life

Goal: Understand routine, sleep, energy, and recovery.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| D1 | On a typical study day, how many focused study hours do you realistically complete? | Range | Actual behavior |
| D2 | How predictable has your daily routine felt recently? | Scale | Control and stability |
| D3 | How consistent has your sleep been in the past 2 weeks? | Frequency | Recovery and health |
| D4 | How often do you wake up already feeling tired? | Frequency | Burnout signal |
| D5 | How often do meals, movement, or basic self-care get sacrificed because of study pressure? | Frequency | Recovery deficit |
| D6 | What most often derails your day? | Multi-select | Trigger mapping |

Missing variable: Physical environment quality, including noise, privacy, shared room, and commute.

### Section 3: Emotional Reality

Goal: Capture emotional burden without diagnosing.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| E1 | In the past 2 weeks, how emotionally heavy has preparation or student life felt? | Intensity | Emotional burden |
| E2 | How often do you feel you are carrying more than people around you realize? | Frequency | Hidden burden |
| E3 | How often do you feel guilty when you rest? | Frequency | Guilt cycle |
| E4 | How much does your self-worth depend on academic performance right now? | Intensity | Identity fusion |
| E5 | After a bad result or wasted day, what is your first inner reaction? | Multi-select | Shame pattern |
| E6 | What is one thing people around you do not understand about your student life? | Optional text | Deep insight |

Bias to avoid: Do not imply that pressure always causes anxiety. Let users report anger, numbness, boredom, resentment, confusion, or no major distress.

### Section 4: Loneliness and Support

Goal: Measure felt understanding and support safety.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| L1 | How often do you feel emotionally alone, even if people are around? | Frequency | Subjective loneliness |
| L2 | Is there someone who knows the real version of what you are going through? | Single select | Safe disclosure |
| L3 | Who can you talk to without pretending you are fine? | Multi-select | Support map |
| L4 | What usually stops you from opening up? | Multi-select | Support barriers |
| L5 | When you share a struggle, what response do you usually receive? | Multi-select | Support quality |
| L6 | What kind of support would feel useful but not suffocating? | Optional text | Future design |

Bias to avoid: "Are you lonely?" can feel stigmatizing. Ask about felt experience instead.

### Section 5: Internet and Distraction

Goal: Understand function, control, and consequences of digital use.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| I1 | Which digital activities take more time than you want? | Multi-select | Behavior mapping |
| I2 | When are you most likely to lose control online? | Multi-select | Trigger timing |
| I3 | What feeling usually comes before overusing your phone or internet? | Multi-select | Emotional antecedent |
| I4 | After a long online session, how do you usually feel? | Multi-select | Consequence pattern |
| I5 | How often does internet use interfere with sleep, study, or relationships? | Frequency | Functional impairment |
| I6 | Which digital activities actually help you study or feel supported? | Multi-select | Avoid pathologizing all tech |
| I7 | Have you tried to reduce usage? What usually happens? | Single select | Control and relapse |

Hypothesis challenge: Internet overuse may be a response to stress, a separate habit loop, a social support substitute, or a symptom of attention difficulty. The questionnaire must not force one explanation.

### Section 6: Failure and Recovery

Goal: Measure setback response and resilience.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| F1 | What kind of setback affects you most? | Multi-select | Trigger segmentation |
| F2 | After a bad test or wasted day, how long does it usually take to restart? | Recovery scale | Recovery latency |
| F3 | What helps you recover fastest? | Multi-select | Protective factors |
| F4 | What makes recovery harder? | Multi-select | Intervention targets |
| F5 | How often do you hide bad results or bad days from others? | Frequency | Shame/silence loop |
| F6 | Tell us about a time you recovered from a difficult phase. What helped? | Optional text | Strength-based insight |

Completion note: Put the strength-based question after harder failure questions to avoid leaving users in a heavy emotional state.

### Section 7: Motivation

Goal: Distinguish fear-driven effort from value-driven effort.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| M1 | What is the biggest reason you keep going? | Multi-select | Motivation source |
| M2 | How connected do you feel to the goal you are preparing for? | Scale | Autonomy and values |
| M3 | How often do you study mainly to avoid guilt, fear, or criticism? | Frequency | Controlled motivation |
| M4 | How often do you feel capable of improving with time and right support? | Frequency | Competence belief |
| M5 | What usually destroys your motivation? | Multi-select | Trigger mapping |
| M6 | What would make consistency feel more realistic? | Optional text | Future feature insight |

Missing variable: Motivation may be blocked by lack of clarity, not lack of desire. Include "I do not know what to do next" as an option.

### Section 8: Existing Solutions

Goal: Learn what students already tried and why it failed.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| S1 | What have you tried to improve consistency, focus, or emotional state? | Multi-select | Current behavior |
| S2 | Which helped even a little? | Multi-select | Working patterns |
| S3 | Which failed or made things worse? Why? | Optional text | Product gaps |
| S4 | Have you ever tried professional or counselor support? | Optional select | Help-seeking baseline |
| S5 | What would stop you from trusting a student support platform? | Multi-select | Adoption barriers |

Bias to avoid: Do not imply therapy is the only valid solution or that not seeking help is irrational.

### Section 9: Community Research

Goal: Evaluate appetite and safety requirements for future community.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| C1 | Would you want a small, safe group of students who understand your journey? | Interest scale | Community demand |
| C2 | What would make such a group feel unsafe? | Multi-select | Safety design |
| C3 | What format would you prefer? | Single select | Product format |
| C4 | What kind of matching would matter to you? | Multi-select | Matching logic |
| C5 | What rules should every student community follow? | Optional text | Norms |

Safety note: Do not build open DMs, public feeds, or mixed minor-adult support groups in v1.

### Section 10: Dream Solution

Goal: Capture unmet needs and future product direction.

Recommended questions:

| ID | Improved wording | Type | Rationale |
|---|---|---|---|
| X1 | If someone built a support system for students like you, what should it understand first? | Optional text | Foundational insight |
| X2 | What would you want help with most? | Rank top 3 | Product prioritization |
| X3 | What should this platform never do? | Optional text | Trust boundaries |
| X4 | Would you like updates or early access? | Optional email after submit | Waitlist |
| X5 | Would you share this with another student? Why or why not? | Optional text | Growth insight |

### Biased Questions to Avoid

| Bad question | Problem | Better question |
|---|---|---|
| Are you addicted to the internet? | Stigmatizing and vague | How often does internet use interfere with sleep, study, or relationships? |
| Why do you waste time? | Shame-inducing | What usually happens before a study session gets derailed? |
| Are your parents supportive? | Too broad and socially loaded | When you share a struggle, what response do you usually receive? |
| Do you lack discipline? | Moralizing | What makes it hardest to restart after a bad day? |
| Are you depressed? | Clinical and unsafe | In the past 2 weeks, how emotionally heavy has student life felt? |

### Missing Questions to Add

- "How safe do you feel being honest about your actual progress?"
- "How often do you pretend things are fine?"
- "Which part of preparation feels most out of your control?"
- "What do you do after a relapse into scrolling or avoidance?"
- "What kind of support would feel useful without becoming pressure?"
- "What is one thing you wish parents or teachers understood?"

### Internal Research Indices

Do not show diagnostic scores to users. Compute internal indices:

- Pressure Load Index
- Emotional Burden Index
- Burnout Risk Index
- Support Gap Index
- Digital Dysregulation Index
- Recovery Latency Index
- Autonomy Alignment Index
- Perceived Competence Index
- Response Quality Score

---

## Phase 6: Information Architecture

### Public Pages

```text
/
  Landing
  Start research
  Privacy summary
  Resource access

/consent
  Research purpose
  Data use
  Voluntary participation
  Anonymous limits
  Accept or exit

/questionnaire
  Guided multi-section reflection

/pause
  Progress saved
  Resume details

/complete
  Thank you
  Reflection summary
  Waitlist option
  Share option
  Resources

/waitlist
  Email capture
  Interest tags
  Update consent

/research-updates
  Aggregate findings
  Methodology notes
  Ethics updates

/privacy
  Full privacy policy

/terms
  Terms of use

/resources
  Crisis and support resources
```

### Admin Pages

```text
/admin
  Overview
  Completion funnel
  Responses
  Question performance
  Segments
  Themes
  Safety signals
  Exports
  Waitlist
  Questionnaire versions
  Audit logs
  Settings
```

### Navigation System

Public navigation:

- Minimal top nav: About, Privacy, Resources.
- Primary CTA: Start.
- Hide non-essential navigation during questionnaire.

Questionnaire navigation:

- Back
- Next
- Skip
- Save and exit
- Progress
- Resources

Admin navigation:

- Sidebar with role-based page access.
- Global date range filter.
- Segment filter drawer.
- Export action limited to elevated admins.

### Content Hierarchy

Landing:

1. Emotional recognition.
2. Research purpose.
3. Trust and anonymity.
4. Time and effort expectation.
5. Start action.
6. What happens after completion.
7. Privacy and resources.

Questionnaire:

1. Section intro.
2. Question.
3. Answer options.
4. Save state.
5. Optional skip.
6. Progress.

Completion:

1. Thank you.
2. Reflection.
3. Data reminder.
4. Optional waitlist.
5. Optional share.
6. Support resources.

### Data Flow

```mermaid
flowchart TD
  A["Landing"] --> B["Consent"]
  B --> C["Anonymous auth/session"]
  C --> D["Questionnaire answers"]
  C --> E["Analytics events"]
  D --> F["Firestore responses"]
  E --> G["Analytics/event store"]
  F --> H["Derived indices"]
  F --> I["Anonymized text analysis"]
  H --> J["Admin dashboard"]
  I --> J
  D --> K["Reflection results"]
  K --> L["Optional waitlist"]
  L --> M["Separate contact store"]
```

### Complete Sitemap

```mermaid
flowchart TD
  Home["/"] --> Consent["/consent"]
  Home --> Privacy["/privacy"]
  Home --> Resources["/resources"]
  Consent --> Questionnaire["/questionnaire"]
  Questionnaire --> Pause["/pause"]
  Questionnaire --> Complete["/complete"]
  Complete --> Waitlist["/waitlist"]
  Complete --> Resources
  Home --> Updates["/research-updates"]
  Admin["/admin"] --> Overview["Overview"]
  Admin --> Funnel["Completion Funnel"]
  Admin --> Responses["Responses"]
  Admin --> Themes["Themes"]
  Admin --> Exports["Exports"]
```

---

## Phase 7: Firestore Database Design

### Architecture Principles

- Separate research data from contact data.
- Store questionnaire versions for data lineage.
- Store answers at question granularity for analysis.
- Avoid indexing raw open-text fields.
- Deny all access by default.
- Use anonymous auth for participant write access.
- Use custom claims for admin roles.
- Prepare for BigQuery export and AI-assisted anonymized text analysis.

### Collection Overview

```text
/questionnaire_versions/{versionId}
/response_sessions/{sessionId}
/response_sessions/{sessionId}/answers/{questionId}
/analytics_events/{eventId}
/waitlist/{waitlistId}
/daily_aggregates/{date}
/research_exports/{exportId}
/theme_codes/{codeId}
/text_analysis_jobs/{jobId}
/admin_users/{uid}
/audit_logs/{logId}
/safety_events/{eventId}
```

### Schema Diagram

```mermaid
erDiagram
  QUESTIONNAIRE_VERSION ||--o{ RESPONSE_SESSION : uses
  RESPONSE_SESSION ||--o{ ANSWER : contains
  RESPONSE_SESSION ||--o{ ANALYTICS_EVENT : emits
  RESPONSE_SESSION ||--o| WAITLIST_ENTRY : optionally_links
  RESPONSE_SESSION ||--o{ SAFETY_EVENT : may_emit
  ADMIN_USER ||--o{ RESEARCH_EXPORT : creates
  ADMIN_USER ||--o{ AUDIT_LOG : triggers
  TEXT_ANALYSIS_JOB ||--o{ THEME_CODE : applies
```

### `questionnaire_versions`

Document fields:

```json
{
  "versionId": "v1.0",
  "active": true,
  "createdAt": "timestamp",
  "createdBy": "adminUid",
  "consentVersionId": "consent-v1.0",
  "sections": [],
  "questions": [],
  "scoringVersion": "scoring-v1.0",
  "notes": "Initial 15-phase research questionnaire"
}
```

Purpose:

- Freeze question wording and ordering.
- Support analysis across versions.
- Prevent silent questionnaire drift.

### `response_sessions`

Document fields:

```json
{
  "sessionId": "auto",
  "anonymousUserId": "firebaseAuthUid",
  "questionnaireVersionId": "v1.0",
  "consentVersionId": "consent-v1.0",
  "status": "in_progress|submitted|abandoned|deleted",
  "startedAt": "timestamp",
  "lastActiveAt": "timestamp",
  "submittedAt": "timestamp|null",
  "sectionProgress": {
    "currentSectionId": "loneliness_support",
    "completedSectionIds": []
  },
  "segment": {
    "examType": "jee|neet|upsc|ca|university|other",
    "ageRange": "15-17|18-20|21-23|24-28|prefer_not",
    "studySetup": []
  },
  "qualitySignals": {
    "completionPercent": 0.72,
    "medianTimePerQuestionMs": 12000,
    "openTextCount": 3,
    "suspectedSpam": false
  },
  "derivedIndices": {
    "pressureLoad": 0.0,
    "emotionalBurden": 0.0,
    "supportGap": 0.0,
    "digitalDysregulation": 0.0,
    "computedAt": "timestamp|null"
  }
}
```

### `answers`

Subcollection: `/response_sessions/{sessionId}/answers/{questionId}`

Document fields:

```json
{
  "questionId": "E2",
  "sectionId": "emotional_reality",
  "questionVersion": "v1.0",
  "answerType": "single_select|multi_select|scale|text|rank",
  "value": "raw answer or array",
  "normalizedValue": "analysis-ready value",
  "skipped": false,
  "answeredAt": "timestamp",
  "timeToAnswerMs": 18400,
  "clientValidationVersion": "v1.0"
}
```

Rules:

- Text fields must have max length limits.
- Sensitive text is never indexed.
- Skip state is explicit.
- Answer updates allowed only before final submission.

### `analytics_events`

Document fields:

```json
{
  "eventName": "section_completed",
  "sessionId": "sessionId",
  "anonymousUserId": "firebaseAuthUid",
  "timestamp": "timestamp",
  "page": "/questionnaire",
  "sectionId": "internet_distraction",
  "questionId": "I3|null",
  "eventParams": {
    "timeMs": 92000,
    "deviceType": "mobile",
    "source": "peer_share"
  }
}
```

Scale note: For high volume, keep analytics events lean and export to BigQuery or aggregate daily to control dashboard read costs.

### `waitlist`

Document fields:

```json
{
  "waitlistId": "auto",
  "emailHash": "sha256",
  "emailEncrypted": "encrypted",
  "createdAt": "timestamp",
  "source": "completion_page",
  "interestTags": ["research_updates", "support_circles"],
  "consentForUpdates": true,
  "linkedSessionIdEncrypted": "optional|null",
  "unsubscribeAt": "timestamp|null"
}
```

Rule: Admin views should not display linked session by default.

### `daily_aggregates`

Document fields:

```json
{
  "date": "2026-06-11",
  "starts": 0,
  "submissions": 0,
  "completionRate": 0.0,
  "medianCompletionTimeMs": 0,
  "sectionDropoff": {},
  "topSegments": {},
  "waitlistOptIns": 0,
  "safetyResourceOpens": 0
}
```

Purpose:

- Fast dashboard reads.
- Cost control.
- Trend visualization.

### `theme_codes`

Document fields:

```json
{
  "codeId": "family_pressure",
  "label": "Family pressure",
  "definition": "Mentions pressure, expectations, fear of disappointing family",
  "version": "theme-v1.0",
  "createdAt": "timestamp",
  "examples": ["anonymized example only"]
}
```

Purpose:

- Qualitative analysis consistency.
- Human-readable theme taxonomy.

### `text_analysis_jobs`

Document fields:

```json
{
  "jobId": "auto",
  "createdBy": "adminUid",
  "createdAt": "timestamp",
  "status": "queued|running|complete|failed",
  "inputFilter": {},
  "anonymizationVersion": "anon-v1.0",
  "model": "approved-model-id",
  "outputLocation": "storage path or collection ref",
  "reviewedByHuman": false
}
```

Rule: AI jobs operate only on anonymized text exports, not raw identifiable responses.

### Indexes

Recommended composite indexes:

| Collection | Fields | Purpose |
|---|---|---|
| response_sessions | status, startedAt | Funnel and partial response review |
| response_sessions | status, submittedAt | Submission trends |
| response_sessions | segment.examType, submittedAt | Exam-specific analysis |
| response_sessions | segment.ageRange, segment.examType, submittedAt | Segment filters |
| analytics_events | eventName, timestamp | Event trend analysis |
| analytics_events | sessionId, timestamp | Session path reconstruction |
| waitlist | createdAt, source | Waitlist growth |
| safety_events | eventType, timestamp | Safety monitoring |
| research_exports | createdBy, createdAt | Audit and export history |

Do not index:

- Raw open text.
- Encrypted email.
- Large nested answer values.

### Security Rules Concept

Participant permissions:

- Can read active questionnaire, consent text, and public resources.
- Can create one or more own response sessions using anonymous auth.
- Can update own unsubmitted response session.
- Can create/update own answers before submission.
- Cannot read other sessions or aggregate data.
- Cannot write derived scores, admin data, exports, aggregates, or theme codes.

Admin permissions:

- Viewer: read aggregates and dashboard summaries.
- Researcher: read anonymized response data.
- Exporter: create exports.
- Safety reviewer: read safety event queue.
- Owner: manage roles and questionnaire versions.

Pseudo-rules:

```text
default: deny all
public: allow read questionnaire_versions where active == true
participant: allow create own response_session if auth.uid == anonymousUserId
participant: allow update own response_session only when status != submitted
participant: allow write own answers only under own session before submission
admin: allow read/write based on custom role claims
exports: allow only role == owner or exporter
```

### Future Community Extensions

Future collections:

```text
/support_circles/{circleId}
/support_circles/{circleId}/members/{uid}
/support_circles/{circleId}/checkins/{checkinId}
/moderation_queue/{itemId}
/mentor_profiles/{mentorId}
/resource_library/{resourceId}
```

Community data must be kept separate from research data unless users explicitly consent to linkage.

---

## Phase 8: Analytics Framework

### Analytics Goals

- Measure completion and drop-off.
- Identify confusing or fatiguing questions.
- Understand which acquisition sources produce high-quality responses.
- Track trust and safety interactions.
- Improve questionnaire design without surveilling users.
- Support investor, research, and product reporting.

### North Star Metrics

Research phase north star:

- High-quality completed responses from target student segments.

Quality definition:

- Consent accepted.
- Core sections completed.
- Not flagged as spam.
- Reasonable completion time.
- At least one meaningful optional open-text answer or full scale completion.

### Funnel Metrics

```mermaid
flowchart LR
  A["Landing view"] --> B["Start click"]
  B --> C["Consent accepted"]
  C --> D["Questionnaire started"]
  D --> E["50 percent complete"]
  E --> F["Submitted"]
  F --> G["Reflection viewed"]
  G --> H["Waitlist opt-in"]
  G --> I["Share click"]
```

Track:

- Landing to start rate.
- Start to consent accept rate.
- Consent to first question rate.
- Section completion rate.
- Submit rate.
- Reflection view rate.
- Waitlist opt-in rate.
- Share intent.

### Event Taxonomy

| Event | Trigger | Required params |
|---|---|---|
| landing_viewed | Page load | source, deviceType, referrer |
| start_clicked | CTA click | source, heroVariant |
| consent_viewed | Consent page shown | consentVersion |
| consent_accepted | User accepts | consentVersion |
| consent_exited | User exits | consentVersion, exitMethod |
| questionnaire_started | First question shown | questionnaireVersion |
| section_started | Section intro or first question | sectionId, sectionIndex |
| question_viewed | Question visible | questionId, sectionId |
| question_answered | Valid answer selected/submitted | questionId, answerType, timeMs |
| question_skipped | Skip selected | questionId, sectionId |
| text_field_focused | Open text field focused | questionId |
| text_field_abandoned | User leaves after typing | questionId, charBucket |
| section_completed | Section complete | sectionId, timeMs, skippedCount |
| autosave_success | Autosave succeeds | sessionId, sectionId |
| autosave_failed | Autosave fails | sectionId, errorType |
| resume_prompt_shown | Returning user detected | completionPercent |
| session_resumed | User resumes | lastSectionId |
| questionnaire_submitted | Submit succeeds | totalTimeMs, completionPercent |
| reflection_viewed | Results page viewed | reflectionVariant |
| waitlist_started | Email field focused | source |
| waitlist_completed | Email submitted | source, interestTagsCount |
| share_clicked | Share CTA clicked | channel |
| privacy_opened | Privacy link opened | location |
| resources_opened | Resource page opened | triggerSource |
| crisis_resources_opened | Crisis resources opened | triggerSource |

### Question Performance Metrics

For each question:

- View count.
- Answer rate.
- Skip rate.
- Median time to answer.
- Drop-off after view.
- Back navigation rate.
- Text answer length buckets.
- Sensitive-resource trigger rate.

Use this to:

- Remove repetitive questions.
- Rewrite confusing questions.
- Move emotionally heavy questions later.
- Convert exhausting open text to optional choice plus text.

### Completion Quality Metrics

Quality signals:

- Completion percent.
- Straight-line response pattern.
- Unrealistically fast completion.
- Nonsense open text.
- Duplicate session/device patterns.
- Excessive skip rate.
- Bot-like event timing.

Important: Low open-text length does not automatically mean low quality. Some users are tired, private, or on mobile.

### Engagement Metrics

Track:

- Time per section.
- Pause/resume frequency.
- Reflection page dwell time.
- Waitlist conversion after reflection.
- Share click.
- Resource click.

Do not optimize for:

- Endless time spent.
- Repeat emotional disclosure for engagement.
- Daily streaks.
- Notifications designed to create dependence.

### Reporting Cadence

Daily:

- Starts, submissions, completion rate.
- Drop-off by section.
- Error and autosave failures.
- Safety resource opens.

Weekly:

- Segment distribution.
- Question performance.
- Top themes.
- Waitlist conversion.
- Source quality.

Monthly:

- Hypothesis status.
- Persona refinements.
- Product wedge recommendation.
- Research risks and bias review.

### Privacy-Aware Analytics Rules

- Do not store keystroke content in analytics.
- Use character buckets, not raw abandoned text.
- Do not send sensitive answers to third-party analytics when avoidable.
- Avoid ad retargeting pixels on sensitive pages.
- Treat crisis resource events as sensitive.

---

## Phase 9: Admin Dashboard Specification

### Dashboard Goals

The admin dashboard should help founders, researchers, and trusted operators:

- Monitor completion.
- View anonymized responses.
- Filter responses.
- Export CSV.
- Visualize trends.
- Identify major themes.
- Monitor safety signals.
- Improve questionnaire quality.

### Roles

| Role | Access |
|---|---|
| Owner | All data, roles, exports, configuration |
| Researcher | Anonymized responses, themes, aggregates |
| Analyst | Aggregates, charts, CSV exports without raw text by default |
| Safety reviewer | Safety queue and resource events |
| Viewer | Overview and aggregate dashboards only |

### Page 1: Overview

Widgets:

- Total starts.
- Total submissions.
- Completion rate.
- Median completion time.
- Waitlist opt-ins.
- Share clicks.
- Top exam categories.
- Safety resource opens.
- Response quality distribution.

Charts:

- Submissions over time.
- Completion funnel.
- Segment mix.
- Top drop-off section.

### Page 2: Completion Funnel

Features:

- Landing -> consent -> start -> sections -> submit -> reflection -> waitlist.
- Filter by source, device, exam type, age range, date.
- Compare mobile vs desktop.
- Identify largest drop-off.

Key table:

| Step | Users | Conversion | Median time | Drop-off |
|---|---|---|---|---|
| Landing | count | percent | time | percent |
| Consent | count | percent | time | percent |
| Section 1 | count | percent | time | percent |

### Page 3: Responses

Features:

- Response table.
- Filter by exam, age range, study setup, status, date, quality, derived index.
- Open anonymized response detail.
- Hide or mask sensitive text by default.
- Show consent version and questionnaire version.

Response detail sections:

- Metadata.
- Section answers.
- Derived indices.
- Open text.
- Quality signals.
- Safety flags, if any.

### Page 4: Question Performance

Features:

- Sort by skip rate.
- Sort by drop-off after question.
- Sort by median time.
- Text prompt answer depth.
- Compare question versions.

Actions:

- Mark question for rewrite.
- Add researcher note.
- Flag for removal.

### Page 5: Segments

Segments:

- Exam type.
- Age range.
- Attempt status.
- Study setup.
- Living/study environment.
- High support gap.
- High digital dysregulation.
- High recovery latency.

Visualizations:

- Segment heatmap.
- Cross-tab table.
- Index distribution by segment.

### Page 6: Themes

Features:

- Theme frequency.
- Theme trend over time.
- Theme by segment.
- Anonymized quote examples.
- Human coding status.
- AI-assisted clusters with human review label.

Theme examples:

- Family pressure.
- Hidden loneliness.
- Guilt after rest.
- Fear of bad tests.
- Phone relapse.
- Sleep collapse.
- Directionlessness.
- Shame after repeated failure.

### Page 7: Safety Signals

Features:

- Crisis resource opens.
- High-risk optional disclosures, if collected.
- Spike detection by time/source.
- Safety review queue.
- Safety policy links.

Rules:

- Do not display identifying contact unless user explicitly provided it and policy allows access.
- Do not promise intervention in dashboard copy.
- Log all access.

### Page 8: Exports

Features:

- CSV export.
- JSON export.
- Field selection.
- Date and segment filters.
- Include/exclude raw text.
- Anonymization level.
- Export reason required.
- Audit log generated.

Export levels:

- Aggregate only.
- Row-level without raw text.
- Row-level with anonymized text.
- Restricted raw text export for approved researchers only.

### Page 9: Waitlist

Features:

- Total signups.
- Source breakdown.
- Interest tag breakdown.
- Export emails.
- Unsubscribe status.
- No default linkage to raw answers.

### Page 10: Questionnaire Versions

Features:

- Active version.
- Draft version.
- Change log.
- Question list.
- Section ordering.
- Consent version mapping.
- Performance by version.

### Page 11: Audit Logs

Track:

- Admin login.
- Response detail views.
- Exports.
- Role changes.
- Questionnaire changes.
- Safety queue views.

### Page 12: Settings

Controls:

- Admin roles.
- Feature flags.
- Active questionnaire version.
- App maintenance banner.
- Resource links.
- Data retention parameters.

---

## Phase 10: UI/UX Design System

### Design Intent

The design should feel calm, premium, trustworthy, and human. It should not look like a government form, ed-tech dashboard, medical intake form, or gamified productivity app.

Reference quality:

- Linear: precision and restraint.
- Notion: calm structure.
- Apple: spacing and polish.
- Stripe: trust and hierarchy.
- ChatGPT: conversational ease.

### Visual Identity

Attributes:

- Quiet confidence.
- Emotional safety.
- Clarity.
- Warmth without sentimentality.
- Premium restraint.

Avoid:

- Overly clinical blue.
- Loud motivational gradients.
- Cartoon gamification.
- Dark crisis aesthetic.
- Rank/test-score imagery.
- Decorative clutter.

### Color Tokens

```text
Background: #F7F8F7
Surface: #FFFFFF
Surface subtle: #FAFAFA
Text primary: #1F2428
Text secondary: #667085
Border: #E4E7EC
Accent: #2D7D78
Accent soft: #E6F3F1
Reflection: #4B5EAA
Success: #2F855A
Warning: #B7791F
Danger: #B42318
Focus ring: #2D7D78
```

Usage:

- Accent for progress and primary CTAs.
- Reflection color for insights/results.
- Warning/danger used sparingly and never theatrically.
- Maintain AA contrast.

### Typography

Recommended:

- Primary: Inter, SF Pro, or system sans.
- Body size: 16-18px.
- Question size mobile: 20-24px.
- Section headings: 24-32px.
- Legal/consent minimum: 15px.

Rules:

- No negative letter spacing.
- Do not scale fonts with viewport width.
- Use generous line height.
- Keep text readable in low-light mobile use.

### Spacing

Base unit: 4px.

Guidelines:

- Mobile page padding: 20-24px.
- Desktop content max width: 720-960px for questionnaire.
- Question block gap: 20-28px.
- Section vertical rhythm: 40-64px.
- Tap target minimum: 44px.
- Primary button height: 48-56px.

### Components

Public:

- Landing hero.
- Trust strip.
- Research purpose panel.
- Privacy summary.
- Resource link.

Questionnaire:

- Section intro.
- Question block.
- Single-select option.
- Multi-select option.
- Likert scale.
- Control scale.
- Text area.
- Progress indicator.
- Sticky mobile action bar.
- Autosave status.
- Skip control.

Results:

- Thank-you block.
- Reflection summary.
- Non-diagnostic disclaimer.
- Waitlist CTA.
- Share CTA.
- Resource panel.

Admin:

- Metric card.
- Funnel chart.
- Filter drawer.
- Response table.
- Theme chip.
- Export modal.
- Audit table.

### Interaction Patterns

- One primary action per screen.
- Secondary actions visually quiet.
- Skip is available but not visually dominant.
- Autosave is visible but not distracting.
- Sensitive questions include reassurance microcopy.
- Errors are calm and specific.
- Completion celebration is subtle.

### Accessibility Standards

- WCAG 2.2 AA.
- Keyboard navigable.
- Screen-reader labels for scale controls.
- Visible focus states.
- Reduced motion support.
- Sufficient contrast.
- Plain language.
- No information conveyed by color alone.
- Touch targets at least 44px.
- Form errors associated with fields.

### UX Copy Principles

Use:

- "You can skip this."
- "Saved."
- "This is anonymous by default."
- "This is not a diagnosis."
- "Your answers help us understand patterns students usually hide."

Avoid:

- "Fix yourself."
- "Beat your addiction."
- "Become unstoppable."
- "Only serious students..."
- "You are high risk."

---

## Phase 11: Animation System

### Motion Principles

Animation should feel smooth, premium, purposeful, and calm. It should reduce cognitive load and provide orientation. It must never distract, pressure, or gamify vulnerability.

Principles:

- Motion explains state changes.
- Motion is subtle and fast.
- Motion never blocks progress.
- Motion respects reduced-motion settings.
- Completion feels warm, not explosive.
- Sensitive moments use stillness over flourish.

### Timing Tokens

```text
Fast: 120ms
Standard: 180ms
Slow: 260ms
Page transition: 220-320ms
Celebration: 600-900ms
Easing: cubic-bezier(0.2, 0.8, 0.2, 1)
```

### Page Transitions

Landing to consent:

- Fade out hero content.
- Slide consent content up 8-12px.
- Duration 220ms.

Consent to questionnaire:

- Gentle fade.
- Progress shell appears first.
- First question fades in.

Questionnaire to completion:

- Submit button enters loading state.
- Progress completes.
- Results page fades in with subtle upward motion.

Reduced motion:

- Replace all movement with instant opacity changes.
- Keep loading indicators non-spinning where possible.

### Section Transitions

Between questionnaire sections:

- Current section fades out.
- New section title appears.
- Progress marker advances.
- Duration 180-260ms.

Microcopy:

- "Saved. Next: Loneliness and Support."
- Avoid celebratory language after emotionally heavy sections.

### Question Transitions

For one-question-per-screen mobile flow:

- Next question enters with slight fade.
- No lateral swipe motion that feels like a carousel game.
- Preserve scroll position at top.

For answer selection:

- Option background changes within 120ms.
- Checkmark or selected state appears.
- Multi-select options do not bounce.

### Microinteractions

Primary button:

- Hover: subtle background darken.
- Press: 1px visual compression.
- Disabled/loading: clear, stable state.

Scale selection:

- Selected point fills.
- Label becomes slightly stronger.
- No playful bounce.

Autosave:

- "Saving..." then "Saved" within 1-2 seconds.
- If failed: "Saved on this device. We will retry."

Text area:

- Focus ring.
- Optional character guidance.
- No aggressive countdown unless max length is near.

### Loading States

Initial load:

- Skeleton or calm loading line.
- Avoid spinner-only blank page.

Submit:

- Button label: "Submitting..."
- Prevent duplicate clicks.
- If slow: "Still working. Your answers are saved."

Admin dashboard:

- Skeleton cards.
- Progressive chart loading.
- Empty states with clear next action.

### Progress Feedback

Progress should be reassuring:

- Section count.
- Completed check indicators.
- Estimated time left.
- Autosave status.

Avoid:

- Streaks.
- Countdown pressure.
- Achievement badges.
- Competitive progress language.

### Completion Celebration

Tone:

- Gentle.
- Respectful.
- Warm.

Animation:

- Progress line completes.
- Soft checkmark appears.
- Reflection card fades in.
- No confetti by default.

Copy:

- "Thank you for answering honestly. Your response helps make the hidden parts of student life visible."

### Safety and Sensitive Moment Motion

For crisis resources or severe distress prompts:

- No dramatic red flashing.
- No animated alerts.
- Use calm reveal.
- Keep resource actions visible and stable.

---

## Phase 12: Security and Privacy Review

### Privacy Policy Requirements

The privacy policy must explain:

- What the project is.
- What data is collected.
- What data is not collected.
- How anonymous participation works.
- How optional email is stored separately.
- How responses are used.
- How anonymized data may support research and AI-assisted analysis.
- How long data is retained.
- How deletion requests work.
- How aggregate insights may be shared.
- Who can access raw data.
- Contact for privacy questions.

### Consent System

Consent must be explicit before questionnaire start.

Required consent elements:

- Research purpose.
- Voluntary participation.
- Skip-any-question policy.
- Anonymous by default.
- Data use and analysis.
- No therapy or crisis service.
- Optional waitlist separation.
- Age-sensitive language.
- Resource access.

Consent data to store:

- Consent version.
- Questionnaire version.
- Timestamp.
- Anonymous session ID.
- Region/country if collected.

### Anonymous Participation

Default:

- Firebase anonymous auth or anonymous session token.
- No mandatory account.
- No mandatory email.
- No exact identifying fields.

Optional:

- User can join waitlist after completion.
- Email stored separately.
- Optional deletion/recovery key shown after submission.

Important limitation:

- If the user stays fully anonymous and does not save a recovery key, individual deletion later may not be possible. This must be explained before submission.

### Data Retention Policy

Recommended defaults:

| Data type | Retention |
|---|---|
| Submitted research responses | 3-5 years or until research purpose changes |
| Raw analytics events | 13 months |
| Aggregated analytics | Indefinite if non-identifying |
| Waitlist email | Until unsubscribe or 24 months inactivity |
| Admin audit logs | 2 years |
| Export files | 30-90 days unless archived with approval |
| Deleted-user request record | Minimal proof only |

### Abuse Prevention

Controls:

- Firebase App Check.
- Rate limiting.
- Anonymous auth.
- Honeypot fields.
- Input validation.
- Max text lengths.
- Spam text detection.
- Duplicate response detection.
- Admin export audit logs.
- Least privilege admin roles.

### Research Ethics Framework

Ethical commitments:

- Do not manipulate vulnerable students into disclosure.
- Do not overstate benefit.
- Do not use distress for marketing without explicit consent.
- Do not share individual data with institutions.
- Do not present the product as diagnosis or treatment.
- Do not build addictive engagement loops.
- Include student co-design and advisory review.

For minors:

- Use age-appropriate language.
- Reduce sensitive data collection.
- Consult legal/ethics advisors for consent requirements.
- Do not mix minors with adults in future community features.

### Crisis and High-Risk Handling

If severe distress questions are included:

- Make them optional.
- Explain limits clearly.
- Trigger resource panel after concerning answers.
- Do not promise live monitoring.
- Provide local emergency guidance and trusted-person guidance.
- Log aggregate safety metrics.

### Security Controls

- Deny-by-default Firestore rules.
- Admin MFA.
- Role-based access.
- Separate production/staging projects.
- Secret management.
- Audit all exports and sensitive response views.
- Backups and restore testing.
- Security rule tests.
- Incident response playbook.

### Incident Response

Incident types:

- Data exposure.
- Misconfigured rules.
- Unauthorized admin access.
- Export leakage.
- Abusive submissions.
- Safety incident in future community.

Response:

- Contain.
- Assess data affected.
- Rotate keys/credentials.
- Notify affected parties if required.
- Document root cause.
- Patch process.
- Review with advisors.

---

## Phase 13: Technical Architecture

### Frontend Architecture

Recommended stack:

- Static React/Vite or static Next.js export.
- TypeScript.
- Firebase Web SDK.
- Component-based design system.
- Local autosave using IndexedDB or localStorage.
- Schema validation using a typed validation layer.
- Analytics abstraction to prevent raw sensitive data leakage.

Folder structure:

```text
/src
  /app
    routes
    providers
  /components
    /ui
    /questionnaire
    /layout
    /admin
  /content
    questionnaire
    consent
    resources
  /lib
    firebase
    analytics
    validation
    scoring
    privacy
  /hooks
  /styles
  /types
  /tests
```

### Backend Architecture

Firebase services:

- Firestore for responses, sessions, versions, waitlist, admin config.
- Firebase Auth for anonymous users and admin accounts.
- App Check for abuse prevention.
- Cloud Functions for scoring, export creation, aggregation, and sensitive server-side operations.
- Cloud Storage for export files.
- Firebase Analytics or custom event storage.
- BigQuery export for large-scale statistical analysis.

### Deployment Plan

MVP deployment:

- GitHub Pages for frontend static hosting.
- Firebase project for backend.
- Custom domain if available.
- Environment variables through build process.
- Firestore rules deployed manually or via CLI.

Recommended production evolution:

- Move to Firebase Hosting for preview channels, custom headers, and tighter Firebase integration.
- Use GitHub Actions for build and deploy.
- Separate dev, staging, and production Firebase projects.
- Add rule tests and deployment checks before launch.

### Data Processing Flow

```mermaid
flowchart TD
  A["User answers"] --> B["Client validation"]
  B --> C["Local autosave"]
  B --> D["Firestore write"]
  D --> E["Submitted response"]
  E --> F["Cloud Function scoring"]
  E --> G["Daily aggregation"]
  E --> H["Anonymized text pipeline"]
  F --> I["Admin dashboard"]
  G --> I
  H --> I
```

### Scoring Architecture

Client:

- Can compute temporary reflection hints for immediate UI.
- Must not be source of truth for research scores.

Server:

- Computes derived indices after submission.
- Stores scoring version.
- Recomputes when scoring model changes.

### AI Analysis Plan

AI use cases:

- Theme clustering.
- Open-text summarization.
- Quote anonymization assistance.
- Research report drafting support.

AI restrictions:

- No raw email or identifiers.
- No direct clinical diagnosis.
- No personalized mental health advice in v1.
- Human review before publishing themes.
- Store model and prompt versions.

### Scalability to 1 Million Users

Requirements:

- Use static hosting/CDN for frontend.
- Keep Firestore document sizes small.
- Avoid high-frequency writes per keystroke.
- Aggregate analytics for dashboard.
- Export to BigQuery for heavy analysis.
- Use batched writes where appropriate.
- Avoid hot documents for counters.
- Use Cloud Functions for scheduled aggregation.

### Compatibility Constraints

- Must work on mobile browsers.
- Must tolerate intermittent connectivity.
- Must not require app install.
- Must support anonymous use.
- Must be usable on low-end devices.

---

## Phase 14: Implementation Roadmap

### Milestone 0: Research and Ethics Foundation

Effort: 1-2 weeks  
Dependencies: Founder/researcher availability, advisor review  
Risk: Medium

Deliverables:

- Final questionnaire v1.
- Consent copy.
- Privacy policy draft.
- Safety resource list.
- Research hypotheses and analysis plan.
- Student interview notes from 10-20 users.

Exit criteria:

- Questionnaire tested with real students.
- Ethical boundaries approved internally.
- Sensitive question handling decided.

### Milestone 1: Static Experience Prototype

Effort: 1-2 weeks  
Dependencies: Design system direction  
Risk: Low-medium

Deliverables:

- Landing page.
- Consent page.
- Questionnaire UI prototype.
- Completion/reflection page.
- Waitlist page.
- Mobile responsive behavior.

Exit criteria:

- Usable end-to-end locally.
- No backend required yet.
- 5-10 students complete prototype in usability test.

### Milestone 2: Firebase MVP Backend

Effort: 1-2 weeks  
Dependencies: Firebase project setup  
Risk: Medium

Deliverables:

- Anonymous auth.
- Firestore schema.
- Security rules.
- Autosave.
- Submission flow.
- Waitlist storage.
- Basic analytics events.

Exit criteria:

- End-to-end submission stored correctly.
- Original user can resume on same device.
- Basic security rules tested.

### Milestone 3: Admin Dashboard MVP

Effort: 1-2 weeks  
Dependencies: Data model and admin auth  
Risk: Medium

Deliverables:

- Admin login.
- Overview metrics.
- Response table.
- Filters.
- CSV export.
- Basic funnel view.

Exit criteria:

- Researcher can view completed responses.
- Export is audited.
- Sensitive fields are masked by default.

### Milestone 4: Analytics and Quality Iteration

Effort: 1 week  
Dependencies: Initial pilot data  
Risk: Medium

Deliverables:

- Drop-off reporting.
- Question performance.
- Response quality flags.
- Section timing.
- Source attribution.

Exit criteria:

- Team can identify top 5 questionnaire friction points.
- Questionnaire v1.1 changes are evidence-based.

### Milestone 5: Private Pilot

Effort: 2-3 weeks  
Dependencies: MVP stable  
Risk: Medium-high

Deliverables:

- 100-300 student responses.
- Usability feedback.
- Research quality report.
- Safety review.
- Updated questionnaire.

Exit criteria:

- 60%+ completion rate.
- Clear evidence of top themes.
- No critical privacy/security incidents.

### Milestone 6: Public Research Launch

Effort: 2 weeks  
Dependencies: Pilot success, privacy readiness  
Risk: High

Deliverables:

- Public GitHub Pages/Firebase deployment.
- Creator/community launch plan.
- Research updates page.
- Monitoring dashboard.
- Incident response readiness.

Exit criteria:

- 1,000+ high-quality responses.
- Segment diversity targets met.
- Waitlist signal strong enough to choose next product wedge.

### Milestone 7: Post-Research Product Decision

Effort: 1-2 weeks  
Dependencies: 1,000+ responses and analysis  
Risk: High

Deliverables:

- Research report.
- Persona refinement.
- Segment opportunity ranking.
- Recommended v2 product wedge.
- Investor/advisor memo.

Exit criteria:

- Team chooses one primary next product direction.
- Evidence supports or rejects key founding hypothesis.

### Roadmap Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Low completion | Medium | High | Shorten, improve pacing, better post-submit value |
| Low trust | Medium | High | Strong privacy copy, no early email gate |
| Poor data quality | Medium | High | Quality signals, pilot testing, better wording |
| Ethics concerns | Medium | High | Advisor review, safety resources, skippable sensitive questions |
| Security misconfig | Low-medium | High | Rule tests, least privilege, audit logs |
| Distribution weak | Medium | High | Pre-launch community/creator partners |

---

## Phase 15: Brutal Final Review

### Product Critic Review

Weakness: The platform can still feel like a survey despite the language.  
Improvement: The experience must return value after completion through reflection, validation, and resources.

Weakness: The scope is broad: JEE, NEET, UPSC, CA, university students.  
Improvement: Launch with broad eligibility but analyze segments separately and choose a narrower v2 wedge.

Weakness: "Student resilience platform" is vague.  
Improvement: Define the first intervention around one painful moment, such as recovering after a bad test, wasted day, or phone relapse.

### Startup Investor Review

Concern: Research platforms do not automatically become venture-scale businesses.  
Question: What repeats weekly, who pays, and why does this become defensible?

Potential answer:

- Proprietary student struggle dataset.
- Trusted brand among serious students.
- Personalized recovery and support workflows.
- Ethical institutional aggregate insights.
- Future moderated support network.

Required proof:

- High completion.
- Strong waitlist conversion.
- Clear repeated pain.
- Evidence that students want ongoing help.

### UX Expert Review

Concern: Emotional depth can become emotional burden.  
Improvement:

- Use pacing.
- Keep open text optional.
- Move heavy questions after trust is built.
- End with strength and recovery.
- Use mobile-first input patterns.

Concern: Premium design can feel distant or startup-polished.  
Improvement:

- Use precise, human copy.
- Avoid stock visuals.
- Keep privacy visible.
- Test with students from different English comfort levels.

### Data Scientist Review

Concern: The first dataset will not prove causality.  
Improvement:

- Treat causal diagrams as hypotheses.
- Use validated short-form constructs where possible.
- Track questionnaire version.
- Run longitudinal follow-up later.
- Report correlations carefully.

Concern: Open text is rich but hard to analyze.  
Improvement:

- Build theme taxonomy.
- Use human coding with AI assistance.
- Preserve anonymization and data lineage.

### Psychologist Review

Concern: Some users may have clinical-level distress.  
Improvement:

- Keep non-clinical boundaries.
- Provide resources.
- Avoid diagnosis.
- Add advisor review.
- Be careful with minors.

Concern: Internet addiction framing can shame users.  
Improvement:

- Use "digital dysregulation" or "internet and distraction" in product language.
- Ask function, triggers, and consequences.

### Core Blind Spots

- Parent and family systems are not deeply modeled enough.
- Economic pressure and class differences may be major drivers.
- Gender safety and disclosure patterns may differ significantly.
- Neurodiversity and attention difficulties may be misread as motivation problems.
- Language accessibility may limit reach.
- Coaching center partnerships can create surveillance risk.
- Future community could become unsafe if launched too quickly.

### Final Hypothesis Evaluation

The original loop is plausible:

Pressure -> overwhelm -> loss of control -> anxiety -> avoidance -> internet overuse -> guilt -> performance decline -> lower confidence -> more pressure.

But it is not universally valid. Alternative pathways include:

- Loneliness -> online social compensation -> sleep disruption -> poor study.
- Low autonomy -> resentment -> hidden avoidance -> guilt.
- Poor conceptual clarity -> procrastination -> backlog -> anxiety.
- Perfectionism -> fear of starting -> planning loops -> low progress.
- Sleep debt -> poor attention -> more phone use -> more sleep debt.
- Family pressure -> secrecy -> no support -> deeper distress.
- Attention difficulty -> inconsistent execution -> shame -> avoidance.

The research platform must be designed to discover which pathway fits which student.

### Final Recommendation

Build the research platform as a trust wedge, not as the final product. The most promising long-term opportunity is a student resilience system focused on recovery after setbacks, emotional support without shame, and rebuilding control after avoidance or digital relapse.

Do not launch an open community or AI support product until safety, moderation, privacy, and evidence foundations are stronger.

---

## Source Appendix

Research, market, and technical references used as grounding:

- NTA JEE Main 2025 candidate notice: https://nta.ac.in/Download/Notice/Notice_20250419125449.pdf
- NTA NEET UG 2024 candidate notice: https://nta.ac.in/Download/Notice/Notice_20240604195244.pdf
- UPSC official website and annual reports directory: https://www.upsc.gov.in/
- Internet addiction, loneliness, and academic burnout among college students: https://pmc.ncbi.nlm.nih.gov/articles/PMC10469855/
- Academic procrastination and internet addiction among students: https://pmc.ncbi.nlm.nih.gov/articles/PMC10461160/
- I-PACE model for internet-use disorders: https://pubmed.ncbi.nlm.nih.gov/27590829/
- Updated I-PACE model: https://pubmed.ncbi.nlm.nih.gov/31247240/
- Self-Determination Theory education overview: https://selfdeterminationtheory.org/topics/application-education/
- APA overview of self-determination theory: https://www.apa.org/research-practice/conduct-research/self-determination-theory.html
- Social support and mental health among students: https://pmc.ncbi.nlm.nih.gov/articles/PMC10915202/
- Systematic review on social support and college student mental health: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0325212
- UCLA Loneliness Scale reference material: https://backend.fetzer.org/sites/default/files/images/stories/pdf/selfmeasures/Self_Measures_for_Love_and_Compassion_Research_LONELINESS_AND_INTERPERSONAL_PROBLEMS.pdf
- Maslach Burnout Inventory student version overview: https://www.mindgarden.com/313-mbi-general-survey-students
- PIUQ short-form validation: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0159409
- APA advisory on adolescent social media use: https://www.apa.org/topics/social-media-internet/health-advisory-adolescent-social-media-use
- APA App Evaluation Model: https://www.psychiatry.org/psychiatrists/practice/mental-health-apps/the-app-evaluation-model
- WHO and UNICEF guidance on child and youth mental health care: https://www.who.int/news/item/09-10-2024-who-and-unicef-launch-guidance-to-improve-access-to-mental-health-care-for-children-and-young-people
- UNICEF childhood in a digital world report: https://www.unicef.org/innocenti/reports/childhood-digital-world
- Firebase privacy and security: https://firebase.google.com/support/privacy
- Cloud Firestore data model: https://firebase.google.com/docs/firestore/data-model
- Firestore security rules: https://firebase.google.com/docs/firestore/security/get-started
- Firestore indexes: https://firebase.google.com/docs/firestore/query-data/index-overview
- Firebase Analytics events: https://firebase.google.com/docs/analytics
- Firebase App Check: https://firebase.google.com/docs/app-check
- Firebase anonymous authentication: https://firebase.google.com/docs/auth/web/anonymous-auth
- Firebase Hosting GitHub integration: https://firebase.google.com/docs/hosting/github-integration
- GitHub Pages: https://pages.github.com/
- Forest official website: https://forestapp.cc/
- Habitica official website: https://habitica.com/
- StudyTogether official website: https://www.studytogether.com/
- Discord Safety Center: https://discord.com/safety

---

## Handoff Note

All 15 specification phases are complete. The next decision is whether to proceed from strategy/specification into code generation for the actual research platform.
