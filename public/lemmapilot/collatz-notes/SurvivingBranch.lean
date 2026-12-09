import Mathlib.Data.Fintype.Card
import Mathlib.Data.Nat.GCD.Basic
import Mathlib.Tactic.Ring

namespace SurvivingBranch

theorem contractionBoundsStart {a b q x : ℕ} (h : a < q)
    (survives : q * x ≤ a * x + b) : (q - a) * x ≤ b := by
  have hq : q = a + (q - a) := by omega
  have heq : q * x = a * x + (q - a) * x := by
    conv_lhs => rw [hq]
    rw [Nat.add_mul]
  omega

theorem expandingRunIdentity (z : ℕ → ℕ) (q d b : ℕ)
    (steps : ∀ i < m, q * z (i + 1) = (q + d) * z i + b) :
    q ^ m * (d * z m + b) = (q + d) ^ m * (d * z 0 + b) := by
  induction m with
  | zero => simp
  | succ m ih =>
    have prev := ih (fun i hi => steps i (by omega))
    have next := steps m (by omega)
    calc
      q ^ (m + 1) * (d * z (m + 1) + b) =
          q ^ m * (d * (q * z (m + 1)) + q * b) := by ring
      _ = q ^ m * (d * ((q + d) * z m + b) + q * b) := by rw [next]
      _ = (q + d) * (q ^ m * (d * z m + b)) := by ring
      _ = (q + d) ^ (m + 1) * (d * z 0 + b) := by rw [prev, pow_succ]; ring

theorem expandingRunDivides (z : ℕ → ℕ) (q d b : ℕ)
    (coprime : Nat.Coprime q (q + d))
    (steps : ∀ i < m, q * z (i + 1) = (q + d) * z i + b) :
    q ^ m ∣ d * z 0 + b := by
  apply ((coprime.pow_left m).pow_right m).dvd_of_dvd_mul_left
  rw [← expandingRunIdentity z q d b steps]
  exact dvd_mul_right _ _

theorem expandingRunBound (z : ℕ → ℕ) (q d b : ℕ)
    (coprime : Nat.Coprime q (q + d)) (positive : 0 < d * z 0 + b)
    (steps : ∀ i < m, q * z (i + 1) = (q + d) * z i + b) :
    q ^ m ≤ d * z 0 + b :=
  Nat.le_of_dvd positive (expandingRunDivides z q d b coprime steps)

theorem collisionFromGrowthBound (z : ℕ → ℕ) (c : ℕ)
    (bound : ∀ i, 9 * z i ≤ 9 * c + 8 * i) : ¬ Function.Injective z := by
  intro injective
  let f : Fin (9 * c + 2) → Fin (9 * c + 1) := fun i =>
    ⟨z i, by have hi := i.isLt; have h := bound i; omega⟩
  have hf : Function.Injective f := by
    intro i j h
    apply Fin.ext
    apply injective
    exact congrArg Fin.val h
  have h := Fintype.card_le_of_injective f hf
  simp only [Fintype.card_fin] at h
  omega

#print axioms collisionFromGrowthBound
#print axioms contractionBoundsStart
#print axioms expandingRunBound

end SurvivingBranch
