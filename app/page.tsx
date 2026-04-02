"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import type { PitchResult } from "@/lib/types";

const initialForm = {
  what: "",
  who: "",
  problem: ""
};

type UiMode = "input" | "loading" | "result";

export default function Home() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState<PitchResult | null>(null);
  const [mode, setMode] = useState<UiMode>("input");
  const [error, setError] = useState("");
  const [generationSeconds, setGenerationSeconds] = useState<number | null>(null);
  const [copiedPitch, setCopiedPitch] = useState<"professional" | "casual" | null>(
    null
  );
  const [showStartOverConfirm, setShowStartOverConfirm] = useState(false);
  const isLoading = mode === "loading";

  const isDisabled =
    isLoading || !form.what.trim() || !form.who.trim() || !form.problem.trim();

  async function generatePitch() {
    setError("");
    const previousMode = mode;
    const previousResult = result;
    const startedAt = performance.now();
    setMode("loading");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = (await response.json()) as PitchResult & { error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Generation failed. Please try again.");
      }

      setResult(data);
      setGenerationSeconds(
        Math.max(0.1, Math.round(((performance.now() - startedAt) / 1000) * 10) / 10)
      );
      setMode("result");
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Generation failed. Please try again."
      );
      setResult(previousResult);
      setMode(previousMode === "result" && previousResult ? "result" : "input");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);
    await generatePitch();
  }

  async function handleCopy(
    text: string,
    pitchType: "professional" | "casual"
  ) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPitch(pitchType);
      window.setTimeout(() => {
        setCopiedPitch((current) => (current === pitchType ? null : current));
      }, 1500);
    } catch {
      setError("Copy failed. Please try again.");
    }
  }

  function handleEditIdea() {
    setError("");
    setMode("input");
  }

  function handleStartOver() {
    setForm(initialForm);
    setResult(null);
    setError("");
    setGenerationSeconds(null);
    setCopiedPitch(null);
    setShowStartOverConfirm(false);
    setMode("input");
  }

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <header className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Image src="/logo.svg" alt="Elebechi logo" width={36} height={36} />
              <span className="text-lg font-semibold text-neutral-950">
                Elebechi
              </span>
            </div>
            {mode === "input" ? (
              <>
                <p className="text-xl font-medium leading-8 text-neutral-950 sm:text-2xl">
                  Not everyone gets your idea — Elebechi helps you say it better.
                </p>
                <p className="text-sm text-neutral-600">Describe your idea below:</p>
              </>
            ) : null}
            {mode === "result" && generationSeconds !== null ? (
              <p className="text-sm text-neutral-500">
                ✨ Generated in {generationSeconds} seconds
              </p>
            ) : null}
          </header>

          <div className="mt-8">
        {mode === "input" ? (
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-neutral-800">
                What are you building?
              </span>
              <textarea
                required
                rows={3}
                value={form.what}
                placeholder="An AI tool that helps students prepare for interviews"
                disabled={isLoading}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    what: event.target.value
                  }))
                }
                className="min-h-[5.5rem] resize-y rounded-xl border border-neutral-300 px-3 py-3 text-sm text-neutral-900 outline-none transition focus:border-neutral-500 disabled:cursor-not-allowed disabled:bg-neutral-100"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-neutral-800">
                Who is it for?
              </span>
              <textarea
                required
                rows={3}
                value={form.who}
                placeholder="College students applying for internships"
                disabled={isLoading}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    who: event.target.value
                  }))
                }
                className="min-h-[5.5rem] resize-y rounded-xl border border-neutral-300 px-3 py-3 text-sm text-neutral-900 outline-none transition focus:border-neutral-500 disabled:cursor-not-allowed disabled:bg-neutral-100"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-neutral-800">
                What problem do they have?
              </span>
              <textarea
                required
                rows={3}
                value={form.problem}
                placeholder="They don't know how to structure their answers"
                disabled={isLoading}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    problem: event.target.value
                  }))
                }
                className="min-h-[5.5rem] resize-y rounded-xl border border-neutral-300 px-3 py-3 text-sm text-neutral-900 outline-none transition focus:border-neutral-500 disabled:cursor-not-allowed disabled:bg-neutral-100"
              />
            </label>

            <button
              type="submit"
              disabled={isDisabled}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-neutral-900 px-4 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300"
            >
              Generate Elevator Pitch
            </button>
          </form>
        ) : null}

        {mode === "loading" ? (
          <section className="flex min-h-[18rem] flex-col items-center justify-center gap-4">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-200 border-t-neutral-900" />
            <p className="text-sm text-neutral-600">Generating...</p>
          </section>
        ) : null}

        {error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        {mode === "result" && result ? (
          <section className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-medium text-neutral-700">
                  Idea Summary
                </h2>
                <button
                  type="button"
                  onClick={handleEditIdea}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-neutral-300 px-3 text-sm font-medium text-neutral-800 transition hover:border-neutral-400"
                >
                  Edit Idea
                </button>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 text-sm text-neutral-700">
                <p>
                  <span className="font-medium text-neutral-900">What:</span>{" "}
                  {result.ideaSummary.what}
                </p>
                <p className="mt-2">
                  <span className="font-medium text-neutral-900">Who:</span>{" "}
                  {result.ideaSummary.who}
                </p>
                <p className="mt-2">
                  <span className="font-medium text-neutral-900">Problem:</span>{" "}
                  {result.ideaSummary.problem}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-neutral-950">
                  Professional Elevator Pitch
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(result.professionalPitch, "professional")
                  }
                  className={`inline-flex h-9 items-center justify-center gap-1 rounded-lg border px-3 text-sm font-medium transition ${
                    copiedPitch === "professional"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-neutral-300 text-neutral-800 hover:border-neutral-400"
                  }`}
                >
                  {copiedPitch === "professional" ? (
                    <>
                      <span aria-hidden="true">✓</span>
                      Copied
                    </>
                  ) : (
                    "Copy"
                  )}
                </button>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 text-base leading-7 text-neutral-900 shadow-sm">
                {result.professionalPitch}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-neutral-950">
                  Casual Elevator Pitch
                </h2>
                <button
                  type="button"
                  onClick={() => handleCopy(result.casualPitch, "casual")}
                  className={`inline-flex h-9 items-center justify-center gap-1 rounded-lg border px-3 text-sm font-medium transition ${
                    copiedPitch === "casual"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-neutral-300 text-neutral-800 hover:border-neutral-400"
                  }`}
                >
                  {copiedPitch === "casual" ? (
                    <>
                      <span aria-hidden="true">✓</span>
                      Copied
                    </>
                  ) : (
                    "Copy"
                  )}
                </button>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 text-base leading-7 text-neutral-900 shadow-sm">
                {result.casualPitch}
              </div>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={generatePitch}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-neutral-900 px-4 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Regenerate
              </button>
              <button
                type="button"
                onClick={() => setShowStartOverConfirm(true)}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-neutral-300 px-4 text-sm font-medium text-neutral-800 transition hover:border-neutral-400"
              >
                Start Over
              </button>
            </div>
          </section>
        ) : null}
          </div>
        </div>

        <footer className="mt-16 text-center text-sm text-gray-400">
          Made by Rui — fueled by matcha 🍵 & city pop 🌃
        </footer>
      </div>

      {showStartOverConfirm ? (
        <div className="fixed inset-0 flex items-center justify-center bg-black/20 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg ring-1 ring-black/5">
            <p className="text-sm text-neutral-800">
              This will clear your current idea and results. Continue?
            </p>
            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowStartOverConfirm(false)}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-neutral-300 px-4 text-sm font-medium text-neutral-800 transition hover:border-neutral-400"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleStartOver}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-neutral-900 px-4 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Start Over
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
