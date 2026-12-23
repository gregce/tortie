#!/bin/sh
# build/p327/stand-in.sh. probe:p327's far tmux (build/p327/SPEC.md §8.2).
#
# The probe copies this file to <run>/far/bin/tmux, checks its sha256 against
# the committed file before every launch, and names that copy as the machine
# row's remoteTmuxPath. It is never a tmux: no server exists on the far side,
# and nothing a Prepare sends can start one.
#
#   - It reads the version under test from ../version beside itself.
#   - It appends every argv, one line per call, to ../argv.log.
#   - `-V` alone answers `tmux <version>` and exit 0, the program's own read.
#   - An argv holding display-message, -p and #{version} answers the bare
#     <version> and exit 0, which is how a server answers (research 131's model
#     of a git build, whose bare `next-3.9` the parser does not read, so the
#     program's -V is read next).
#   - Every other argv answers one fixed line on stderr and exit 1.
here=$(cd "$(dirname "$0")" && pwd)
version=$(cat "$here/../version" 2>/dev/null)
printf '%s\n' "$*" >> "$here/../argv.log"
if [ "$#" -eq 1 ] && [ "$1" = "-V" ]; then
  printf 'tmux %s\n' "$version"
  exit 0
fi
dm=0
p=0
v=0
for a in "$@"; do
  case "$a" in
    display-message) dm=1 ;;
    -p) p=1 ;;
    '#{version}') v=1 ;;
  esac
done
if [ "$dm" -eq 1 ] && [ "$p" -eq 1 ] && [ "$v" -eq 1 ]; then
  printf '%s\n' "$version"
  exit 0
fi
printf 'p327 stand-in: refused\n' >&2
exit 1
