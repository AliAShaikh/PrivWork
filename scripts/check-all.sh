#!/bin/sh
# Runs the model check, lint, report and tests, and prints only a summary and failures.
#   sh scripts/check-all.sh                      everything
#   sh scripts/check-all.sh tests/a.test.mdl     all checks, only these tests
# Full output stays in the log folder printed at the end.
set -u
cd "$(dirname "$0")/.." || exit 1
logs=${CHECK_LOG_DIR:-${TMPDIR:-/tmp}/setso-checks}
mkdir -p "$logs" || exit 1
rm -f "$logs"/*.log "$logs"/*.exit

{ ./mxcli docker check -p SETSO-EHS.mpr >"$logs/check.log" 2>&1; echo $? >"$logs/check.exit"; } &
{ ./mxcli lint -p SETSO-EHS.mpr >"$logs/lint.log" 2>&1; echo $? >"$logs/lint.exit"
  ./mxcli report -p SETSO-EHS.mpr >"$logs/report.log" 2>&1; echo $? >"$logs/report.exit"; } &
{ TEST_LOG_DIR="$logs" sh scripts/test-isolated.sh "$@" >"$logs/tests.log" 2>&1; echo $? >"$logs/tests.exit"; } &
wait

rc=0
status() { # name
  s=$(cat "$logs/$1.exit" 2>/dev/null || echo 1)
  [ "$s" -eq 0 ] || rc=1
  return "$s"
}

if status check; then ok=ok; else ok=FAILED; fi
echo "model check: $ok - $(grep 'The app contains' "$logs/check.log" | tail -1)"
[ "$ok" = ok ] || { grep -E 'CE[0-9]|\[error\]|^Error' "$logs/check.log" || tail -n 20 "$logs/check.log"; } | head -n 30

if status lint; then ok=ok; else ok=FAILED; fi
echo "lint: $ok - $(grep -E '^[0-9]+ issues:' "$logs/lint.log" | tail -1)"
[ "$ok" = ok ] || tail -n 30 "$logs/lint.log"

if status report; then ok=ok; else ok=FAILED; fi
echo "report: $ok - $(grep -m1 'Overall Score' "$logs/report.log" | grep -oE '[0-9]+/100') - $(grep -m1 'consistency check' "$logs/report.log")"
[ "$ok" = ok ] || tail -n 20 "$logs/report.log"

if status tests; then ok=ok; else ok=FAILED; fi
echo "tests: $ok"
cat "$logs/tests.log"

if command -v cygpath >/dev/null 2>&1; then echo "full logs: $(cygpath -m "$logs")"; else echo "full logs: $logs"; fi
exit $rc
