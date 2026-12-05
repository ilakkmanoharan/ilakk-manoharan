import { InterestPage } from "../interest-page";
import { interests } from "../interests";

const interest = interests[0];

export const metadata = { title: interest.title, description: interest.question };

export default function Page() {
  return (
    <InterestPage interest={interest}>
      <article className="mt-12 max-w-3xl space-y-6 border-t pt-8 leading-7" aria-labelledby="parallel-sat">
        <header>
          <h2 id="parallel-sat" className="font-heading text-3xl font-semibold">Can GPUs make SAT easy?</h2>
          <p className="mt-3">
            In <cite>Parallel SAT Search with GPU Workers</cite>, Ilakkuvaselvi Manoharan asks what happens
            when we use GPUs to check many possible solutions at once. The paper shows how parallel
            search can reduce waiting time and explains what it would take to reduce the total work.
          </p>
          <p className="mt-3 text-sm">
            <a className="font-medium underline underline-offset-4" href="https://sci-layer.vercel.app/articles/parallel-sat-search-with-gpu-workers">
              Read Parallel SAT Search with GPU Workers on SciLayer
            </a>
          </p>
        </header>

        <section className="space-y-3">
          <h3 className="font-heading text-xl font-semibold">Splitting the search across GPU workers</h3>
          <p>
            SAT asks whether assigning true or false to the variables in a Boolean formula can make the
            whole formula true. A solver can choose an unassigned variable and create two tasks, one for
            each value. Every satisfying assignment belongs to one of those branches, so the split
            preserves every possible solution.
          </p>
          <p>
            The paper proposes giving GPU workers a time budget and splitting unfinished tasks into smaller
            ones. A neural network could rank branches or help choose the next variable. When a worker
            reaches its time limit, the solver can queue the unresolved task or split it again. One verified
            assignment settles a satisfiable instance. For an unsatisfiable instance, the solver must rule
            out every remaining branch.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="font-heading text-xl font-semibold">Shorter runtime can still take exponential work</h3>
          <p>
            A formula with <var>m</var> variables has 2<sup><var>m</var></sup> complete assignments.
            With one worker per assignment, the solver can check them simultaneously and combine the
            results in <var>m</var> more rounds by taking the OR of pairs of results. This gives polynomial
            parallel time with exponentially many workers. Going from 20 variables to 40 multiplies the
            number of assignments by more than a million.
          </p>
          <p>
            The paper studies two ways to reduce the work. <strong>Residual merging</strong> combines
            branches that leave the same formula after substitution. <strong>Resolution</strong> eliminates
            a variable by combining clauses that can force it to take conflicting values. Both preserve
            satisfiability. The paper proves a polynomial bound for resolution when a suitable variable
            order keeps the number of interacting variables small.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="font-heading text-xl font-semibold">What would settle P versus NP?</h3>
          <p>
            An exact SAT solver that used both polynomial parallel time and polynomially many processors
            on every input would prove P = NP. A sequential computer could simulate that amount of
            parallel work in polynomial time. The paper identifies a condition that would give this result.
            After each round, compress the search while preserving whether any satisfying assignment exists
            and keep the compression itself within polynomial resource bounds. GPU scheduling and neural
            guidance give ways to organize the search. The worst-case compression guarantee remains open.
          </p>
        </section>
      </article>

      <section className="mt-8 max-w-3xl" aria-labelledby="parallel-sat-video">
        <h2 id="parallel-sat-video" className="font-heading text-2xl font-semibold">Video explanation</h2>
        <video
          controls
          playsInline
          preload="metadata"
          poster="/lemmapilot/media/parallel-sat-explainer.jpg"
          aria-labelledby="parallel-sat-video"
          className="mt-3 aspect-video w-full rounded-lg bg-black"
        >
          <source src="/lemmapilot/media/parallel-sat-explainer.mp4" type="video/mp4" />
          <track kind="captions" srcLang="en" label="English" src="/lemmapilot/media/parallel-sat-explainer.vtt" />
          <a href="/lemmapilot/media/parallel-sat-explainer.mp4">Download the explainer video</a>
        </video>
      </section>

      <article className="mt-12 max-w-3xl space-y-6 border-t pt-8 leading-7" aria-labelledby="certified-clause-learning">
        <header>
          <h2 id="certified-clause-learning" className="font-heading text-3xl font-semibold">
            Certified Clause Learning and Neural Ranking in SAT Search
          </h2>
          <p className="mt-3">
            Ilakkuvaselvi Manoharan’s third SAT note builds on <cite>Parallel SAT Search with GPU Workers</cite>
            {" "}and <cite>Residual Compression in SAT Search and the P versus NP Problem</cite>. It asks
            which search decisions a solver can safely reuse, and whether a neural ranker can find useful
            clauses sooner.
          </p>
          <p className="mt-3 text-sm">
            <a
              className="font-medium underline underline-offset-4"
              href="https://sci-layer.vercel.app/articles/certified-clause-learning-neural-sat"
            >
              Read Certified Clause Learning and Neural Ranking in SAT Search on SciLayer
            </a>
          </p>
        </header>

        <section className="space-y-3">
          <h3 className="font-heading text-xl font-semibold">Learning clauses and reusing conflicts</h3>
          <p>
            A partial assignment can leave a smaller formula, called a residual. If a solver has already
            proved a residual unsatisfiable, it can sometimes reuse that result after renaming variables
            and checking how the clauses relate. Lean verifies the rules for this reuse, for removing
            branches that violate learned clauses, and for certifying conflicts with paths through an
            implication graph.
          </p>
          <p>
            In one example, two wider clauses hide each link of an implication chain. Resolution exposes
            the links, and the recovered chain connects a variable forced true to one forced false. The
            path certifies that the formula is unsatisfiable.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="font-heading text-xl font-semibold">What the neural ranker learned</h3>
          <p>
            A ranker that saw only the number of edges entering and leaving each endpoint found a conflict
            with fewer checked resolutions on three generated instances. Its advantage disappeared when
            the distractor chains had the same degree features as the conflicting chain. On the
            512-link matched instances, the neural ranker and a simple degree heuristic both averaged
            about 2,557 checked resolutions over 20 runs.
          </p>
          <p>
            These experiments measure checked resolutions on generated instances. The broader question
            remains whether an exact solver can find, rank, and verify its candidates within a
            polynomial worst-case work bound on every SAT input.
          </p>
        </section>
      </article>

      <section className="mt-8 max-w-3xl" aria-labelledby="certified-sat-video">
        <h2 id="certified-sat-video" className="font-heading text-2xl font-semibold">
          Video explanation of clause learning and neural ranking
        </h2>
        <video
          controls
          playsInline
          preload="metadata"
          poster="/lemmapilot/media/certified-sat-explainer.jpg"
          aria-labelledby="certified-sat-video"
          className="mt-3 aspect-video w-full rounded-lg bg-black"
        >
          <source src="/lemmapilot/media/certified-sat-explainer.mp4" type="video/mp4" />
          <track kind="captions" srcLang="en" label="English" src="/lemmapilot/media/certified-sat-explainer.vtt" />
          <a href="/lemmapilot/media/certified-sat-explainer.mp4">Download the clause learning explainer</a>
        </video>
      </section>
    </InterestPage>
  );
}
