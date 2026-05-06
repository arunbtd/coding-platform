import { useState } from "react";
import { api } from "../api/client";

const initialForm = {
  title: "",
  difficulty: "Easy",
  description: "",
  input: "",
  output: "",
};

const AdminPage = () => {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      const data = await api.addProblem(form);
      setMessage(typeof data === "string" ? data : "Problem added successfully");
      setForm(initialForm);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h1>Admin - Add Problem</h1>
      <form className="admin-form" onSubmit={onSubmit}>
        <input name="title" value={form.title} onChange={onChange} placeholder="Title" required />
        <select name="difficulty" value={form.difficulty} onChange={onChange}>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <textarea
          name="description"
          value={form.description}
          onChange={onChange}
          placeholder="Description"
          rows={4}
          required
        />
        <textarea name="input" value={form.input} onChange={onChange} placeholder="Input" rows={3} required />
        <textarea name="output" value={form.output} onChange={onChange} placeholder="Output" rows={3} required />
        <button type="submit">Add Problem</button>
      </form>
      {message && <p>{message}</p>}
      {error && <p className="error">{error}</p>}
    </section>
  );
};

export default AdminPage;
