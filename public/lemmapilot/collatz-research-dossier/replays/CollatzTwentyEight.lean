import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Logic.Function.Iterate
import Lean.Elab.Tactic.Omega

open Function
open scoped BigOperators

namespace CollatzTwentyEight

def residues : List ℕ :=
  [167, 239, 347, 671, 743, 815, 959, 1535, 1607, 1787, 1823, 1895,
   2075, 2471, 2543, 2651, 2687, 2975, 3119, 3227, 3263, 3695, 3839, 3911,
   4091, 4127, 4199, 4379]

def step (n : ℕ) : ℕ :=
  if n % 2 = 0 then n / 2 else (3*n+1)/2

def weight (n : ℕ) : ℤ :=
  if n % 2 = 0 then -17 else 10

def score : ℕ → ℕ → ℤ
  | 0, _ => 0
  | k+1, n => score k n + weight ((step^[k]) n)

theorem score_eq_sum (k n : ℕ) :
    score k n = ∑ j ∈ Finset.range k, weight ((step^[j]) n) := by
  induction k with
  | zero => simp [score]
  | succ k ih => rw [score, Finset.sum_range_succ, ih]

theorem score_append (i j n : ℕ) :
    score (i+j) n = score i n + score j ((step^[i]) n) := by
  induction j with
  | zero => simp [score]
  | succ j ih =>
    have ht : (step^[i+j]) n = (step^[j]) ((step^[i]) n) := by
      rw [Nat.add_comm i, Function.iterate_add_apply]
    rw [Nat.add_succ, score, score, ih, ht, add_assoc]

def affine : ℕ → ℕ × ℕ → Option (ℕ × ℕ × ℤ)
  | 0, (a,b) => some (a,b,0)
  | k+1, p => do
    let (a,b,d) ← affine k p
    if a % 2 = 0 then
      if b % 2 = 0 then some (a/2,b/2,d-17)
      else some (3*(a/2),(3*b+1)/2,d+10)
    else none

