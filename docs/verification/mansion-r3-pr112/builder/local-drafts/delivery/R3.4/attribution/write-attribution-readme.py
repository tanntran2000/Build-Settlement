import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")
root = Path(__file__).resolve().parent
delivery = root.parent.parent
run = root / "run-first"
read = lambda path: json.loads(path.read_bytes())
cpu = read(run / "profile-summary.json")
tail_data = read(root / "normal-tail-summary.json")
work = read(root / "work-summary.json")
head = "a47773e4ca7f01e3e61f3f33512e227d4e281361"
tree = "dffc95743124881560bb4133089cd6cb5143d4f0"
base = "ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb"
base_tree = "1b9a6b1a892f188400379539a1806c31b90dc0d7"
plan_hash = "657e3b75851bcf5352ea39beb6babbd3d1bce017a152bfedc98a8b6fa70dd841"
plan = delivery.parent / "binding-plan-fb57e14.md"
env = (root / "profile-first-environment.txt").read_text(encoding="utf-8")
assert hashlib.sha256(plan.read_bytes()).hexdigest() == plan_hash
assert all(v in env for v in (head, tree, base, "Dispatch branch and payload audit exit: 0", "Paired CPU and GC profile exit: 0",
                              "Normal sampled allocation profile exit: 0", "Listener count on ports 4173/4174: 0",
                              "Keep-awake enabled", "Keep-awake released"))
assert subprocess.check_output(["git","status","--porcelain"]) == b""
assert subprocess.check_output(["git","rev-parse","HEAD","HEAD^{tree}"]).decode().splitlines() == [head,tree]
def f(x):
    return f"{x:.4f}"
def delta(x):
    return f"{x:+.4f}"
def fn(x):
    return "\x60"+x.replace("|","\\|")+"\x60"
def section(text):
    return text.strip() + "\n\n"
def table(lines):
    return section("\n".join(lines))
def emit(path, message):
    path.write_text(message, encoding="utf-8", newline="\n")

timing = [
    "| Difficulty | Side | n | Mean wall | Wall median | Wall p95 | Mean sampled GC | Main-thread CPU mean |",
    "|---|---|---:|---:|---:|---:|---:|---:|",
]
for d,p in cpu.items():
    for side,row in p["timing"].items():
        wall = row["wall"]
        gc_trace = row["profileMsPerDispatch"]["garbageCollector"]
        timing.append(f"| {d.title()} | {side} | {row['n']} | {f(wall['mean'])} | {f(wall['median'])} | {f(wall['p95'])} | {f(gc_trace)} | {f(row['threadCpu']['mean'])} |")

tables = []
for d,p in cpu.items():
    for metric,title in (("Self","self"),("Total","inclusive")):
        compare = p["paired"]["topBy"+metric]
        control = {r["name"]:r for r in p["control"]["rows"]}
        lines = [
            f"### {d.title()} {title} time\n",
            "| Function | Base | Head | Head minus base | A2 minus A1 |",
            "|---|---:|---:|---:|---:|",
        ]
        key = 'self' if title == 'self' else 'total'
        for row in compare[:8]:
            name = row["name"]
            control_delta = control.get(name,{}).get(key+"Delta",0)
            lines.append(f"| {fn(name)} | {f(row['base'][key])} | {f(row['head'][key])} | {delta(row[key+'Delta'])} | {delta(control_delta)} |")
        tables.append(table(lines))

tail = [
    "| Side | p95 | p95 tail n | GC overlaps | Mean GC overlap in tail | Mean GC overlap below p95 | Mean tail wall | Mean tail thread CPU | At or above base p95 |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---:|",
]
heaps = [
    "| Side | Sampled V8 allocation bytes per dispatch | Top sampled allocation sites (bytes per dispatch) |",
    "|---|---:|---|",
]
for side,r in tail_data['tail'].items():
    p = r["ownP95Tail"]
    tail.append(f"| {side} | {f(r['p95'])} | {p['n']} | {p['gcHits']} | {f(p['meanGcOverlapMs'])} | {f(r['other']['meanGcOverlapMs'])} | "
                f"{f(p['meanWallMs'])} | {f(p['meanThreadCpuMs'])} | {r['baseP95Tail']['n']} |")
    a = tail_data['heapTotals'][side]
    sites = ', '.join(f"{fn(n['fn'])} {n['bytesPerDispatch']:,.0f}" for n in a["topSites"][:3])
    heaps.append(f"| {side} | {a['sampledBytesPerDispatch']:,.0f} | {sites} |")

