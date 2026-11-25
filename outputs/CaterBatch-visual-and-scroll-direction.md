# CaterBatch · Art direction and scroll storyboard

**Recommended direction: The kitchen pass.** The visual anchor is the rail where a chef reads the next prep ticket. Its horizontal line can organize a photograph, separate committed production from adjustable production, or hold the four service stages. The ticket can leave the rail and become the exact record a director exports. This gives the site a recognizable object and a reason to move it.

## Reference study

Research combined Perplexity’s high research preset, primary-source pages and direct browser inspection of two scrolling demonstrations. The observed behaviors below belong to the cited references. Distances, timing, backgrounds and page treatments proposed for CaterBatch are design specifications.

| Reference | What happens and why it matters | CaterBatch application |
|---|---|---|
| Horizontal Scrolling Section, Bramus / Cameron Knight | In the browser, the opening is a warm grey field with an oversized serif heading. Scrolling down brings in a black gallery. Its text moves off the left while a large photo enters from the right, with a sliver of the next image visible. The author’s implementation pins the viewport and translates the strip only as far as its last edge. | Give the offer suite one bounded horizontal passage. Keep all four names in a persistent index. Use the visible edge of the next artifact as a cue. Release at the fourth offer. [Live demo and implementation](https://scroll-driven-animations.style/demos/horizontal-section/css/) |
| Stacking Cards, Bramus / CodeHouse | Scrolling vertically brings broad split-image panels onto a plum ground. The earlier panel recedes and stays visible as a thin edge above the new one. Midway, the third panel covers part of the second. Overlap communicates sequence but obscures details a reviewer may need. | Use the overlapping edges for the *narrated* prep-ticket revisions. In the actual workbench, give both plans full-sized adjacent surfaces and independent source access. [Live demo and implementation](https://scroll-driven-animations.style/demos/stacking-cards/css/) |
| Vitsœ 606 | The product introduction leads into adaptability and a personal planning service. The local index offers Gallery, Structure, Shelves and prices, and How to start. Buyers can move between a finished environment, the parts and the purchase conversation. | Move from dining-hall photography to an annotated oven rack to a legible example prep sheet. Product pages get a local index for inputs, workflow, example and scope. [Vitsœ 606](https://www.vitsoe.com/us/606) |
| RATIONAL iCombi Pro | The product architecture gives benefits, functions, technical details, applications and live experience distinct entry points. A kitchen operator can follow the physical task they recognize. | Name constraints in kitchen units: pans, rack slots, service windows and assigned cooks. Frame equipment at working height and show where the proposed quantity fits. [RATIONAL iCombi Pro](https://www.rational-online.com/en_us/icombi-pro/) |
| Linear Asks | The product story follows requests from their origin into triage and review. The documented decision actions give a status a practical consequence. | Anchor BP-017 to its incoming count revision. Put the proposed change, reviewer, decision history and next action within the same case. [Linear Asks](https://linear.app/asks) · [Linear triage documentation](https://linear.app/docs/triage-manage-unplanned-work) |
| Apple AirPods Pro | A product-led opening precedes a highlights sequence. Each highlight uses a different kind of visual: a person in context, a paired device, an internal detail. The page also offers film as a separate choice. | Change visual scale with the question: kitchen-wide photograph, cropped prep slip, measured rack diagram, evidence record. A visitor can inspect the case immediately. [AirPods Pro](https://www.apple.com/airpods-pro/) |
| SchoolCafé Production | The vendor page pairs forecasting and planning with production records, shift imagery and leftover disposition. These are already recognizable foodservice workflows. | Use concrete artifacts that practitioners can challenge. Anchor differentiation in a test of the late-count decision against the buyer’s current practice. [SchoolCafé Production](https://www.schoolcafek12.com/product/production) |

## Three visual territories

| Direction | Hero, composition and materials | Signature motion and best use |
|---|---|---|
| **The kitchen pass · recommended** | Wide, low-angle pass photograph in warm side light. White prep ticket, brushed metal rail, generous editorial serif. | A ticket revision exposes a decision. Strongest connection between the physical kitchen and a software buyer’s evidence. |
| **Production drawing** | Orthographic rack elevation occupies most of a chalk-white page. Fine graphite rules, measured slot spacing and small rust-colored annotations. | Visitors scrub between loaded rack configurations. Excellent for product detail and equipment constraints. A whole site in this style would need human context on the buyer and company pages. |
| **Service almanac** | A linen-bound service calendar opens across two pages. Campus, stadium and workplace photographs sit beside dates, menu notes and attendance curves. | Turning from one comparable service to the next reveals differences. Best suited to Service Review, results and the four-week protocol. |

## Brand and visual system

**Mark.** Build a compact C around two parallel horizontal pan rims, with an open right edge. Pair it with a mixed-case CaterBatch wordmark. Use the isolated mark for the favicon and app icon. For production, deliver primary, reverse and monochrome vectors, 16/32 px tests and an Apple touch icon. Keep one rim-width of clear space. Use opaque ink on cream or cream on dark bottle green.

**Typography.** Instrument Serif Regular for editorial titles, including sentence-case headlines. Use Instrument Sans for copy and controls, with IBM Plex Mono for source IDs, time, units and revision numbers. Desktop hero 76–98 px at 0.98–1.04 line height; mobile 48–56 px. Body 17–19 px at 1.5. Product/UI text 15–16 px. Keep source labels at least 13 px and limit editorial line length to about 60 characters. Self-host licensed subsets and include notices. Confirm final weights against actual rendering.

| Role | Color | Use |
|---|---|---|
| Porcelain / white | #F7F4EC / #FFFFFF | Public canvas and evidence sheets |
| Ink / bottle green | #202923 / #163F34 | Text, brand, primary action and evidence chapter |
| Sage / steel | #DCE5D8 / #CED6D3 | Product fields, equipment surfaces and diagrams |
| Tomato / amber | #9D3B24 / #77530E | Count revision and unresolved state, always with words or symbols |
| Approval / focus | #225B45 / #176B85 | Recorded decision and visible keyboard ring |

**Composition.** Build on 12 columns at desktop, 4 on mobile. At 1440 px use 72 px side gutters, up to 1296 px for diagrams, 640 px for reading and 520 px for forms. At 390 px use 20 px gutters. Use 96–128 px between homepage chapters, 56–72 px on mobile. Buttons have a 44–48 px minimum target. Use an 8 px radius for controls, fine rules on paper surfaces and one soft lower-edge shadow only where a sheet overlaps. Keep both CTA labels visible on entry.

**Imagery.** Commission or generate original documentary-style kitchen scenes. Lead with food in service-sized pans, real handling space, readable scale and a plausible service layout. Use clean macro crops of the prep rail, scale, rack and ticket clamp for secondary pages. On dark chapters, keep text on a solid surface beside the image. All UI, charts, diagrams, captions and copy are original. Record rights and licenses for each asset and retain originals.

## Homepage choreography

Percentages below refer to progress through the named section, never the whole page. Downscroll advances the illustrated story. Only an intentional control changes a workbench record.

| Chapter and background | Entry → middle → exit | Reverse, short-screen and reduced-motion behavior |
|---|---|---|
| **Hero · porcelain + working kitchen photo** | First paint shows headline, both CTAs and uncropped ticket reading “Lunch / 360 covers.” At 10–45% the foreground ticket moves 12 px toward the text column. At 45–75% its dated 300-cover revision appears beneath the original. The photo leaves with the page. | Ticket retraces on up-scroll. At narrow widths use a still crop below the headline and both dated values side by side. |
| **Problem · warm ruled paper** | As a drawn line reaches the first batch, its six pan marks turn solid. Beyond the line, the second six remain outlined. The count revision arrives above the open batch. End on the question of what can still change. | Commit markers remain legible in either direction. A stacked “already committed / still adjustable” diagram serves short and reduced-motion views. |
| **Suite · brushed-steel field and image windows** | Enter vertically to an index showing all four names. On wide/tall screens, pin the index and move the offer strip horizontally: service-window chart → rack elevation → scale and shift log → paired menu sheets. Each panel carries one output, scope unit and direct page link. Finish flush with the last panel, then release. | Up-scroll retraces the strip. Index links, previous/next and “Skip to lunch case” bypass the sequence. At 390 px use four normal-flow cards. Keyboard focus must bring the corresponding offer into view. |
| **Evidence · dark bottle green, white slips** | In the first third, lock the 180 committed portions in place. In the middle, align original and revised estimates along the same baseline. In the last third, highlight six vs four proposed pans and show the equipment/staff check. The two plans stay visible together. | Scroll revisits the illustrated stages. Tap anchors expose the full comparison directly. The static version presents all three stages, source labels and case link. |
| **Staff review · chalk-white evidence table** | Three compact handoff slips enter in reading order. The proposal and constraint note tuck behind the example decision. A separate amber slip stays visible for BP-018. “Inspect the reviewer action” enters after the example decision and remains in ordinary flow. | Entrances run once. In reduced motion show the slips as adjacent or stacked records. Approval in the workbench always requires an explicit user action. |
| **Use cases · three architectural crops** | Campus opens with dining-hall doors, stadium with a concourse plan, workplace with a two-sitting seating diagram. Selecting a context replaces its photograph, constraint and relevant product link together. | Buttons operate by keyboard and touch. Preserve chosen context on scrolling. Use all three labeled links in the fallback. |
| **Pilot · pale sage calendar** | Four weeks align into alternating comparable services as the protocol enters view. Reveal metric names, units and missing-data states. Hold a static scope card beside the budget-owner CTA. | The calendar remains readable on return. On mobile, weeks become rows. Reduced motion starts at the fully labeled scorecard. |
| **Contact and footer · porcelain into solid ink** | The rule that held the hero ticket becomes the divider above contact, privacy and sources. Use ordinary document flow, visible links and a quiet wordmark. | No pinned ending. Direct anchors land below the header. |

### Secondary-page motion

| Pages | Trigger and visible result | Fallback and exit |
|---|---|---|
| Cover Forecast | Enter the chart to reveal the original estimate, then the dated revision. Selecting a service window highlights its underlying observations. | Text table with source/version, estimate and window. Finish at the Batch Planner handoff. |
| Batch Planner | Select Plan A/B to fill six/four slots on the second rack; the committed rack and available slot count stay fixed. | Numbers and a plain comparison table remain visible. Open the separate workbench. |
| Service Review | Select a serving point to align production, shortages and weighed surplus on a shared shift log. Missing weight is shown as “Awaiting weigh-in.” | Station selector and text totals; proceed to scorecard. |
| Menu Mix | Selecting either menu shifts the comparison rule across demand, cost and shortage risk; missing yield stays visibly unresolved. | Two stacked menu summaries with common units; proceed to Cover Forecast. |
| Platform and product index | Scroll advances a source revision through the four modules. The active handoff gains a label showing what the next module receives. | Numbered handoffs with normal links. |
| Why change, solutions and operating environments | Use one measured reveal on the log, seating map or time bands. The problem page ends with the physical decision; solution pages end with the relevant offer. | Same sequence in normal vertical flow. |
| Company, partners and resources | Editorial image or diagram enters once. Article anchors move to each annotated source and preserve reading position on return. | Complete image and HTML captions. |
| Results, pricing, protocol and pilot | Reveal the scorecard once; scope and pricing remain stationary as visitors read or enter information. | Simple table/definition list. Form validation moves focus only on submit. |
| Workbench, simulated account, auth, contact, sources, legal and 404 | Use transitions only for selection, validation or a completed action. Show a persistent state label, update history and announce a local decision once. | Instant state changes; link to the next appropriate action. |

### Interaction specification

- Primary buttons draw a narrow light line along the lower edge and advance the arrow 3 px on hover/focus. Press moves by 1 px. Keep labels fixed. Use about 160 ms for button transitions and 240–320 ms for editorial entries.
- Offer focus highlights its corresponding diagram. Source focus highlights the proposed finding that cites it. Tap/click opens the same explanation and Escape closes the disclosure.
- Give statuses text and icons: clock for pending, signed tick for approved, open circle with reason for blocked. Make disabled actions explain their missing prerequisite.
- Use native vertical scrolling. Suggested implementation uses React and GSAP ScrollTrigger for the single coordinated offer rail. Measure actual strip travel after fonts and responsive layout settle. Release pin on route change; disable it below roughly 960 px wide or 700 px tall. A visitor can skip to any offer or directly to the case.
- Serve poster images with reserved dimensions, load later media near the viewport and stop offscreen motion. Respect reduced motion and keyboard focus. In the phone layout, compare screenshots at 390 px and check the same case at 1440 px before approving implementation.

## Art and capture list

1. Kitchen-pass hero, horizontal and portrait crops, with live HTML type and both CTAs.
2. Illustrated commitment line and two dated prep tickets with identical first-batch quantities.
3. Four original product artifacts: attendance chart, rack diagram, weigh-in ledger and paired menu sheets.
4. Campus, stadium and workplace environment images/diagrams, each showing its own demand pattern.
5. Full fictional workbench, including sources, unresolved case, human decision and sample export. Capture a real rendering rather than recreating a dashboard in an image tool.
6. Blank four-week evaluation scorecard with units and “To agree” thresholds. Only real authorized results can populate a public outcomes story.
