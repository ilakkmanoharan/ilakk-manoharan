import catalogue from "./verified-results.json";
import { catalogueSource } from "./catalogue-source";

const sourceRoot = `https://github.com/ilakkmanoharan/LemmaPilot/blob/${catalogueSource}/research/pnp-resolution-replay`;
const groups = [...new Set(catalogue.modules.map((item) => item.group))];
const link = "underline decoration-muted-foreground/60 underline-offset-4 hover:decoration-primary";

export function VerifiedResults() {
  return (
    <section
      id="verified-results"
      aria-labelledby="verified-results-title"
      className="mt-5 scroll-mt-24 rounded-2xl border p-5 sm:p-7"
    >
      <h2 id="verified-results-title" className="font-heading text-2xl font-semibold">
        Lean-verified results catalogue
      </h2>
      <p className="mt-3 leading-7">
        Lean {catalogue.leanVersion} checked {catalogue.modules.length} modules with trust level
        {" "}{catalogue.trustLevel}. The catalogue links {catalogue.namedTheorems} named theorems and
        {" "}{catalogue.examples} checked examples. The dependency audit also inspected
        {" "}{catalogue.auditedConstants.toLocaleString("en-US")} theorem constants, including
        generated helpers.
      </p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        These results cover restricted SAT solvers, proof systems, and cache models. P versus NP
        remains open.
      </p>
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <a href={`${sourceRoot}/VERIFIED-RESULTS.md`} className={link}>Catalogue and reproduction steps on GitHub</a>
        <a href={`${sourceRoot}/verified-results.json`} className={link}>Theorem and axiom index</a>
      </p>
      <div className="mt-5 space-y-6">
        {groups.map((group) => (
          <section key={group}>
            <h3 className="mb-2 font-heading text-lg font-semibold">{group}</h3>
            <div className="divide-y rounded-xl border">
              {catalogue.modules.filter((item) => item.group === group).map((item) => {
                const file = `${sourceRoot}/${item.module}.lean`;
                return (
                  <details key={item.module} className="px-4 py-3">
                    <summary className="cursor-pointer font-medium">
                      {item.title}
                      <span className="ml-2 text-sm font-normal text-muted-foreground">
                        {item.declarations.length} declarations
                      </span>
                    </summary>
                    <p className="mt-2 text-sm leading-6">{item.summary}</p>
                    <p className="mt-2 text-sm"><a href={file} className={link}>{item.module}.lean</a></p>
                    <ul className="mt-3 space-y-1.5 border-l pl-3 text-sm">
                      {item.declarations.map(({ name, line, kind }) => (
                        <li key={line} className="break-words">
                          <a href={`${file}#L${line}`} className={link}>
                            <code>{name}</code>
                          </a>
                          {kind === "example" && (
                            <span className="ml-2 text-muted-foreground">Checked example</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </details>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
