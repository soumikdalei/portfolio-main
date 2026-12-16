import React, { useState } from 'react';
import { motion } from 'framer-motion';

const blueprints = {
  'proj-sampatti': {
    title: 'Ask Sampatti — RAG Chatbot Flow',
    nodes: [
      { id: 'ui', label: 'Conversational UI', role: 'React.js Query Stream', col: 'col-span-2', accent: 'white' },
      { id: 'ret', label: 'RAG Retriever', role: 'Qdrant Vector Search', col: 'col-span-1', accent: 'cobalt' },
      { id: 'orc', label: 'LangChain Graph', role: 'Context & Prompting', col: 'col-span-1', accent: 'lime' },
      { id: 'llm', label: 'LLM Inference', role: 'Grounded Response', col: 'col-span-1', accent: 'lime' },
      { id: 'api', label: 'Backend API', role: 'Python REST Layer', col: 'col-span-1', accent: 'cobalt' },
    ],
    notes: {
      ui: 'Interactive React.js chat interface supporting multi-turn user queries and clear formatting.',
      ret: 'Retrieves relevant domain context chunks via Qdrant semantic similarity search.',
      orc: 'Assembles retrieved context and conversation history into structured prompts.',
      llm: 'Generates grounded responses anchored in retrieved context rather than guesswork.',
      api: 'Serves conversational endpoints with clean request/response validation.',
    },
  },
  'proj-samadhan': {
    title: 'SAMADHAN — Grievance Workflow',
    nodes: [
      { id: 'intake', label: 'Citizen Portal', role: 'Structured Submission', col: 'col-span-2', accent: 'white' },
      { id: 'route', label: 'Triage & Routing', role: 'Department Categorizer', col: 'col-span-1', accent: 'lime' },
      { id: 'api', label: 'REST API Layer', role: 'Node.js / Python', col: 'col-span-1', accent: 'cobalt' },
      { id: 'db', label: 'Case Persistence', role: 'MongoDB / SQL', col: 'col-span-1', accent: 'cobalt' },
      { id: 'track', label: 'Status Tracker', role: 'Resolution Timeline', col: 'col-span-1', accent: 'lime' },
    ],
    notes: {
      intake: 'Collects categorized citizen grievances cleanly through an accessible web interface.',
      route: 'Organizes and routes complaints to the appropriate civic workflow queue.',
      api: 'Handles grievance creation, updates, and role-oriented retrieval endpoints.',
      db: 'Persists case records, timestamps, and resolution histories reliably.',
      track: 'Provides transparent case status visibility from submission to resolution.',
    },
  },
  'proj-1': {
    title: 'FinPilot AI — Advisory Pipeline',
    nodes: [
      { id: 'in', label: 'React.js Profile UI', role: 'Income · Savings · Risk', col: 'col-span-2', accent: 'white' },
      { id: 'score', label: 'Health Scorer', role: '0–100 Scale Engine', col: 'col-span-1', accent: 'lime' },
      { id: 'guard', label: 'Safety Guardrails', role: 'No Speculative Advice', col: 'col-span-1', accent: 'cobalt' },
      { id: 'llm', label: 'LangChain + Gemini', role: 'Compliance Prompting', col: 'col-span-1', accent: 'lime' },
      { id: 'api', label: 'FastAPI + Pydantic', role: 'Structured Output JSON', col: 'col-span-1', accent: 'cobalt' },
    ],
    notes: {
      in: 'Collects income, savings, monthly expenses, and risk tolerance dynamically in React.js.',
      score: 'Computes a multi-dimensional financial health score (0–100) from user inputs.',
      guard: 'Enforces prompt-level compliance rules blocking speculative stock recommendations.',
      llm: 'Orchestrates Google Generative AI (Gemini) via LangChain for beginner-friendly guidance.',
      api: 'Modular FastAPI backend validates LLM responses against strict Pydantic schemas.',
    },
  },
  'proj-2': {
    title: 'Fake Image Detection — XAI Pipeline',
    nodes: [
      { id: 'casia', label: 'CASIA v2.0 Input', role: 'Authentic & Manipulated', col: 'col-span-2', accent: 'white' },
      { id: 'ela', label: 'Error Level Analysis', role: 'Compression Artifacts', col: 'col-span-1', accent: 'cobalt' },
      { id: 'dwt', label: 'DWT-DCT-SVD', role: 'Watermark & Frequency', col: 'col-span-1', accent: 'lime' },
      { id: 'cnn', label: 'CNN Ensemble', role: 'Fine-Tuned Transfer', col: 'col-span-1', accent: 'lime' },
      { id: 'grad', label: 'Grad-CAM Heatmap', role: 'Spatial Forgery XAI', col: 'col-span-1', accent: 'cobalt' },
    ],
    notes: {
      casia: 'Trained and benchmarked across authentic and manipulated samples in CASIA v2.0.',
      ela: 'Highlights JPEG re-saving and compression inconsistencies invisible to human eyes.',
      dwt: 'Applies frequency and singular-value decomposition transforms to surface hidden traces.',
      cnn: 'Combines fine-tuned CNN architectures in an ensemble for generalization across edits.',
      grad: 'Generates spatial Grad-CAM activation overlays explaining where forgery occurred.',
    },
  },
  'proj-3': {
    title: 'Food Vision — EfficientNetB0 Pipeline',
    nodes: [
      { id: 'ds', label: 'Food101 Dataset', role: '101 Visual Categories', col: 'col-span-2', accent: 'white' },
      { id: 'aug', label: 'Augmentation', role: 'Regularization & Crop', col: 'col-span-1', accent: 'cobalt' },
      { id: 'eff', label: 'EfficientNetB0', role: 'Transfer Learning Base', col: 'col-span-1', accent: 'lime' },
      { id: 'lr', label: 'LR Scheduling', role: 'Fine-Tuning Strategy', col: 'col-span-1', accent: 'lime' },
      { id: 'eval', label: 'Confusion Matrix', role: '76% Test Accuracy', col: 'col-span-1', accent: 'cobalt' },
    ],
    notes: {
      ds: 'Multi-class food classification across 101 fine-grained categories on Google Colab.',
      aug: 'Applies image transformations to reduce overfitting on limited training samples.',
      eff: 'Leverages pre-trained EfficientNetB0 feature representations in TensorFlow / Keras.',
      lr: 'Combines progressive unfreezing with learning rate scheduling for stable convergence.',
      eval: 'Tracks accuracy/loss curves and misclassification diagnostics to achieve 76% accuracy.',
    },
  },
  'proj-4': {
    title: 'Job Portal — MERN Architecture',
    nodes: [
      { id: 'ui', label: 'React.js + Tailwind', role: 'Recruiter & Applicant UI', col: 'col-span-2', accent: 'white' },
      { id: 'jwt', label: 'JWT Auth & RBAC', role: 'Role-Based Access', col: 'col-span-1', accent: 'lime' },
      { id: 'exp', label: 'Node.js + Express', role: 'REST API & Tracking', col: 'col-span-1', accent: 'cobalt' },
      { id: 'idx', label: 'MongoDB Indexing', role: 'Text & Compound (-25%)', col: 'col-span-1', accent: 'lime' },
      { id: 'ver', label: 'Vercel CI/CD', role: 'Production Deployment', col: 'col-span-1', accent: 'cobalt' },
    ],
    notes: {
      ui: 'Multi-filter search and real-time application status tracking built in React.js.',
      jwt: 'Separates recruiter posting controls from applicant workflows using signed JWTs.',
      exp: 'Handles job CRUD, filter queries, and status transitions through Express REST endpoints.',
      idx: 'MongoDB text search and compound indexing reduced query response time by 25%.',
      ver: 'Automated build and deployment workflow hosted on Vercel.',
    },
  },
};

