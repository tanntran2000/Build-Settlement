import assert from 'node:assert/strict';

function replace(source, statement, replacement) {
  assert.equal(source.split(statement).length, 2, statement);
  return source.replace(statement, () => replacement);
}

function timed(key, statement) {
  return 'const start_' + key + ' = process.hrtime.bigint();\n' + statement
    + '\nglobalThis.mansionTimings.' + key + ' = Number(process.hrtime.bigint() - start_' + key + ');';
}

export function instrumentMansionSource(url, source) {
  if (url.endsWith('/character-life-command.ts')) {
    const opening = "const terms = type === 'END_WEEK' ? mansionTerms(world) : undefined;";
    const closingStart = 'const rosterChanged = wifeSaved || householdWeek.leftIds.size > 0 ||';
    const closing = 'const closingTerms = rosterChanged ? mansionTerms(next) : mansion?.terms;';
    const report = 'if (mansion) report = Object.freeze({ ...report, mansion: runMansionWeek(next.npcs, next.player, report.week, mansion, closingTerms) });';
    source = replace(source, opening, timed('openingQuote', opening));
    source = replace(source, 'buildItemWeekContext(opening)', "(() => { const start = process.hrtime.bigint(); const context = buildItemWeekContext(opening); globalThis.mansionTimings.itemAndTrainingContext = Number(process.hrtime.bigint() - start); return context; })()");
    source = replace(source, closingStart, 'const start_closingTerms = process.hrtime.bigint();\n' + closingStart);
    source = replace(source, closing, closing +
      '\nglobalThis.mansionTimings.closingTerms = Number(process.hrtime.bigint() - start_closingTerms);' +
      '\nglobalThis.mansionTimings.rebuilt = Boolean(rosterChanged);');
    return replace(source, report, 'if (mansion) {\n' +
      'const mansionReport = runMansionWeek(next.npcs, next.player, report.week, mansion, closingTerms);\n' +
      timed('reportAssembly', 'report = Object.freeze({ ...report, mansion: mansionReport });') + '\n}');
  }
  if (url.endsWith('/tile-trial-week.ts')) {
    const quote = 'fundedAfterTheft = mansionUpkeepFunded(s, upkeepMilli, stocks.gold - preparedCrime.goldLossMilli);';
    const receipt = "charge.paid = stocks.gold >= due;\n      if (fundedAfterTheft !== undefined && charge.paid !== fundedAfterTheft) throw Error('Mansion funding changed before upkeep.');";
    const crime = 'const crimeEvent=resolveCrimeWeek(s,operatingIds,undefined,ctx,fatalReduction,preparedCrime,mansion?.terms.wife);';
    source = replace(source, quote, timed('earlyFunding', quote));
    source = replace(source, receipt, timed('b1Receipt', receipt));
    return replace(source, crime, timed('crimeResolution', crime));
  }
  return source;
}

