#!/bin/sh
# Runs the microflow tests without touching this project or needing PostgreSQL.
#   sh scripts/test-isolated.sh                      all tests
#   sh scripts/test-isolated.sh tests/a.test.mdl     only these
# mxcli rejects a run that mixes "mdl 0" and "mdl 1" files, so each group gets its
# own temporary copy, HSQLDB database and ports, and the two groups run in parallel.
# Passing runs print only the totals. Set TEST_LOG_DIR to keep the full logs.
set -u
cd "$(dirname "$0")/.." || exit 1
root=$PWD
[ $# -gt 0 ] || set -- tests/*.test.mdl
work=$(mktemp -d) || exit 1
trap 'rm -rf "$work"' EXIT

g0= g1=
for f in "$@"; do
  [ -f "$f" ] || { echo "No such test file: $f" >&2; exit 1; }
  case "$f" in *" "*|/*|?:*) echo "Use a path relative to the project, without spaces: $f" >&2; exit 1 ;; esac
  if grep -q '^mdl 1;' "$f"; then g1="$g1 $f"; else g0="$g0 $f"; fi
done

run_group() { # name, port offset, files...
  name=$1 off=$2; shift 2
  mkdir "$work/$name" &&
  tar --exclude=./.git --exclude=./deployment --exclude=./.mendix-cache --exclude=./.mxcli \
      --exclude='./mxcli*' --exclude=./.claude --exclude=./.ai-context -cf - . | tar -xf - -C "$work/$name" &&
  cd "$work/$name" &&
  "$root/mxcli" test "$@" -p SETSO-EHS.mpr --local --db-type hsqldb \
      --constant Statistics.EnableDemoData=true \
      --app-port $((9081 + off)) --admin-port $((9091 + off)) --serve-port $((7544 + off))
}

p0= p1= rc=0
# shellcheck disable=SC2086
[ -z "$g0" ] || { run_group mdl0 0 $g0 >"$work/mdl0.log" 2>&1 & p0=$!; }
# shellcheck disable=SC2086
[ -z "$g1" ] || { run_group mdl1 1 $g1 >"$work/mdl1.log" 2>&1 & p1=$!; }
for g in "mdl0:$p0" "mdl1:$p1"; do
  pid=${g#*:}; [ -n "$pid" ] || continue
  wait "$pid"; s=$?
  echo "=== ${g%%:*} group: exit $s ==="
  log=$work/${g%%:*}.log
  [ -z "${TEST_LOG_DIR:-}" ] || cp "$log" "$TEST_LOG_DIR/tests-${g%%:*}.log"
  if [ "$s" -eq 0 ]; then
    grep -E '^Total:' "$log" || tail -n 3 "$log"
  else
    rc=1
    # failed tests with their reason; a build or startup failure has none, so show the end of the log
    grep -A6 -E '^ *(FAIL|ERROR)' "$log" | head -n 40
    grep -qE '^ *(FAIL|ERROR)' "$log" || tail -n 30 "$log"
    grep -E '^Total:' "$log"
  fi
done
exit $rc
