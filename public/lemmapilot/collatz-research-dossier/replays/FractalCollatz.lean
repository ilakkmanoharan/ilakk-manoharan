import Lean

namespace FractalCollatz

structure Rule where
  modulus : Nat
  a : Array Nat
  b : Array Nat
  cycle : List Nat

def Rule.step (rule : Rule) (n : Nat) : Nat :=
  let r := n % rule.modulus
  rule.a[r]! * (n / rule.modulus) + rule.b[r]!

def iterate (f : Nat → Nat) : Nat → Nat → Nat
  | 0, n => n
  | k + 1, n => f (iterate f k n)

def EntersCycle (rule : Rule) : Prop :=
  ∀ n : Nat, 0 < n → ∃ k : Nat, iterate rule.step k n ∈ rule.cycle

def Terdragon : Rule := ⟨3, #[1, 4, 3], #[0, 6, 3], [1, 6, 2, 3]⟩

def TerdragonConjecture : Prop := EntersCycle Terdragon

theorem TerdragonCycleEdges : List.zipWith (fun n next => Terdragon.step n == next)
    Terdragon.cycle (Terdragon.cycle.drop 1 ++ [1]) = [true, true, true, true] := by decide

def HilbertCurve : Rule := ⟨4, #[1, 5, 4, 4], #[0, 3, 4, 4], [1, 3, 4]⟩

def HilbertCurveConjecture : Prop := EntersCycle HilbertCurve

theorem HilbertCurveCycleEdges : List.zipWith (fun n next => HilbertCurve.step n == next)
    HilbertCurve.cycle (HilbertCurve.cycle.drop 1 ++ [1]) = [true, true, true] := by decide

def SierpinskiPentagon : Rule := ⟨5, #[1, 9, 3, 3, 1], #[0, 8, 7, 4, 9], [2, 7, 10]⟩

def SierpinskiPentagonConjecture : Prop := EntersCycle SierpinskiPentagon

theorem SierpinskiPentagonCycleEdges : List.zipWith (fun n next => SierpinskiPentagon.step n == next)
    SierpinskiPentagon.cycle (SierpinskiPentagon.cycle.drop 1 ++ [2]) = [true, true, true] := by decide

def SierpinskiHexagon : Rule := ⟨6, #[1, 4, 2, 11, 1, 6], #[0, 8, 9, 4, 6, 1], [2, 9, 15, 26, 17, 13, 16, 8, 11, 7, 12]⟩

def SierpinskiHexagonConjecture : Prop := EntersCycle SierpinskiHexagon

theorem SierpinskiHexagonCycleEdges : List.zipWith (fun n next => SierpinskiHexagon.step n == next)
    SierpinskiHexagon.cycle (SierpinskiHexagon.cycle.drop 1 ++ [2]) = [true, true, true, true, true, true, true, true, true, true, true] := by decide

def MinkowskiSausage : Rule := ⟨8, #[1, 2, 1, 8, 1, 4, 3, 15], #[0, 4, 15, 2, 3, 10, 2, 3], [1, 4, 3, 2, 15, 18, 17, 8]⟩

def MinkowskiSausageConjecture : Prop := EntersCycle MinkowskiSausage

theorem MinkowskiSausageCycleEdges : List.zipWith (fun n next => MinkowskiSausage.step n == next)
    MinkowskiSausage.cycle (MinkowskiSausage.cycle.drop 1 ++ [1]) = [true, true, true, true, true, true, true, true] := by decide

def TwoByFiveCantorProduct : Rule := ⟨10, #[1, 13, 10, 8, 4, 1, 6, 4, 8, 1], #[0, 17, 16, 1, 20, 9, 17, 12, 11, 14], [16, 23, 17]⟩

def TwoByFiveCantorProductConjecture : Prop := EntersCycle TwoByFiveCantorProduct

theorem TwoByFiveCantorProductCycleEdges : List.zipWith (fun n next => TwoByFiveCantorProduct.step n == next)
    TwoByFiveCantorProduct.cycle (TwoByFiveCantorProduct.cycle.drop 1 ++ [16]) = [true, true, true] := by decide

def ThreeByFourCantorProduct : Rule := ⟨12, #[1, 1, 8, 12, 17, 5, 4, 3, 10, 5, 1, 5], #[0, 9, 1, 1, 8, 16, 3, 5, 17, 8, 3, 1], [1, 9, 8, 17, 21, 13, 10, 3]⟩

