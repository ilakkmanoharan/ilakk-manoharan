#!/usr/bin/env bash
set -euo pipefail
export PATH="$HOME/.elan/bin:$PATH"
root="$PWD"
lean +leanprover/lean4:v4.33.1 --version
printf '\nSHA-256 of original sources\n'
sha256sum FractalCollatz.lean CollatzTwentyEight.lean
printf '\nPublished Zenodo source archive check\n'
curl -fsSL --max-time 20 https://zenodo.org/api/records/25028717/files/fractal-collatz-reproducibility.zip/content -o zenodo-twelve-maps.zip
unzip -Z1 zenodo-twelve-maps.zip
mapfile -t zenodo_lean < <(unzip -Z1 zenodo-twelve-maps.zip | sed -n '/\(^\|\/\)FractalCollatz\.lean$/p')
if (( ${#zenodo_lean[@]} == 1 )); then
  unzip -p zenodo-twelve-maps.zip "${zenodo_lean[0]}" > zenodo-FractalCollatz.lean
  sha256sum zenodo-FractalCollatz.lean
  if cmp -s FractalCollatz.lean zenodo-FractalCollatz.lean; then
    printf 'The retained Lean source matches the Zenodo archive byte for byte.\n'
  else
    printf 'The retained Lean source differs from the published archive. This report identifies the retained source by SHA-256.\n'
  fi
else
  printf 'The published archive has no uniquely named FractalCollatz.lean. The replay uses the separately retained author source.\n'
fi
printf '\nTwelve finite cycle edge certificates\n'
lean +leanprover/lean4:v4.33.1 FractalCollatz.lean
cp FractalCollatz.lean FractalCollatzAudit.lean
sed -n 's/^theorem \([[:alnum:]_]*CycleEdges\) .*/#print axioms FractalCollatz.\1/p' FractalCollatz.lean >> FractalCollatzAudit.lean
lean +leanprover/lean4:v4.33.1 FractalCollatzAudit.lean
printf '\nRetained finite parity-refinement source\n'
cd /workspaces/lemmapilot-platform-check/.oma/formal-conjectures
git rev-parse HEAD
git -C .lake/packages/mathlib rev-parse HEAD
cp "$root/CollatzTwentyEight.lean" "$root/CollatzTwentyEightAudit.lean"
for declaration in score_eq_sum score_append affine_sound certified_lift_has_negative_prefix uncovered_lift_has_no_negative_prefix_through_fifteen first_negative_after_two_runs; do
  printf '#print axioms CollatzTwentyEight.%s\n' "$declaration" >> "$root/CollatzTwentyEightAudit.lean"
done
lake env lean -j 1 -DautoImplicit=false -DrelaxedAutoImplicit=false "$root/CollatzTwentyEightAudit.lean"
