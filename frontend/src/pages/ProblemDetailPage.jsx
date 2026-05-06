import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/client";

const cppStarter = `#include <bits/stdc++.h>
using namespace std;

int main() {
    return 0;
}`;

const pyStarter = `def solve():
    pass

if __name__ == "__main__":
    solve()`;

const ProblemDetailPage = () => {
  const { slug } = useParams();
  const [problem, setProblem] = useState(null);
  const [lang, setLang] = useState("cpp");
  const [code, setCode] = useState(cppStarter);
  const [input, setInput] = useState("");
  const [runResult, setRunResult] = useState("");
  const [submitResult, setSubmitResult] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProblem = async () => {
      try {
        const data = await api.getProblem(slug);
        setProblem(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadProblem();
  }, [slug]);

  const handleLanguageChange = (event) => {
    const nextLang = event.target.value;
    setLang(nextLang);
    setCode(nextLang === "cpp" ? cppStarter : pyStarter);
  };

  const runCode = async () => {
    try {
      setRunResult("Running...");
      const data = await api.runCode(lang, code, input);
      setRunResult(typeof data === "string" ? data : JSON.stringify(data, null, 2));
    } catch (err) {
      setRunResult(err.message);
    }
  };

  const submitCode = async () => {
    try {
      setSubmitResult("Submitting...");
      const data = await api.checkProblem(slug, lang, code);
      setSubmitResult(data);
    } catch (err) {
      setSubmitResult(err.message);
    }
  };

  if (!problem) return <p>{error || "Loading problem..."}</p>;

  return (
    <section className="problem-page">
      <h1>{problem.title}</h1>
      <p>
        <strong>Difficulty:</strong> {problem.difficulty}
      </p>
      <p>{problem.description}</p>
      <p>
        <strong>Input:</strong> {problem.input}
      </p>
      <p>
        <strong>Expected Output:</strong> {problem.output}
      </p>

      <div className="editor-controls">
        <label htmlFor="lang-select">Language</label>
        <select id="lang-select" value={lang} onChange={handleLanguageChange}>
          <option value="cpp">C++</option>
          <option value="py">Python</option>
        </select>
      </div>

      <textarea rows={14} value={code} onChange={(event) => setCode(event.target.value)} />
      <textarea
        rows={5}
        placeholder="Custom input for Run Code"
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />
      <div className="actions">
        <button type="button" onClick={runCode}>
          Run Code
        </button>
        <button type="button" onClick={submitCode}>
          Submit
        </button>
      </div>

      <p>
        <strong>Run Output:</strong>
      </p>
      <pre>{runResult}</pre>
      <p>
        <strong>Submission Result:</strong>
      </p>
      <pre>{submitResult}</pre>
    </section>
  );
};

export default ProblemDetailPage;
