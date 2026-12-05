import Std

namespace SatNeuralReduction

/-- A run records the terminal decision and the ordinary machine steps in
    each charged phase. The accounting hypothesis links it to actual work. -/
structure Run where
  answer : Bool
  phaseCosts : List Nat
  machineWork : Nat

def Correct {Input : Type} (sat : Input → Prop) (run : Input → Run) : Prop :=
  ∀ f, (run f).answer = true ↔ sat f

def Poly (bound : Nat → Nat) : Prop :=
  ∃ a d : Nat, ∀ n, bound n ≤ a * (n + 1)^d

def CountBound {Input : Type} (size : Input → Nat) (run : Input → Run) : Prop :=
  ∃ bound : Nat → Nat, Poly bound ∧ ∀ f, (run f).phaseCosts.length ≤ bound (size f)

def PhaseBound {Input : Type} (size : Input → Nat) (run : Input → Run) : Prop :=
  ∃ bound : Nat → Nat, Poly bound ∧
    ∀ f, ∀ cost ∈ (run f).phaseCosts, cost ≤ bound (size f)

def Accounted {Input : Type} (run : Input → Run) : Prop :=
  ∀ f, (run f).machineWork ≤ (run f).phaseCosts.sum

theorem sum_le_count_mul (xs : List Nat) (cap : Nat)
    (h : ∀ x ∈ xs, x ≤ cap) : xs.sum ≤ xs.length * cap := by
  induction xs with
  | nil => simp
  | cons x xs ih =>
    have hx := h x (by simp)
    have ht := ih (fun y hy => h y (by simp [hy]))
    simp only [List.sum_cons, List.length_cons, Nat.add_mul, Nat.one_mul]
    omega

theorem checked_reduction {Input : Type} (sat : Input → Prop)
    (size : Input → Nat) (run : Input → Run)
    (correct : Correct sat run) (count : CountBound size run)
    (phase : PhaseBound size run) (accounted : Accounted run) :
    Correct sat run ∧ ∃ a d : Nat, ∀ f, (run f).machineWork ≤ a * (size f + 1)^d := by
  obtain ⟨p, ⟨a, d, hp⟩, count⟩ := count
  obtain ⟨q, ⟨b, e, hq⟩, phase⟩ := phase
  refine ⟨correct, a*b, d+e, fun f => ?_⟩
  calc
    (run f).machineWork ≤ (run f).phaseCosts.sum := accounted f
    _ ≤ (run f).phaseCosts.length * q (size f) :=
      sum_le_count_mul _ _ (phase f)
    _ ≤ p (size f) * q (size f) := Nat.mul_le_mul_right _ (count f)
    _ ≤ (a * (size f + 1)^d) * (b * (size f + 1)^e) :=
      Nat.mul_le_mul (hp _) (hq _)
    _ = (a*b) * (size f + 1)^(d+e) := by
      rw [Nat.pow_add]
      ac_rfl

#print axioms checked_reduction

end SatNeuralReduction