def ThreeByFourCantorProductConjecture : Prop := EntersCycle ThreeByFourCantorProduct

theorem ThreeByFourCantorProductCycleEdges : List.zipWith (fun n next => ThreeByFourCantorProduct.step n == next)
    ThreeByFourCantorProduct.cycle (ThreeByFourCantorProduct.cycle.drop 1 ++ [1]) = [true, true, true, true, true, true, true, true] := by decide

def FourByFiveCantorProduct : Rule := ⟨20, #[1, 8, 14, 10, 23, 1, 9, 3, 13, 6, 1, 12, 20, 15, 9, 13, 5, 5, 6, 17], #[0, 16, 33, 11, 36, 14, 7, 39, 26, 14, 17, 32, 4, 9, 31, 38, 35, 14, 23, 15], [16, 35, 51, 56, 45]⟩

def FourByFiveCantorProductConjecture : Prop := EntersCycle FourByFiveCantorProduct

theorem FourByFiveCantorProductCycleEdges : List.zipWith (fun n next => FourByFiveCantorProduct.step n == next)
    FourByFiveCantorProduct.cycle (FourByFiveCantorProduct.cycle.drop 1 ++ [16]) = [true, true, true, true, true] := by decide

def ElevenOfThirteenCantorSet : Rule := ⟨11, #[1, 11, 5, 12, 7, 1, 2, 3, 9, 4, 11], #[0, 22, 17, 15, 17, 3, 7, 20, 1, 14, 8], [3, 15, 24, 27, 5]⟩

def ElevenOfThirteenCantorSetConjecture : Prop := EntersCycle ElevenOfThirteenCantorSet

theorem ElevenOfThirteenCantorSetCycleEdges : List.zipWith (fun n next => ElevenOfThirteenCantorSet.step n == next)
    ElevenOfThirteenCantorSet.cycle (ElevenOfThirteenCantorSet.cycle.drop 1 ++ [3]) = [true, true, true, true, true] := by decide

def ThirteenOfFifteenCantorSet : Rule := ⟨13, #[1, 8, 2, 6, 2, 8, 16, 5, 1, 6, 1, 7, 6], #[0, 15, 19, 6, 17, 1, 23, 13, 1, 13, 4, 18, 6], [1, 15, 21, 2, 19, 39, 3, 6, 23, 5]⟩

def ThirteenOfFifteenCantorSetConjecture : Prop := EntersCycle ThirteenOfFifteenCantorSet

theorem ThirteenOfFifteenCantorSetCycleEdges : List.zipWith (fun n next => ThirteenOfFifteenCantorSet.step n == next)
    ThirteenOfFifteenCantorSet.cycle (ThirteenOfFifteenCantorSet.cycle.drop 1 ++ [1]) = [true, true, true, true, true, true, true, true, true, true] := by decide

def ThreeByFiveCantorProduct : Rule := ⟨15, #[1, 4, 5, 5, 14, 3, 11, 29, 5, 12, 3, 3, 11, 6, 7], #[0, 11, 11, 25, 2, 19, 12, 19, 9, 1, 12, 17, 13, 7, 26], [1, 11, 17, 16, 15]⟩

def ThreeByFiveCantorProductConjecture : Prop := EntersCycle ThreeByFiveCantorProduct

theorem ThreeByFiveCantorProductCycleEdges : List.zipWith (fun n next => ThreeByFiveCantorProduct.step n == next)
    ThreeByFiveCantorProduct.cycle (ThreeByFiveCantorProduct.cycle.drop 1 ++ [1]) = [true, true, true, true, true] := by decide

def FourByFourCantorProduct : Rule := ⟨16, #[1, 5, 6, 2, 10, 5, 3, 23, 3, 7, 3, 16, 1, 2, 13, 10], #[0, 19, 10, 18, 21, 3, 21, 6, 4, 29, 16, 1, 28, 1, 5, 7], [4, 21, 8]⟩

def FourByFourCantorProductConjecture : Prop := EntersCycle FourByFourCantorProduct

theorem FourByFourCantorProductCycleEdges : List.zipWith (fun n next => FourByFourCantorProduct.step n == next)
    FourByFourCantorProduct.cycle (FourByFourCantorProduct.cycle.drop 1 ++ [4]) = [true, true, true] := by decide

end FractalCollatz
