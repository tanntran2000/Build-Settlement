from pathlib import Path
import json
import sys
p = Path(__file__).parent
rule = json.loads((p/'perf-predeclared.json').read_text(encoding='utf-8'))
summary = json.loads((p/'perf/measurement-summary.json').read_text(encoding='utf-8'))
assert summary['head'] == rule['head'] and summary['headTree'] == rule['tree']
rows = []
for d in ['normal','easy']:
    paired = next(x for x in summary['paired'] if x['difficulty'] == d)
    isolated = next(x for x in summary['isolated'] if x['difficulty'] == d)
    maximum = rule['acceptedMaxMs'][d]
    units = lambda n: round(n*10000)
    delta = units(paired['pooled']['headMs']['median']) - units(paired['pooled']['baseMs']['median'])
    iso = units(isolated['ms']['median'])
    rows.append(dict(difficulty=d, pairedMedianDeltaMs=delta/10000, isolatedMedianMs=iso/10000,
                     acceptedMaxMs=maximum, withinAcceptedValues=delta<=units(maximum['pairedMedianDelta']) and iso<=units(maximum['isolatedMedian']),
                     originalPairedMet=paired['met'],originalIsolatedMet=isolated['met']))
result = dict(head=summary['head'],tree=summary['headTree'],rows=rows,
              disposition='PROCEED-under-correction29' if all(x['withinAcceptedValues'] for x in rows) else 'HOLD-correction30')
(p/'perf-disposition.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
print(json.dumps(result,indent=2))
sys.exit(0 if all(x['withinAcceptedValues'] for x in rows) else 1)