theorem affine_sound (k a b c d : ℕ) (z : ℤ) (q : ℕ)
    (h : affine k (a,b) = some (c,d,z)) :
    (step^[k]) (a*q+b) = c*q+d ∧ score k (a*q+b) = z := by
  induction k generalizing c d z with
  | zero =>
    have hp : (a,b,(0 : ℤ)) = (c,d,z) := Option.some.inj h
    obtain ⟨hc, hdz⟩ := Prod.mk.inj hp
    obtain ⟨hd, hz⟩ := Prod.mk.inj hdz
    subst c
    subst d
    subst z
    exact ⟨rfl,rfl⟩
  | succ k ih =>
    cases hp : affine k (a,b) with
    | none => simp [affine, hp] at h
    | some p =>
      obtain ⟨u,v,w⟩ := p
      have hu : u % 2 = 0 := by
        by_contra! hu
        simp [affine, hp, hu] at h
      obtain ⟨hx,hscore⟩ := ih _ _ _ hp
      have hm : u*q = 2*((u/2)*q) := by
        have hq : 2*(u/2) = u := by omega
        rw [← Nat.mul_assoc, hq]
      by_cases hv : v % 2 = 0
      · have he : (u*q+v) % 2 = 0 := by rw [hm]; omega
        have hz : (u/2,v/2,w-17) = (c,d,z) := by simpa [affine, hp, hu, hv] using h
        obtain ⟨hc, hdz⟩ := Prod.mk.inj hz
        obtain ⟨hd, hscorez⟩ := Prod.mk.inj hdz
        subst c
        subst d
        subst z
        constructor
        · rw [Function.iterate_succ_apply', hx, step, if_pos he, hm]
          omega
        · rw [score, hscore, hx, weight, if_pos he]
          omega
      · have he : (u*q+v) % 2 ≠ 0 := by rw [hm]; omega
        have hz : (3*(u/2),(3*v+1)/2,w+10) = (c,d,z) := by simpa [affine, hp, hu, hv] using h
        obtain ⟨hc, hdz⟩ := Prod.mk.inj hz
        obtain ⟨hd, hscorez⟩ := Prod.mk.inj hdz
        subst c
        subst d
        subst z
        constructor
        · rw [Function.iterate_succ_apply', hx, step, if_neg he, hm, Nat.mul_assoc]
          omega
        · rw [score, hscore, hx, weight, if_neg he]

private theorem affine_preserves_dyadic_divisor (k l a b : ℕ)
    (h : 2^(k+l) ∣ a) :
    ∃ c d : ℕ, ∃ z : ℤ, affine k (a,b) = some (c,d,z) ∧ 2^l ∣ c := by
  induction k generalizing l with
  | zero => exact ⟨a,b,0,rfl,by simpa using h⟩
  | succ k ih =>
    have hd : 2^(k+(l+1)) ∣ a := by
      rwa [show k+(l+1) = k+1+l by omega]
    obtain ⟨u,v,w,hp,hu⟩ := ih (l+1) hd
    obtain ⟨q,hq⟩ := hu
    have hu2 : u = 2*(2^l*q) := by rw [hq,Nat.pow_succ]; ac_rfl
    have he : u % 2 = 0 := by rw [hu2]; omega
    have hhalf : u/2 = 2^l*q := by rw [hu2]; omega
    by_cases hv : v % 2 = 0
    · exact ⟨u/2,v/2,w-17,by simp [affine,hp,he,hv],⟨q,hhalf⟩⟩
    · refine ⟨3*(u/2),(3*v+1)/2,w+10,by simp [affine,hp,he,hv],⟨3*q,?_⟩⟩
      rw [hhalf]
      ac_rfl

def covered (r : ℕ) : Bool :=
  (List.range 16).any fun k =>
    match affine k (294912,r) with
    | some (_,_,z) => decide (z < 0)
    | none => false

def lifts : List ℕ :=
  residues.flatMap fun r => (List.range 64).map fun q => 4608*q+r

def coveredLifts : List ℕ := lifts.filter covered

theorem certified_lift_has_negative_prefix (n : ℕ)
    (h : covered (n % 294912) = true) :
    ∃ k, score k n < 0 := by
  obtain ⟨k, _, hk⟩ := List.any_eq_true.mp h
  let r := n % 294912
  let q := n / 294912
  have hn : 294912*q+r = n := by dsimp [r,q]; omega
  cases he : affine k (294912,r) with
  | none =>
    change (match affine k (294912,r) with
      | some (_,_,z) => decide (z < 0)
      | none => false) = true at hk
    rw [he] at hk
    contradiction
  | some p =>
    obtain ⟨a,b,z⟩ := p
    change (match affine k (294912,r) with
      | some (_,_,z) => decide (z < 0)
      | none => false) = true at hk
    rw [he] at hk
    exact ⟨k, by rw [← hn, (affine_sound k 294912 r a b z q he).2]; exact of_decide_eq_true hk⟩

theorem uncovered_lift_has_no_negative_prefix_through_fifteen (n k : ℕ)
    (hk : k ≤ 15) (h : covered (n % 294912) = false) :
    0 ≤ score k n := by
  let r := n % 294912
  let q := n / 294912
  have hn : 294912*q+r = n := by dsimp [r,q]; omega
  have hd : 2^(k+0) ∣ (294912 : ℕ) := by
    refine ⟨9*2^(15-k), ?_⟩
    calc
      _ = 9*2^15 := by decide
      _ = 9*2^(k+(15-k)) := by rw [show k+(15-k) = 15 by omega]
      _ = _ := by rw [Nat.add_zero, Nat.pow_add]; ac_rfl
  obtain ⟨a,b,z,ha,_⟩ := affine_preserves_dyadic_divisor k 0 294912 r hd
  have hz : 0 ≤ z := by
    by_contra! hz
    have witness : covered r = true := by
      apply List.any_eq_true.mpr
      refine ⟨k, List.mem_range.mpr (by omega), ?_⟩
      simp [ha, hz]
    have hf : covered r = false := h
    rw [witness] at hf
    contradiction
  rw [← hn,(affine_sound k 294912 r a b z q ha).2]
  exact hz

-- Match the exact parity-prefix predicate used by the upstream hypothesis.
theorem twentyEight_from_uncovered
    (h : ∀ n : ℕ, n % 4608 ∈ residues → covered (n % 294912) = false →
      ∃ t : ℕ, (∑ j ∈ Finset.range t, weight ((step^[j]) n)) < 0) :
    ∀ n : ℕ, n % 4608 ∈ residues →
      ∃ t : ℕ, (∑ j ∈ Finset.range t, weight ((step^[j]) n)) < 0 := by
  intro n hn
  cases hc : covered (n % 294912)
  · exact h n hn hc
  · obtain ⟨k,hk⟩ := certified_lift_has_negative_prefix n hc
    exact ⟨k, score_eq_sum k n ▸ hk⟩

def goodPrefix (r : ℕ) : Bool :=
  (List.range 10).all fun k =>
    match affine k (4608,r) with
    | some (_,_,z) => decide (0 ≤ z)
    | none => false

def oddTailSlope (r : ℕ) : Bool :=
  match affine 9 (4608,r) with
  | some (a,_,_) => decide (a % 2 = 1)
  | none => false

private theorem inverse_two_power (a b k : ℕ) (ha : a % 2 = 1) :
    ∃ q u : ℕ, a*q+b = 2^k*u := by
  induction k with
  | zero => exact ⟨0,b,by simp⟩
  | succ k ih =>
    obtain ⟨q,u,hu⟩ := ih
    by_cases he : u % 2 = 0
    · refine ⟨q,u/2,?_⟩
      have heq : 2*(u/2) = u := by omega
      rw [hu,Nat.pow_succ,Nat.mul_assoc,heq]
    · refine ⟨q+2^k,(u+a)/2,?_⟩
      have hsum : 2*((u+a)/2) = u+a := by omega
      calc
        a*(q+2^k)+b = (a*q+b)+a*2^k := by rw [Nat.mul_add]; ac_rfl
        _ = 2^k*(u+a) := by rw [hu, Nat.mul_add, Nat.mul_comm a (2^k)]
        _ = 2^(k+1)*((u+a)/2) := by rw [Nat.pow_succ, Nat.mul_assoc, hsum]

private theorem all_odd_score (k u : ℕ) (hu : 0 < u) :
    score k (2^k*u-1) = 10*(k : ℤ) := by
  induction k generalizing u with
  | zero => simp [score]
  | succ k ih =>
    have hp : 0 < 2^k*u := Nat.mul_pos (Nat.pow_pos (by decide)) hu
    have hn : 2^(k+1)*u = 2*(2^k*u) := by rw [Nat.pow_succ]; ac_rfl
    have he : (2^(k+1)*u-1) % 2 ≠ 0 := by rw [hn]; omega
    have hs : step (2^(k+1)*u-1) = 2^k*(3*u)-1 := by
      rw [step, if_neg he, hn, show 2^k*(3*u) = 3*(2^k*u) by ac_rfl]
      omega
    have hhead : (step^[1]) (2^(k+1)*u-1) = 2^k*(3*u)-1 := by simpa using hs
    calc
      _ = score 1 (2^(k+1)*u-1) + score k ((step^[1]) (2^(k+1)*u-1)) := by
        rw [← score_append]
        exact congrArg (fun t => score t (2^(k+1)*u-1)) (Nat.add_comm k 1)
      _ = _ := by
        rw [hhead, ih (3*u) (by omega)]
        have : score 1 (2^(k+1)*u-1) = 10 := by simp [score, weight, he]
        omega

private theorem odd_initial_segment (x K k : ℕ) (hk : k ≤ K) (h : 2^K ∣ x+1) :
    score k x = 10*(k : ℤ) := by
  obtain ⟨u,hu⟩ := h
  obtain ⟨d,rfl⟩ := Nat.exists_eq_add_of_le hk
  rw [Nat.pow_add, Nat.mul_assoc] at hu
  have hpos : 0 < 2^d*u := by
    by_contra! h
    simp [Nat.eq_zero_of_le_zero h] at hu
  have hx : x = 2^k*(2^d*u)-1 := by omega
  rw [hx, all_odd_score k _ hpos]

set_option maxRecDepth 10000 in
set_option maxHeartbeats 3000000 in
theorem every_original_class_has_arbitrarily_late_witnesses
    (r K B : ℕ) (hr : r ∈ residues) :
    ∃ n : ℕ, B ≤ n ∧ n % 4608 = r ∧ ∀ k ≤ K, 0 ≤ score k n := by
  have hprefix : goodPrefix r = true :=
    List.all_eq_true.mp (show residues.all goodPrefix = true by decide) _ hr
  have htail : oddTailSlope r = true :=
    List.all_eq_true.mp (show residues.all oddTailSlope = true by decide) _ hr
  have hrlt : r < 4608 := by
    have hlim : residues.all (fun x => decide (x < 4608)) = true := by decide
    exact of_decide_eq_true (List.all_eq_true.mp hlim _ hr)
  cases ht : affine 9 (4608,r) with
  | none => simp [oddTailSlope, ht] at htail
  | some p =>
    obtain ⟨a,b,z⟩ := p
    have ha : a % 2 = 1 := by simpa [oddTailSlope, ht] using htail
    obtain ⟨q,u,hu⟩ := inverse_two_power a (a*B+b+1) K ha
    let n := 4608*(q+B)+r
    obtain ⟨hstate, hscore⟩ := affine_sound 9 4608 r a b z (q+B) ht
    have hdiv : 2^K ∣ (step^[9]) n+1 := by
      refine ⟨u, ?_⟩
      change (step^[9]) (4608*(q+B)+r)+1 = 2^K*u
      rw [hstate,Nat.mul_add]
      omega
    have hp : ∀ k ≤ 9, 0 ≤ score k n := by
      intro k hk
      have hgood := List.all_eq_true.mp hprefix k (List.mem_range.mpr (by omega))
      cases hcase : affine k (4608,r) with
      | none => simp [hcase] at hgood
      | some pair =>
        obtain ⟨c,d,e⟩ := pair
        have he : 0 ≤ e := by simpa [hcase] using hgood
        change 0 ≤ score k (4608*(q+B)+r)
        rw [(affine_sound k 4608 r c d e (q+B) hcase).2]
        exact he
    refine ⟨n, by dsimp [n]; omega, by dsimp [n]; omega, ?_⟩
    intro k hk
    by_cases hsmall : k ≤ 9
    · exact hp k hsmall
    · have h9 : k = 9+(k-9) := by omega
      have hodd := odd_initial_segment ((step^[9]) n) K (k-9) (by omega) hdiv
      rw [h9, score_append, hodd]
      have := hp 9 le_rfl
      omega

set_option maxRecDepth 20000 in
set_option maxHeartbeats 12000000 in
theorem covered_lift_count : coveredLifts.length = 727 := by decide

private theorem after_odd_run (k u : ℕ) (hu : 0 < u) :
    (step^[k]) (2^k*u-1) = 3^k*u-1 := by
  induction k generalizing u with
  | zero => simp
  | succ k ih =>
    have hp : 0 < 2^k*u := Nat.mul_pos (Nat.pow_pos (by decide)) hu
    have hn : 2^(k+1)*u = 2*(2^k*u) := by rw [Nat.pow_succ]; ac_rfl
    have he : (2^(k+1)*u-1) % 2 ≠ 0 := by rw [hn]; omega
    have hs : step (2^(k+1)*u-1) = 2^k*(3*u)-1 := by
      rw [step, if_neg he, hn, show 2^k*(3*u) = 3*(2^k*u) by ac_rfl]
      omega
    rw [Function.iterate_succ_apply, hs, ih (3*u) (by omega)]
    rw [Nat.pow_succ, Nat.mul_assoc]

private theorem even_run_score (k u : ℕ) : score k (2^k*u) = -17*(k : ℤ) := by
  induction k generalizing u with
  | zero => simp [score]
  | succ k ih =>
    have hn : 2^(k+1)*u = 2*(2^k*u) := by rw [Nat.pow_succ]; ac_rfl
    have he : (2^(k+1)*u) % 2 = 0 := by rw [hn]; omega
    have hs : step (2^(k+1)*u) = 2^k*u := by rw [step, if_pos he, hn]; omega
    calc
      _ = score 1 (2^(k+1)*u) + score k ((step^[1]) (2^(k+1)*u)) := by
        rw [← score_append]
        exact congrArg (fun t => score t (2^(k+1)*u)) (Nat.add_comm k 1)
      _ = _ := by
        rw [Function.iterate_one, hs, ih]
        have hhead : score 1 (2^(k+1)*u) = -17 := by simp [score, weight, he]
        omega

private theorem even_initial_segment (x E j : ℕ) (hj : j ≤ E) (h : 2^E ∣ x) :
    score j x = -17*(j : ℤ) := by
  obtain ⟨u,hu⟩ := h
  obtain ⟨d,rfl⟩ := Nat.exists_eq_add_of_le hj
  rw [Nat.pow_add, Nat.mul_assoc] at hu
  rw [hu, even_run_score]

/-- An initial odd run and a sufficiently long following even run give the
exact first negative shortcut score on an infinite family of starts. -/
theorem first_negative_after_two_runs (k u : ℕ) (hu : 0 < u)
    (h : 2^(10*k/17+1) ∣ 3^k*u-1) :
    score (k+(10*k/17+1)) (2^k*u-1) < 0 ∧
      ∀ j < k+(10*k/17+1), 0 ≤ score j (2^k*u-1) := by
  let n := 2^k*u-1
  let e := 10*k/17+1
  have hscore (d : ℕ) (hd : d ≤ e) :
      score (k+d) n = 10*(k : ℤ)-17*(d : ℤ) := by
    rw [score_append, after_odd_run k u hu, all_odd_score k u hu,
      even_initial_segment _ e d hd h]
    omega
  constructor
  · change score (k+e) n < 0
    rw [hscore e le_rfl]
    dsimp [e]
    omega
  · intro j hj
    by_cases hjk : j ≤ k
    · have hpow : 2^k ∣ n+1 := by
        refine ⟨u, ?_⟩
        dsimp [n]
        have hp : 0 < 2^k*u := Nat.mul_pos (Nat.pow_pos (by decide)) hu
        omega
      rw [odd_initial_segment n k j hjk hpow]
      omega
    · obtain ⟨d,rfl⟩ := Nat.exists_eq_add_of_le (show k ≤ j by omega)
      rw [hscore d (by omega)]
      dsimp [e] at *
      omega

/-- In class 1535, every odd-run length at least nine occurs in an arbitrarily
large seed with a prescribed finite first negative score time. -/
theorem residue1535_exact_witness_time (k B : ℕ) (hk : 9 ≤ k) :
    ∃ n : ℕ, B ≤ n ∧ n % 4608 = 1535 ∧
      score (k+(10*k/17+1)) n < 0 ∧
      ∀ j < k+(10*k/17+1), 0 ≤ score j n := by
  let a := 9*3^k
  let b := 3^k*(6*2^k+9*B)-1
  have h3odd (j : ℕ) : 3^j % 2 = 1 := by
    induction j with
    | zero => decide
    | succ j ih => rw [Nat.pow_succ, Nat.mul_mod, ih]
  have ha : a % 2 = 1 := by
    have := h3odd k
    dsimp [a]
    omega
  obtain ⟨q,v,hq⟩ := inverse_two_power a b (10*k/17+1) ha
  let u := 6*2^k+9*(q+B)
  let n := 2^k*u-1
  have hp2 : 0 < 2^k := Nat.pow_pos (by decide)
  have hp3 : 0 < 3^k := Nat.pow_pos (by decide)
  have hu : 0 < u := by dsimp [u]; omega
  have hnB : B ≤ n := by
    have hs := Nat.mul_le_mul_right u (show 1 ≤ 2^k by omega)
    rw [Nat.one_mul] at hs
    dsimp [n,u] at *
    omega
  have hdvd : 2^(10*k/17+1) ∣ 3^k*u-1 := by
    refine ⟨v, ?_⟩
    have hprod : 3^k*u = 3^k*(6*2^k+9*B)+a*q := by
      dsimp [u,a]
      simp only [Nat.mul_add]
      ac_rfl
    have hbpos : 0 < 3^k*(6*2^k+9*B) := Nat.mul_pos hp3 (by omega)
    rw [hprod]
    dsimp [b] at hq
    omega
  have h4all (j : ℕ) : 4^j % 3 = 1 := by
    induction j with
    | zero => decide
    | succ j ih => rw [Nat.pow_succ, Nat.mul_mod, ih]
  have h4 := h4all k
  have hprod : 2^k*u = 6*4^k+9*(2^k*(q+B)) := by
    dsimp [u]
    rw [Nat.mul_add, show (4 : ℕ)^k = 2^k*2^k by
      rw [show (4 : ℕ) = 2*2 by decide, Nat.mul_pow]]
    ac_rfl
  have hm9 : n % 9 = 5 := by
    dsimp [n]
    rw [hprod]
    omega
  have hm512 : n % 512 = 511 := by
    have hpow : 2^k = 512*2^(k-9) := by
      calc
        _ = 2^(9+(k-9)) := by rw [show 9+(k-9) = k by omega]
        _ = _ := by rw [Nat.pow_add]
    dsimp [n]
    rw [hpow, Nat.mul_assoc]
    have := Nat.mul_pos (Nat.pow_pos (a := 2) (by decide) : 0 < 2^(k-9)) hu
    omega
  have hr : n % 4608 = 1535 := by
    let w := n/512
    have hrepr : n = 512*w+511 := by dsimp [w]; omega
    have hw : w % 9 = 2 := by omega
    have hrepr' : n = 4608*(w/9)+1535 := by omega
    rw [hrepr']
    omega
  exact ⟨n, hnB, hr, first_negative_after_two_runs k u hu hdvd⟩

end CollatzTwentyEight

#print axioms CollatzTwentyEight.twentyEight_from_uncovered
#print axioms CollatzTwentyEight.every_original_class_has_arbitrarily_late_witnesses
#print axioms CollatzTwentyEight.covered_lift_count

#print axioms CollatzTwentyEight.residue1535_exact_witness_time
