"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ResultsTable, type FilingPeriod } from "./demo";

import testedFilings from "./tested-filings.json";

const extractorUrl = "https://filingtrace-extractor.vercel.app/api/extract";
const maxBytes = 4 * 1024 * 1024;
const inputStyle = "rounded-lg border border-border bg-background px-3 py-2 text-sm";

type Report = {
  filing: string;
  company: string;
  periods: FilingPeriod[];
  candidate_pages: number[];
  stage_seconds: Record<string, number>;
};

type Result = { report: Report; page_count: number };

export function FilingTraceUpload() {
  const [source, setSource] = useState<"upload" | "tested">("upload");
  const [selectedFilename, setSelectedFilename] = useState("");
  const [file, setFile] = useState<File>();
  const [pdfUrl, setPdfUrl] = useState("");
  const [limit, setLimit] = useState("12");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result>();

  useEffect(() => () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
  }, [pdfUrl]);

  const tested = testedFilings.find(({ filename }) => filename === selectedFilename);
  const testedUrl = tested ? `/filingtrace/filings/${tested.filename}` : "";
  const usingTested = source === "tested";
  const sourceUrl = usingTested ? testedUrl : pdfUrl;
  const filename = usingTested ? tested?.filename : file?.name;

  function clearResult() {
    setResult(undefined);
    setError("");
  }

  async function extract(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || (usingTested ? !tested : !file)) return;
    clearResult();
    if (!usingTested && file && (!file.name.toLowerCase().endsWith(".pdf") || file.size === 0 || file.size > maxBytes)) {
      setError("Choose a non-empty PDF no larger than 4 MiB.");
      return;
    }

    setPending(true);
    try {
      let pdf: Blob | undefined = file;
      if (usingTested) {
        const sample = await fetch(testedUrl, { signal: AbortSignal.timeout(15_000) }).catch(() => null);
        if (!sample?.ok || !sample.headers.get("content-type")?.includes("application/pdf")) {
          setError("The tested PDF could not be loaded. Try again or upload a copy from your computer.");
          return;
        }
        pdf = await sample.blob();
      }
      const response = await fetch(`${extractorUrl}?pageLimit=${limit}`, {
        method: "POST",
        headers: { "Content-Type": "application/pdf" },
        body: pdf,
        signal: AbortSignal.timeout(75_000),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.report) {
        setError(data?.error ?? (response.status === 413 ? "The PDF exceeds the upload limit." : "The extraction service could not process this PDF."));
        return;
      }
      setResult(data);
    } catch (failure) {
      setError(failure instanceof DOMException && failure.name === "TimeoutError"
        ? "Extraction timed out. Try a smaller text-based filing."
        : "The extraction service could not be reached. Try again in a moment.");
    } finally {
      setPending(false);
    }
  }

  const report = result?.report;

  return (
    <Card className="overflow-hidden border-border/80">
      <CardContent className="space-y-5 px-4 py-6 sm:px-7">
        <form className="space-y-4" onSubmit={extract} aria-busy={pending}>
          <fieldset className="flex flex-wrap gap-3" disabled={pending}>
            <legend className="mb-2 text-sm font-semibold">Choose a PDF source</legend>
            <label className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
              <input type="radio" name="pdf-source" checked={!usingTested} onChange={() => {
                setSource("upload");
                clearResult();
              }} />
              Upload from my computer
            </label>
            <label className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
              <input type="radio" name="pdf-source" checked={usingTested} onChange={() => {
                setSource("tested");
                clearResult();
              }} />
              Select a tested 10-K
            </label>
          </fieldset>
          <div className="flex flex-wrap items-end gap-4">
            {usingTested ? (
              <div className="grid min-w-0 gap-2 text-sm font-medium">
                <label htmlFor="filingtrace-tested">Tested 10-K PDF</label>
                <select id="filingtrace-tested" className={inputStyle} disabled={pending} required value={selectedFilename} onChange={(event) => {
                  setSelectedFilename(event.currentTarget.value);
                  clearResult();
                }}>
                  <option value="">Choose a filing</option>
                  {testedFilings.map((filing) => <option key={filing.filename} value={filing.filename}>{filing.company} · FY{filing.fiscalYear}</option>)}
                </select>
              </div>
            ) : null}
            <div hidden={usingTested} className={usingTested ? "hidden" : "grid min-w-0 gap-2 text-sm font-medium"}>
              <label htmlFor="filingtrace-pdf">10-K PDF</label>
              <input id="filingtrace-pdf" className={`w-full max-w-full ${inputStyle}`} type="file" accept=".pdf,application/pdf" disabled={pending || usingTested} required={!usingTested} onChange={(event) => {
                const selected = event.currentTarget.files?.[0];
                setFile(selected);
                setPdfUrl(selected ? URL.createObjectURL(selected) : "");
                setResult(undefined);
                setError("");
              }} />
            </div>
            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="filingtrace-upload-limit">Candidate pages</label>
              <select id="filingtrace-upload-limit" className={inputStyle} disabled={pending} value={limit} onChange={(event) => {
                setLimit(event.currentTarget.value);
                setResult(undefined);
                setError("");
              }}>
                {["1", "4", "12"].map((value) => <option value={value} key={value}>{value}</option>)}
              </select>
            </div>
            <Button type="submit" disabled={!(usingTested ? tested : file) || pending}>{pending ? "Extracting…" : "Run extraction"}</Button>
          </div>
          {usingTested && <p className="text-xs leading-5 text-muted-foreground">The tested PDFs are copies of the original benchmark editions. Each selection runs the live extractor. {tested && <a href={testedUrl} download={tested.filename} className="font-medium text-primary underline">Download this PDF</a>}</p>}
          {!usingTested && <p className="text-xs leading-5 text-muted-foreground">Upload a text-based PDF that opens without a password up to 4 MiB and 350 pages. The file is sent to the Vercel extractor for this run. Source links open your original local PDF.</p>}
          {pending && <p role="status" className="text-sm text-muted-foreground">Running the Python extractor. Larger filings may take a minute.</p>}
          {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
        </form>
        <details className="rounded-lg border border-border p-3">
          <summary className="cursor-pointer text-sm font-medium">Download tested 10-K PDFs ({testedFilings.length})</summary>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {testedFilings.map((filing) => (
              <li key={filing.filename}><a className="text-sm text-primary underline underline-offset-2" href={`/filingtrace/filings/${filing.filename}`} download={filing.filename}>{filing.company} FY{filing.fiscalYear} PDF</a></li>
            ))}
          </ul>
        </details>
        {report && result && (
          <div className="space-y-4 border-t border-border pt-5" aria-live="polite">
            <div>
              <h3 className="font-heading text-xl font-semibold">{report.company === "uploaded-10k" ? (usingTested ? tested?.company : filename) : report.company}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{result.page_count} PDF pages · {report.periods.length} fiscal periods · {Object.values(report.stage_seconds).reduce((sum, value) => sum + value, 0).toFixed(2)} s extraction pipeline</p>
            </div>
            {report.periods.length ? <ResultsTable periods={report.periods} url={sourceUrl} /> : (
              <p className="text-sm text-muted-foreground">No fiscal periods were resolved. Check that the filing has a selectable text layer.</p>
            )}
            <div>
              <p className="mb-2 text-sm font-medium">Ranked candidate pages</p>
              {report.candidate_pages.length ? (
                <div className="flex flex-wrap gap-2">
                  {report.candidate_pages.map((page) => <a key={page} className="rounded-md border border-border px-2 py-1 text-sm text-primary underline" href={`${sourceUrl}#page=${page}`} target="_blank" rel="noreferrer">PDF p. {page}</a>)}
                </div>
              ) : <p className="text-sm text-muted-foreground">No candidate pages found.</p>}
            </div>
            <a className="text-sm font-medium text-primary underline underline-offset-2" href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify({ ...report, filing: filename }, null, 2))}`} download="filingtrace-live-result.json">Download live result JSON</a>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