export default function ArchitectureDiagram({ projectId, onInspect }) {
  const spec = blueprints[projectId] || blueprints['proj-sampatti'];
  const [activeNode, setActiveNode] = useState(spec.nodes[0].id);

  return (
    <div className="rounded-xl bg-nexus-ink border border-nexus-border p-5 font-mono text-xs space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-[10px] text-nexus-muted">
        <span className="text-nexus-white uppercase tracking-wider">{spec.title}</span>
        <span className="text-nexus-lime">INTERACTIVE SPEC</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {spec.nodes.map((node, idx) => {
          const isSelected = activeNode === node.id;
          const colClass = node.col === 'col-span-2' ? 'sm:col-span-2' : 'sm:col-span-1';
          const accentBorder =
            isSelected
              ? 'border-nexus-lime bg-nexus-elevated'
              : node.accent === 'cobalt'
              ? 'border-nexus-cobalt/35 bg-nexus-surface hover:border-nexus-cobalt'
              : node.accent === 'lime'
              ? 'border-nexus-lime/30 bg-nexus-surface hover:border-nexus-lime'
              : 'border-nexus-border bg-nexus-surface hover:border-nexus-white/40';

          return (
            <motion.button
              key={node.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setActiveNode(node.id)}
              onClick={() => setActiveNode(node.id)}
              className={`${colClass} text-left p-3 rounded-lg border transition-colors ${accentBorder}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-nexus-white">{node.label}</span>
                <span className="text-[9px] text-nexus-muted">0{idx + 1}</span>
              </div>
              <div className="text-[10px] text-nexus-muted mt-0.5">{node.role}</div>
            </motion.button>
          );
        })}
      </div>

      <div className="p-3.5 rounded-lg bg-nexus-surface border border-nexus-border text-[11px] leading-relaxed">
        <span className="text-nexus-lime uppercase text-[9px] tracking-wider block mb-1">
          Subsystem Annotation
        </span>
        <p className="font-sans text-nexus-warm">{spec.notes[activeNode]}</p>
      </div>

      <button
        type="button"
        onClick={onInspect}
        className="w-full py-2.5 bg-nexus-elevated hover:bg-nexus-lime hover:text-nexus-ink text-nexus-white transition-colors duration-200 text-center text-[11px] uppercase tracking-wider font-semibold rounded-lg border border-nexus-border hover:border-nexus-lime"
      >
        Open Full Technical Specification
      </button>
    </div>
  );
}