counts = [
    "| Per dispatch, same for Normal and Easy | Base | Head |",
    "|---|---:|---:|",
]
fields = [
    ("liveValidation","Live Character Life validations"),("npcRows","NPC rows validated"),("profileRows","NPC profile rows validated"),
    ("playerRows","Player/profile validations"),("mansionState","Mansion state checks"),("mansionStructure","Mansion structure checks"),
    ("mansionRooms","Room row validations"),("roleSeatRows","Mansion occupant rows in cap validation"),
    ("npcLifeRows","NPC Life rows"),("householdRows","Household rows"),("advancedContracts","Contracts decremented"),("birthdays","Birthdays"),
    ("crimePrepare","Crime preparation"),("crimeResolve","Crime resolution"),("crimeEventBranch","Crime event"),("robberyDraw","Robbery draw"),
    ("paidHomes","Paid homes"),("mansionOpeningRooms","Opening terms room rows"),("termsRosterRows","Opening terms roster rows"),
    ("evaluatedRoleFits","Role fits priced"),("rosterOverlapComparisons","Closing roster role comparisons"),
    ("closingTermsRebuild","Closing terms rebuilds"),("activeRoleReads","Shared active-role predicate calls"),
    ("manorRoleLust","Intimate rows supplying Lust Points"),("needsUpdates","Needs updates"),("stressPenaltyCalls","Stress penalty calculator calls")
]
for field,label in fields:
    a,b = work["normal"]["base"][field],work["normal"]["head"][field]
    assert (a,b) == (work["easy"]["base"][field],work["easy"]["head"][field])
    counts.append(f"| {label} | {a} | {b} |")
clones = [
    "| Difficulty | Clone calls per side | Serialized payload bytes per side | Ordered per-call trace SHA-256 |",
    "|---|---:|---:|---|",
]
for d,r in work.items():
    clones.append(f"| {d.title()} | {r['cloneCalls']} | {r['cloneJsonBytes']:,} | {fn(r['cloneSequenceSha256'])} |")
