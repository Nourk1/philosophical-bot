import { useState } from "react";

export default function App() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyze() {
    if (!question.trim()) return;
    setLoading(true);
    setResponse("Thinking...");

    const prompt = `
You are a philosophical assistant helping users make decisions through two perspectives:
1. Descartes’ Method of Doubt — logical, structured reasoning seeking certainty.
2. Socratic Questioning — thought-provoking dialogue exposing assumptions.

For the user's question: "${question}"

Respond in this format:

🧩 Descartes’ Method:
[your analysis]

💭 Socratic Method:
[your reflective questions]
`;

    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer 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", // <-- replace this
        },
        body: JSON.stringify({
          model: "mistralai/mistral-7b-instruct",
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      setResponse(data.choices[0].message.content);
    } catch (err) {
      console.error(err);
      setResponse("⚠️ Error: Unable to connect to AI service.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "sans-serif",
        maxWidth: "600px",
        margin: "auto",
      }}
    >
      <h1>🧠 Philosophical Decision Helper</h1>
      <p style={{ color: "#666" }}>
        Ask a question, and I’ll respond with both Descartes’ and Socrates’
        perspectives.
      </p>

      <textarea
        rows="3"
        style={{ width: "100%", marginTop: "1rem" }}
        placeholder="Type your question here..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button
        onClick={analyze}
        disabled={loading}
        style={{
          marginTop: "1rem",
          padding: "0.5rem 1rem",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Thinking..." : "Analyze"}
      </button>

      {response && (
        <pre style={{ whiteSpace: "pre-wrap", marginTop: "2rem" }}>
          {response}
        </pre>
      )}
    </div>
  );
}
