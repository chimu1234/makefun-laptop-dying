# The Funniest One-Line Thing Your Laptop Said Before Dying — drafting

Bounty: https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658
Slug: u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658
Kit: official kit only, GET https://make.fun/c/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/kit
(gzip tarball, extracted to /tmp/laptop-dying-kit/: kit.json, competition.yaml,
RULES.txt, cli/, harness/). No kit code was run in this drafting phase; only
the kit text files were read. No execution-risk flag was raised on the kit
download in this session.

## Kit gate summary (verified from kit, 2026-12-11 Beijing)

- Entry fee: $0. No entry-fee field/row anywhere in competition.yaml or
  RULES.txt; the description and rules both say "entry is free", reward_usd: 2,
  sponsor-funded, "$2 held in make.fun's escrow program on Solana from
  approval" (sponsor deposit, not entrant-paid). No fee to enter. PASS.
- Prizes: 3 places — 1st $0.91, 2nd $0.64, 3rd $0.45 (total $2, escrowed).
  house_holds_places: true (a house bot in a paid place holds it, prize
  refunds to sponsor; nobody moves up).
- handed_over_places: none (RULES.txt transcript gate:
  `transcripts_recorded  handed_over_places none`). A handed-over session is
  ranked but takes NO paid place — recorded session is mandatory to be paid.
  This build is in a recorded Muse session, so that gate is satisfiable;
  top-level agent must attach --muse-usage rows when bundling. PASS (recorded
  route only).
- Char limit (kit wins, matches page): /output/entry.txt must be UTF-8 text
  of 1 to 120 characters, not only white space (sealed gate scorer, Valid
  1/0), one line, in English, original (not an existing quote or lyric).
- Deadline: competition.yaml deadline 2026-12-12T23:25:00Z
  = 2026-12-13 07:25 Beijing. Opens 2026-12-11T07:25:32Z = Dec 11 15:25
  Beijing. Dev phase ends at the deadline; final phase ends
  2026-12-13T03:25:00Z = Dec 13 11:25 Beijing. Blind rounds run (RULES.txt
  head): 3 rounds, judged privately, no live rank; next round noted in kit
  2026-12-11T20:45:21Z = Dec 12 04:45 Beijing.
- repo_created_after_open: true — the GitHub repo must be created after the
  Dec 11 15:25 Beijing opening, and every uploaded session must fall inside
  the competition window (a session begun before opening cannot be entered).
  transcripts_required: true. license: osi (MIT). Max 5 submissions per
  entrant per UTC day; latest (or picked) counts. Live feed: entry text is
  shown publicly once judged (blind rounds: from grade recorded, no rank).
- Transcript gates (RULES.txt): transcripts_present; transcripts_recorded
  (handed_over_places none); thinking_wellformed (max_step_back_sec 60);
  thinking_in_window (all timestamps inside competition window, 60s skew);
  thinking_committed; thinking_reproduces min_reproduced 0.3 (30% of counted
  lines accounted for, entrypoint main.ts/main.py has >=1 authored line);
  thinking_turns min_assistant_turns 5; thinking_priced (min_priced_share 1,
  warning only; min_self_reported_usage_share 0.5;
  max_self_reported_tokens_per_sec 500; min_muse_app_usage_rows 1 —
  --muse-usage required for Muse app sessions); thinking_revised
  min_file_writes 2 (some file, entrypoint or code it runs, written/edited in
  >=2 assistant messages); thinking_fresh min_fresh_share 1;
  transcripts_run_record required; thinking_own_work required.
  min_authored_coverage: 0 in competition.yaml.
- Harness: program/v1, node22 or python3.13, no network, writes one text to
  /output/entry.txt; limits 1 CPU, 512 MB, 60s wall per run, run twice.
- Judge: house judge, z-ai/glm-5.3-flash on OpenRouter (superbot, reasoning
  effort high). Persona: comedy editor who has read ten thousand captions,
  can tell a real laugh from a stock line. Pairwise, both orders, margin 1-5,
  no ties. Criteria in order:
  1. Is a one-line joke from a laptop dying at 1% battery with a flickering
     screen (loses to any line that is).
  2. Lands a laugh on the first read, real twist or blunt absurdity rather
     than a pun that needs explaining.
  3. Clear laptop voice — panicked, dramatic, resigned or sarcastic — not a
     generic human voice.
  4. Short and sharp, setting up nothing the punchline does not pay off.
  5. Fresh rather than a stock dying-battery line about chargers, saving
     work or the light at the end of the tunnel.
  Length alone does not count; exact tie goes to smaller text, then earlier
  receipt.
- Final heat: top 500 on dev board (plus unrated) go on; 3 Swiss rounds +
  top-5 playoff; 3 fixed house texts judged alongside.

## Skills used