normal_work=read(run/"normal-work.json")
easy_work=read(run/"easy-work.json")
assert normal_work["base"]["tiles"] == normal_work["head"]["tiles"] == 75
assert easy_work["base"]["tiles"] == easy_work["head"]["tiles"] == 75
hold_doc = f"""# Mansion R3.4 Correction 14 attribution

**HOLD, perf fix round 1 of 2.**

Owner T\u00e2n, verbatim, \u201c\u0110o nguy\u00ean nh\u00e2n tr\u01b0\u1edbc\u201d. Correction 14 plan SHA-256 {fn(plan_hash)}. [Binding plan](../../../binding-plan-fb57e14.md)

- Base {fn(base)}, tree {fn(base_tree)}. Candidate {fn(head)}, tree {fn(tree)}, clean on {fn('feat/mansion-needs')}.
- The [unprofiled Correction 13 HOLD](../R3-PERF-HOLD.md) is the acceptance result. Normal exceeded its pooled median, block median and pooled p95 limits. Easy exceeded its pooled median limit. Isolated {fn('runMansionWeek')} passed at 0.0046 ms in each difficulty.
- This round recorded attribution at that exact head. Gates 1\u20137, full smoke and push remain pending the performance decision.

## Attribution decision

The largest profile shifts sit in shared validation and clone stacks. Normal moves {fn('hasWeeklyKeys')} self time by -0.6554 ms and {fn('isWorldNpcList')} inclusive time by +7.1418 ms. Easy moves those NPC-list inclusive samples by -9.8735 ms. On Easy the {fn('structuredClone')} wrapper loses 6.8198 ms of self samples while its shared caller {fn('executeWorldNpcCityCommand')} gains 6.3576 ms of self samples and loses 0.2633 ms inclusive. Wrapper visibility and inlining can change which frame carries those samples. The exact same clone payloads, row counts and event branches support interpreting these as shared-path or sampling shifts.

Measured R3 work includes {fn('mansionTerms')} at +0.0189 ms Normal and +0.0209 ms Easy inclusive, {fn('runMansionWeek')} at +0.0062 and +0.0114 ms inclusive, and {fn('isMansionState')} at +0.0461 and -0.0170 ms inclusive. The recorded R3 additions implement role pricing, renewal-aware eligibility, needs or room effects. The roster comparison runs 100 times on each side and the closing rebuild runs zero times. The tiny second penalty calculation is the existing {fn('needsWeek')} return value. The work trace and sampled costs do not identify an avoidable R3 change for the paired miss.

The Normal profile had a shorter head p95 (120.4462 \u2192 104.1189 ms) and similar GC overlap (13/20 \u2192 14/20 tail dispatches, mean overlap 3.3849 \u2192 3.0996 ms). The separate allocation estimate rises from 37.55 MB to 37.71 MB per dispatch (+0.44%). The largest allocation sites on both sides are shared NPC Life and descriptor validation. The positive p95 delta from the unprofiled run remains unattributed. Correction 14 item 3/4 therefore returns HOLD at the same code head.

## Method and original artifacts

Each CPU side has 16 alternating AB/BA blocks with a matched A/A control and 24 dispatches per side per block. V8 sampled at a requested 500 \u00b5s interval. Each cohort prepared 24 fixture clones before starting the sampler and checked output digests after stopping it. Every profiled dispatch returned the same result digest as its side of the original unprofiled run. The profiler, cohort scheduling, GC observer and retained cohort results can change the timing and allocation lifetime. Use these numbers for attribution. The Correction 8 calculation and input series are preserved in the original HOLD.

Both portable codecs decoded the exact R2 100-NPC v15 save for each difficulty. The environment log records tool and fixture hashes, top processes, CPU, free listeners 4173/4174 and keep-awake for the run. [Environment and exit codes](profile-first-environment.txt) | [Runner](profile-end-week.mjs) | [Normal fixture](../perf/fixtures/normal-full-mansion-v15.json) | [Easy fixture](../perf/fixtures/easy-full-mansion-v15.json) | [CPU samples and raw profile filenames](run-first/dispatch-samples.json) | [CPU profiles and full function table](run-first/profile-summary.json)

## Paired CPU profile

Milliseconds. Self time is sampled at the leaf. Inclusive time includes descendants of each function, so nested rows overlap. Function shifts are ranked by absolute delta. Sampled GC and main-thread CPU are distinct measurements.

"""
hold_doc += table(timing)
hold_doc += "".join(tables)
hold_doc += section("## Normal p95 tail\n\nThe p95 rows include the top 20 of each 384-dispatch distribution, using the nearest-rank cutoff. GC duration is the overlap between Node performance GC entries and dispatch windows, with the stack profiler's GC totals shown above. The shared base-p95 cutoff gives a second view using one absolute threshold. All times are in milliseconds.")
hold_doc += table(tail)
hold_doc += section("Sampled allocation below comes from a separate Normal pass with the same cohorts, a 32,768-byte sampling interval and objects collected by minor and major GC included. The bytes estimate V8 allocations attributed to dispatch stacks over the full cohort. The CPU-run per-dispatch heap deltas in the raw file are net retained bytes. Heap samples are cohort-level and GC overlap is per dispatch. [Raw GC events](run-first/gc-events.json) | [Individual tail samples, GC kinds, and allocation totals](normal-tail-summary.json) | [Raw heap profile index](allocation-first/dispatch-samples.json) | [Derivation](derive-attribution.mjs)")
hold_doc += table(heaps)
hold_doc += section("The sampler emitted one unresolvable node reference on base, four on head, five on A1 and four on A2. These entries and byte totals remain in the raw profiles and derivation, with their attribution left unassigned.")
hold_doc += section("## Same-work evidence\n\nThe ordered clone trace compared the actual site, array row count, JSON byte length and per-call payload SHA-256 for every in-dispatch structured clone. These are serialized payload sizes. The 100 NPC Life clones are included.")
hold_doc += table(clones)
hold_doc += table(counts)
hold_doc += section("Both fixtures had 75 tiles, 100 NPCs, 30 Mansion residents and nine rooms. Both sides paid identical wages and upkeep, advanced 100 contracts, recorded two birthdays and zero exhausted or recovered NPCs, produced zero crime events, robbery draws, departures, renewal notices, unpaid contracts, acquisition stock/lots, or crisis cards. The precise branch coverage and ordered clone rows retain the underlying counts and per-call SHA-256. [Work summary](work-summary.json) | [Normal work and exact output diff](run-first/normal-work.json) | [Easy work and exact output diff](run-first/easy-work.json) | [Normal base coverage](run-first/normal-base-coverage.json) | [Normal head coverage](run-first/normal-head-coverage.json) | [Easy base coverage](run-first/easy-base-coverage.json) | [Easy head coverage](run-first/easy-head-coverage.json)")
hold_doc += section(f"""## Gameplay differences on both fixtures

- **Needs and stress.** The fixture starts at week 101 with Player stress 20, arousal 0, lust 0 and grace ending at week 9. R3 applies relief and closes with stress 0 and arousal 0. The six new report leaves show stress 20 \u2192 0, arousal 0 \u2192 0, lust 0, requirement 1, 10 Lust Points and grace inactive. One Fucktoy, three Concubines and one Wife supply 1, 6 and 3 points respectively. Tavern and high-affection relief are inactive.
- **Order targets.** The opening penalty is 0. Security target and result are 15 and 25 on both sides. Crime target and result are 0 and 5. Concubine Authority raises the Mansion contribution 7 \u2192 12 and the Authority target and result 47 \u2192 52. No crime-related branch or additional roster work is triggered. The trace shows the two calls to {fn('stressPenalty')}, for opening Order and the existing {fn('needsWeek')} return.
- **Roles and rooms.** The original nine room rows and one hundred roster rows are still priced once. R3 prices five additional role fits, derives the Wife bonus from the Level-3 Master Suite and applies it to staff terms. Paid Comfort is 42 \u2192 54 at need 30. The paid/plain role formulas also feed fatal mitigation and Treasury protection. The fatal and robbery branches stay inactive in these fixtures. Suite and Dungeon add Player relief. The Dungeon changes obedience, fear and resentment by +2 each on the same five role holders. The existing five Bedroom stress and affection updates remain equal. Three Concubines add +3 to reported regeneration, 1 \u2192 4, and the Player stays capped at 100 HP. The Wife save and death-proof branches are inactive. The renewal-aware role check now runs for 120 already-validated occupant rows and 30 closing-week role reads, in addition to the 30 opening-role reads.
- **Output accounting.** Each fixture has 28 changed leaves: 15 NPC Dungeon fields, one Player stress field, one regeneration field, three Authority leaves, one Comfort leaf, one Mansion Authority leaf and six needs report fields. Paid upkeep remains {normal_work['head']['mansion']['upkeepMilli']} milli on Normal and {easy_work['head']['mansion']['upkeepMilli']} milli on Easy. [Normal output trace](run-first/normal-work.json) | [Easy output trace](run-first/easy-work.json)""")
emit(root / "README.md",hold_doc)

hold_doc += "\n## Evidence limitations\n\nThe optional paid/plain term-value dump failed twice in its standalone harness (missing benchmark reference, then missing API binding) and stopped. The gameplay accounting uses the captured reports, exact branch counts and code paths. The paid/plain fatal risk and safe amounts were not separately dumped.\n"
emit(root / "README.md",hold_doc)
