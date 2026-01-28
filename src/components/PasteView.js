import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

const PasteView =()=> {
  const { id } = useParams();
  const [paste, setPaste] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPaste = async () => {
      try {
        const res = await API.get(`/api/pastes/${id}`);
        setPaste(res.data);
      } catch (err) {
        setError(err.response?.data?.error || "Paste not found");
      }
    };

    fetchPaste();
  }, [id]);

  if (error) return <p style={{ color: "red", textAlign: "center", marginTop: "2rem" }}>{error}</p>;

  if (!paste) return <p style={{ textAlign: "center", marginTop: "2rem" }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 800, margin: "2rem auto", background: "#f4f4f4", padding: "1rem", borderRadius: "8px" }}>
      <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{paste.content}</pre>
      <p>
        {paste.remaining_views !== null && <>Remaining Views: {paste.remaining_views}</>}
      </p>
      <p>Expires At: {paste.expires_at ? new Date(paste.expires_at).toLocaleString() : "Never"}</p>
    </div>
  );
}

export default PasteView;