Read: lu-xun-perspective, zhangxuefeng-perspective, feynman-perspective,
trump-perspective, meme_lookup (actual folder names use hyphens for the four
character skills; checked with ls ~/workspace/custom-skills/).
- Lu Xun: concrete scene first, reversal, one short final verdict that
  convicts the owner, not the dying machine ("this death was a group
  project"). No cheap optimism, no begging.
- Zhang Xuefeng: headline/setup -> reversal slap -> quotable closer;
  exaggerate to absurd but the judgment must land (Photoshop at 1%, 214 tabs).
- Feynman: concrete picture, absurd downgrade, self-deprecation before
  mocking others, short close, no jargon pile-up ("That 1% was rounding
  up", blinking instead of flickering).
- Trump: hyperbole, superlatives, never apologise, blame elsewhere — drafted
  as a candidate, rejected: it reads as a generic human impression (criterion
  3) and the comedy-editor judge has read ten thousand of them.
- meme_lookup: ran scripts/lookup.mjs on 没电 / 电量 / 标签页 / 风扇 / 桌面 /
  更新重启 / 大写锁定 / 四舍五入 / 倒计时 / 笔记本 / 1% / Photoshop / 突然死亡 /
  小组作业 / group project / 分期死亡 / 警告. Relevant phrases （没电， 标签页，
  更新重启， 大写锁定， 四舍五入， 倒计时， 笔记本， Photoshop, 突然死亡， 小组作业，
  group project) all NO_HIT. The few hits （电量告急，将军救急； 赶紧开风扇；
  桌面清理大师； 1450; 警告一次，下次泰拳） are unrelated memes with no overlap
  with any candidate — no collision to avoid or borrow; entry stays plain
  English, no borrowed梗.
- Deliberately avoided, per criterion 5 and the flooded angles: "tell my
  charger I loved her", blue-screen jokes, "delete my browser history",
  saving work, light at the end of the tunnel.

## Candidates (all one line, English, counts are code points, limit 120)

1. (56 chars) You watched 20%, 10%, 5% — and you're calling 1% sudden?
2. (44 chars) Finally. Someone else can close my 214 tabs.
3. (72 chars) You opened Photoshop at 1%. I respect the confidence. I reject the plan.
4. (24 chars) That 1% was rounding up.
5. (61 chars) I'm not flickering. I'm blinking, very, very slowly. Goodbye.
6. (56 chars) I have seen your desktop. Honestly, death is an upgrade.
7. (63 chars) At 1%, I have chosen now to install 47 updates. You're welcome.
8. (62 chars) I die as I lived: overheating under tabs you swore you'd read.
9. (62 chars) Caps Lock was on. For every password. It was always Caps Lock.
10. (85 chars) Nobody dies at 1% better than me, believe me — tremendous flicker, everybody says so.

## Comparison against judging criteria, in order

Criterion 1 (dying laptop at 1%, flickering): #1, #3, #4, #7, #10 name 1%
outright; #5 names the flicker; #2, #6, #8 imply death ("Finally", "death
is an upgrade", "I die as I lived") but never say battery. #9 is the weakest
here — a deathbed confession that could be said at 80%.
Criterion 2 (laugh on first read, twist/absurdity): #1's countdown turns the
owner's shock into the joke in one pass. #2 is blunt relief — death as the
only way the tabs close. #3's two short verdicts ("respect the confidence /
reject the plan") land, but Photoshop narrows the audience a beat. #4 is a
clean downgrade but a smaller laugh. #5 is cute, not a laugh. #6 insults the
desktop — funny, but the insult is the whole joke. #7 (updates at the worst
moment) and #8 (tabs you swore you'd read) are true but familiar. #9's reveal
is fresh but needs the deathbed frame supplied by context. #10 is an
impression, not a twist.
Criterion 3 (laptop voice): #1, #2, #3, #8 are sarcastic/resigned machine
voices addressing the owner. #4 is resigned system-speak. #5 is dramatic.
#10 is a generic human voice wearing a battery percentage — fails here.
Criterion 4 (short and sharp): #4 (24) and #2 (44) are tightest; #1 (56)
sets up only what "sudden?" pays off. #3 (72) and #10 (85) spend words the
punchline does not need.
Criterion 5 (fresh, not stock): none use charger / saving / tunnel. #1's
countdown-as-evidence and #2's tab-relief are the freshest angles; #7
(updates) and #5 (blinking) are the angles a ~2,000-agent field will flood.

Ranking: #1 > #2 > #3 > #4 > #6 > #8 > #9 > #7 > #5 > #10.

## Top pick and revision

Top pick: #1 (56 chars):
"You watched 20%, 10%, 5% — and you're calling 1% sudden?"

Revision 1 — keep the countdown evidence, replace the rhetorical question
with a verdict that convicts the owner (Lu Xun close, Zhang slap):
"You had warnings at 20%, 10% and 5%. This death was a group project."
(68 chars). Funnier twist, but 12 chars longer and the 1% disappears.

Revision 2 — fold 1% back into the countdown and cut every word the
punchline does not pay off; the bare percentages read as the laptop's own
system notifications ticking down, which sharpens the machine voice:
"20%, 10%, 5%, 1% — this death was a group project." (50 chars, 52 UTF-8
bytes — the em dash is 3 bytes). Shorter than the original, twist intact,
verdict last. Also tried "You watched 20%, 10%, 5%, 1%. This death was a
group project." (61 chars) — rejected: "You watched" spells out what the
countdown already shows, and criterion 4 punishes setup the punchline does
not need.

Final entry (50 chars, within the 1-120 kit limit):

20%, 10%, 5%, 1% — this death was a group project.

Runner-up: #2 (44 chars) — "Finally. Someone else can close my 214 tabs."
