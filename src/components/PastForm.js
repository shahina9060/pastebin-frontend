import { useState } from "react";
import API from "../api";

const PasteForm = () =>{
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [pasteUrl, setPasteUrl] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setPasteUrl(null);

    try {
      const payload = {
        content,
        ttl_seconds: ttl ? parseInt(ttl) : undefined,
        max_views: maxViews ? parseInt(maxViews) : undefined,
      };

      const res = await API.post("/api/pastes", payload);
      console.log("res",res);
      setPasteUrl(res.data.url);
      setContent("");
      setTtl("");
      setMaxViews("");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto" }}>
      <h2>Create a New Paste</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <textarea
            placeholder="Paste your content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            style={{ width: "100%" }}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <input
            type="number"
            placeholder="TTL in seconds (optional)"
            value={ttl}
            onChange={(e) => setTtl(e.target.value)}
            style={{ width: "100%" }}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <input
            type="number"
            placeholder="Max views (optional)"
            value={maxViews}
            onChange={(e) => setMaxViews(e.target.value)}
            style={{ width: "100%" }}
          />
        </div>

        <button type="submit" style={{ padding: "0.5rem 1rem" }}>Create Paste</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {pasteUrl && (
        <p>
          Paste created! View it here: <a href={pasteUrl} target="_blank" rel="noreferrer">{pasteUrl}</a>
        </p>
      )}
    </div>
  );
}
export default PasteForm