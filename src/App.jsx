import { useState, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: #0d1b2a;
    --navy-mid: #152236;
    --navy-light: #1e3352;
    --cream: #f5ede0;
    --cream-dim: #e8ddd0;
    --amber: #c8780a;
    --amber-light: #e8960f;
    --sage: #4a7c59;
    --text-primary: #f0e8da;
    --text-muted: #8fa3b8;
    --border: rgba(200,180,150,0.15);
    --glow: rgba(200,120,10,0.12);
  }

  body {
    background: var(--navy);
    color: var(--text-primary);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    line-height: 1.6;
  }

  .app {
    max-width: 900px;
    margin: 0 auto;
    padding: 48px 24px 80px;
  }

  .header {
    margin-bottom: 56px;
    position: relative;
  }

  .header::before {
    content: '';
    position: absolute;
    top: -24px;
    left: -40px;
    width: 180px;
    height: 180px;
    background: radial-gradient(circle, var(--glow) 0%, transparent 70%);
    pointer-events: none;
  }

  .eyebrow {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--amber);
    margin-bottom: 12px;
  }

  .title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 5vw, 3.2rem);
    font-weight: 700;
    line-height: 1.15;
    color: var(--cream);
    margin-bottom: 16px;
  }

  .title em {
    font-style: italic;
    color: var(--amber-light);
  }

  .subtitle {
    font-size: 15px;
    color: var(--text-muted);
    max-width: 520px;
    font-weight: 300;
  }

  .form-card {
    background: var(--navy-mid);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 40px;
    margin-bottom: 32px;
  }

  .form-section-title {
    font-family: 'Playfair Display', serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--amber);
    margin-bottom: 24px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border);
  }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .form-group.full {
    grid-column: 1 / -1;
  }

  label {
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  input, textarea, select {
    background: var(--navy);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 12px 16px;
    color: var(--cream);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 300;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
    width: 100%;
  }

  input:focus, textarea:focus, select:focus {
    border-color: var(--amber);
    box-shadow: 0 0 0 3px var(--glow);
  }

  input::placeholder, textarea::placeholder {
    color: rgba(143,163,184,0.4);
  }

  textarea {
    resize: vertical;
    min-height: 80px;
  }

  select option {
    background: var(--navy-mid);
  }

  .objectives-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 8px;
  }

  .objective-row {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .objective-row input {
    flex: 1;
  }

  .btn-remove {
    background: none;
    border: 1px solid rgba(200,120,10,0.3);
    border-radius: 6px;
    color: var(--amber);
    width: 32px;
    height: 32px;
    cursor: pointer;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s;
  }

  .btn-remove:hover {
    background: rgba(200,120,10,0.1);
    border-color: var(--amber);
  }

  .btn-add {
    background: none;
    border: 1px dashed rgba(200,120,10,0.4);
    border-radius: 8px;
    color: var(--amber);
    padding: 10px 16px;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    width: 100%;
    transition: all 0.2s;
    margin-top: 4px;
  }

  .btn-add:hover {
    background: rgba(200,120,10,0.08);
    border-color: var(--amber-light);
  }

  .generate-btn {
    width: 100%;
    background: linear-gradient(135deg, var(--amber) 0%, var(--amber-light) 100%);
    border: none;
    border-radius: 10px;
    padding: 16px 32px;
    color: var(--navy);
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    letter-spacing: 0.04em;
    transition: all 0.25s;
    position: relative;
    overflow: hidden;
  }

  .generate-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 100%);
    opacity: 0;
    transition: opacity 0.2s;
  }

  .generate-btn:hover::before { opacity: 1; }
  .generate-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(200,120,10,0.35); }
  .generate-btn:active { transform: translateY(0); }
  .generate-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .loading-state {
    text-align: center;
    padding: 60px 40px;
    background: var(--navy-mid);
    border: 1px solid var(--border);
    border-radius: 16px;
  }

  .loading-dots {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-bottom: 20px;
  }

  .loading-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--amber);
    animation: pulse 1.4s ease-in-out infinite;
  }

  .loading-dot:nth-child(2) { animation-delay: 0.2s; }
  .loading-dot:nth-child(3) { animation-delay: 0.4s; }

  @keyframes pulse {
    0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
    40% { transform: scale(1); opacity: 1; }
  }

  .loading-text {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    color: var(--cream);
    margin-bottom: 8px;
  }

  .loading-sub {
    font-size: 13px;
    color: var(--text-muted);
    font-weight: 300;
  }

  .outline-container {
    animation: fadeUp 0.4s ease;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .outline-header {
    background: var(--navy-mid);
    border: 1px solid var(--border);
    border-radius: 16px 16px 0 0;
    padding: 32px 40px;
    border-bottom: none;
  }

  .outline-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.4rem, 3vw, 2rem);
    font-weight: 700;
    color: var(--cream);
    margin-bottom: 8px;
  }

  .outline-meta {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
  }

  .meta-tag {
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--amber);
    background: rgba(200,120,10,0.1);
    border: 1px solid rgba(200,120,10,0.2);
    border-radius: 4px;
    padding: 4px 10px;
  }

  .outline-body {
    background: var(--navy-mid);
    border: 1px solid var(--border);
    border-radius: 0 0 16px 16px;
    padding: 0 40px 40px;
  }

  .outline-section {
    padding: 28px 0;
    border-bottom: 1px solid var(--border);
  }

  .outline-section:last-child { border-bottom: none; }

  .section-label {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--amber);
    margin-bottom: 12px;
  }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    font-weight: 600;
    color: var(--cream);
    margin-bottom: 12px;
  }

  .section-content {
    font-size: 14px;
    color: var(--text-muted);
    line-height: 1.75;
    font-weight: 300;
  }

  .section-content p { margin-bottom: 8px; }
  .section-content p:last-child { margin-bottom: 0; }

  .unit-grid {
    display: grid;
    gap: 16px;
    margin-top: 8px;
  }

  .unit-card {
    background: var(--navy);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 20px;
  }

  .unit-number {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--sage);
    margin-bottom: 6px;
  }

  .unit-title {
    font-family: 'Playfair Display', serif;
    font-size: 15px;
    font-weight: 600;
    color: var(--cream);
    margin-bottom: 8px;
  }

  .unit-desc {
    font-size: 13px;
    color: var(--text-muted);
    line-height: 1.65;
    font-weight: 300;
  }

  .lessons-list {
    margin-top: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .lesson-item {
    font-size: 12px;
    color: var(--text-muted);
    padding-left: 16px;
    position: relative;
    font-weight: 300;
  }

  .lesson-item::before {
    content: '→';
    position: absolute;
    left: 0;
    color: var(--amber);
    font-size: 10px;
  }

  .objectives-display {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .objective-item {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 14px;
    color: var(--text-muted);
    font-weight: 300;
  }

  .objective-bullet {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--amber);
    margin-top: 7px;
    flex-shrink: 0;
  }

  .action-bar {
    display: flex;
    gap: 12px;
    margin-top: 24px;
  }

  .btn-secondary {
    flex: 1;
    background: none;
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 14px 24px;
    color: var(--text-muted);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 400;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-secondary:hover {
    border-color: var(--cream-dim);
    color: var(--cream);
  }

  .btn-download {
    flex: 2;
    background: var(--navy-light);
    border: 1px solid var(--sage);
    border-radius: 10px;
    padding: 14px 24px;
    color: var(--sage);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.04em;
  }

  .btn-download:hover {
    background: rgba(74,124,89,0.15);
    box-shadow: 0 4px 16px rgba(74,124,89,0.2);
  }

  .error-msg {
    background: rgba(180,60,60,0.1);
    border: 1px solid rgba(180,60,60,0.3);
    border-radius: 10px;
    padding: 16px 20px;
    color: #e88;
    font-size: 14px;
    margin-top: 16px;
  }

  @media (max-width: 600px) {
    .form-grid { grid-template-columns: 1fr; }
    .form-card { padding: 24px; }
    .outline-header, .outline-body { padding-left: 24px; padding-right: 24px; }
    .action-bar { flex-direction: column; }
  }
`;

const LOADING_MESSAGES = [
  "Analyzing your inputs...",
  "Structuring learning objectives...",
  "Building your course framework...",
  "Applying ADDIE principles...",
  "Almost there...",
];

export default function CourseOutlineGenerator() {
  const [form, setForm] = useState({
    title: "",
    audience: "",
    duration: "",
    level: "Beginner",
    objectives: [""],
    standards: "",
    deliveryMode: "Asynchronous online",
  });
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(0);
  const [outline, setOutline] = useState(null);
  const [error, setError] = useState(null);
  const loadingRef = useRef(null);

  const updateField = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const updateObjective = (i, val) => {
    const updated = [...form.objectives];
    updated[i] = val;
    setForm((f) => ({ ...f, objectives: updated }));
  };

  const addObjective = () => setForm((f) => ({ ...f, objectives: [...f.objectives, ""] }));

  const removeObjective = (i) => {
    if (form.objectives.length === 1) return;
    setForm((f) => ({ ...f, objectives: f.objectives.filter((_, idx) => idx !== i) }));
  };

  const generate = async () => {
    setError(null);
    setOutline(null);
    setLoading(true);
    setLoadingMsg(0);

    loadingRef.current = setInterval(() => {
      setLoadingMsg((m) => (m + 1) % LOADING_MESSAGES.length);
    }, 1800);

    const prompt = `You are an expert instructional designer. Generate a comprehensive, ADDIE-model course outline.

Course Details:
- Title: ${form.title}
- Target Audience: ${form.audience}
- Duration: ${form.duration}
- Level: ${form.level}
- Delivery Mode: ${form.deliveryMode}
- Learning Objectives: ${form.objectives.filter(Boolean).join("; ")}
${form.standards ? `- Standards to align to: ${form.standards}` : ""}

Return ONLY a valid JSON object with this exact structure (no markdown, no backticks):
{
  "courseTitle": "string",
  "audience": "string",
  "duration": "string",
  "level": "string",
  "deliveryMode": "string",
  "overview": "2-3 sentence course overview",
  "needsAnalysis": "2-3 sentences on the learning gap this course addresses",
  "objectives": ["array of 4-6 specific, measurable learning objectives using Bloom's taxonomy verbs"],
  "units": [
    {
      "number": 1,
      "title": "Unit Title",
      "description": "1-2 sentence unit overview",
      "lessons": ["Lesson 1 title", "Lesson 2 title", "Lesson 3 title"]
    }
  ],
  "assessmentStrategy": "2-3 sentences describing formative and summative assessment approach",
  "implementationNotes": "2-3 sentences on facilitation, tools, or delivery considerations",
  "evaluationPlan": "2-3 sentences on how course effectiveness will be measured (Kirkpatrick levels)",
  "standardsAlignment": "Brief note on how content aligns to provided standards, or 'No specific standards provided' if none"
}

Generate 4-6 units appropriate for the duration. Be specific and practical.`;

    try {
      const response = await fetch("/api/generate-outline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      const text = data.content?.map((b) => b.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setOutline(parsed);
    } catch (err) {
      setError("Something went wrong generating your outline. Please try again.");
      console.error(err);
    } finally {
      clearInterval(loadingRef.current);
      setLoading(false);
    }
  };

  const downloadDocx = () => {
    if (!outline) return;
    const content = buildDocxText(outline);
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${outline.courseTitle.replace(/\s+/g, "_")}_Course_Outline.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const buildDocxText = (o) => `
COURSE OUTLINE
==============
${o.courseTitle}

COURSE INFORMATION
------------------
Audience: ${o.audience}
Duration: ${o.duration}
Level: ${o.level}
Delivery Mode: ${o.deliveryMode}

COURSE OVERVIEW
---------------
${o.overview}

NEEDS ANALYSIS
--------------
${o.needsAnalysis}

LEARNING OBJECTIVES
-------------------
${o.objectives.map((obj, i) => `${i + 1}. ${obj}`).join("\n")}

UNIT BREAKDOWN
--------------
${o.units.map((u) => `Unit ${u.number}: ${u.title}\n${u.description}\nLessons:\n${u.lessons.map((l) => `  - ${l}`).join("\n")}`).join("\n\n")}

ASSESSMENT STRATEGY
-------------------
${o.assessmentStrategy}

IMPLEMENTATION NOTES
--------------------
${o.implementationNotes}

EVALUATION PLAN
---------------
${o.evaluationPlan}

STANDARDS ALIGNMENT
-------------------
${o.standardsAlignment}

---
Generated with Course Outline Generator | kirashinnportfolio.netlify.app
`.trim();

  const isValid = form.title && form.audience && form.duration && form.objectives.some(Boolean);

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div className="eyebrow">ADDIE-Powered</div>
          <h1 className="title">
            Course Outline <em>Generator</em>
          </h1>
          <p className="subtitle">
            Input your course parameters and get a complete, structured outline built on
            instructional design best practices.
          </p>
        </div>

        {!outline && (
          <div className="form-card">
            <div className="form-section-title">Course Parameters</div>

            <div className="form-grid">
              <div className="form-group full">
                <label>Course Title *</label>
                <input
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="e.g. Introduction to Personal Finance"
                />
              </div>

              <div className="form-group">
                <label>Target Audience *</label>
                <input
                  value={form.audience}
                  onChange={(e) => updateField("audience", e.target.value)}
                  placeholder="e.g. High school students, grades 9-12"
                />
              </div>

              <div className="form-group">
                <label>Course Duration *</label>
                <input
                  value={form.duration}
                  onChange={(e) => updateField("duration", e.target.value)}
                  placeholder="e.g. 6 weeks, 18 hours, 1 semester"
                />
              </div>

              <div className="form-group">
                <label>Experience Level</label>
                <select
                  value={form.level}
                  onChange={(e) => updateField("level", e.target.value)}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>Mixed levels</option>
                </select>
              </div>

              <div className="form-group">
                <label>Delivery Mode</label>
                <select
                  value={form.deliveryMode}
                  onChange={(e) => updateField("deliveryMode", e.target.value)}
                >
                  <option>Asynchronous online</option>
                  <option>Synchronous online</option>
                  <option>Blended / hybrid</option>
                  <option>In-person classroom</option>
                  <option>Self-paced</option>
                </select>
              </div>

              <div className="form-group full">
                <label>Learning Objectives *</label>
                <div className="objectives-list">
                  {form.objectives.map((obj, i) => (
                    <div key={i} className="objective-row">
                      <input
                        value={obj}
                        onChange={(e) => updateObjective(i, e.target.value)}
                        placeholder={`e.g. Students will be able to create a personal budget`}
                      />
                      <button className="btn-remove" onClick={() => removeObjective(i)}>×</button>
                    </div>
                  ))}
                </div>
                <button className="btn-add" onClick={addObjective}>+ Add Objective</button>
              </div>

              <div className="form-group full">
                <label>Standards Alignment (optional)</label>
                <textarea
                  value={form.standards}
                  onChange={(e) => updateField("standards", e.target.value)}
                  placeholder="e.g. Georgia CTAE, CSTA K-12 Standards, Common Core Math..."
                  rows={3}
                />
              </div>
            </div>

            <button className="generate-btn" onClick={generate} disabled={!isValid || loading}>
              Generate Course Outline →
            </button>

            {error && <div className="error-msg">{error}</div>}
          </div>
        )}

        {loading && (
          <div className="loading-state">
            <div className="loading-dots">
              <div className="loading-dot" />
              <div className="loading-dot" />
              <div className="loading-dot" />
            </div>
            <div className="loading-text">{LOADING_MESSAGES[loadingMsg]}</div>
            <div className="loading-sub">Designing your course structure...</div>
          </div>
        )}

        {outline && !loading && (
          <div className="outline-container">
            <div className="outline-header">
              <div className="eyebrow">Generated Course Outline</div>
              <div className="outline-title">{outline.courseTitle}</div>
              <div className="outline-meta">
                <span className="meta-tag">{outline.audience}</span>
                <span className="meta-tag">{outline.duration}</span>
                <span className="meta-tag">{outline.level}</span>
                <span className="meta-tag">{outline.deliveryMode}</span>
              </div>
            </div>

            <div className="outline-body">
              <div className="outline-section">
                <div className="section-label">Overview</div>
                <div className="section-content"><p>{outline.overview}</p></div>
              </div>

              <div className="outline-section">
                <div className="section-label">Needs Analysis</div>
                <div className="section-content"><p>{outline.needsAnalysis}</p></div>
              </div>

              <div className="outline-section">
                <div className="section-label">Learning Objectives</div>
                <div className="objectives-display">
                  {outline.objectives.map((obj, i) => (
                    <div key={i} className="objective-item">
                      <div className="objective-bullet" />
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="outline-section">
                <div className="section-label">Unit Breakdown</div>
                <div className="unit-grid">
                  {outline.units.map((unit) => (
                    <div key={unit.number} className="unit-card">
                      <div className="unit-number">Unit {unit.number}</div>
                      <div className="unit-title">{unit.title}</div>
                      <div className="unit-desc">{unit.description}</div>
                      <div className="lessons-list">
                        {unit.lessons.map((lesson, i) => (
                          <div key={i} className="lesson-item">{lesson}</div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="outline-section">
                <div className="section-label">Assessment Strategy</div>
                <div className="section-content"><p>{outline.assessmentStrategy}</p></div>
              </div>

              <div className="outline-section">
                <div className="section-label">Implementation Notes</div>
                <div className="section-content"><p>{outline.implementationNotes}</p></div>
              </div>

              <div className="outline-section">
                <div className="section-label">Evaluation Plan</div>
                <div className="section-content"><p>{outline.evaluationPlan}</p></div>
              </div>

              {outline.standardsAlignment && outline.standardsAlignment !== "No specific standards provided" && (
                <div className="outline-section">
                  <div className="section-label">Standards Alignment</div>
                  <div className="section-content"><p>{outline.standardsAlignment}</p></div>
                </div>
              )}
            </div>

            <div className="action-bar">
              <button className="btn-secondary" onClick={() => setOutline(null)}>
                ← Start Over
              </button>
              <button className="btn-download" onClick={downloadDocx}>
                ↓ Download as .txt (DOCX-ready)
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}