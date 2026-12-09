import React, { useRef, useState, useEffect, useCallback, FormEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import {
  FiCheck,
  FiZap,
  FiCpu,
  FiCode,
  FiUsers,
  FiX,
  FiLayers,
  FiTarget,
  FiArrowUpRight,
  FiSend,
  FiUser,
  FiMail,
  FiMessageSquare,
  FiCopy,
  FiLinkedin,
  FiTwitter,
  FiVolume2,
  FiVolumeX,
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import "./styles/HaveQuestion.css";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

// Web3Forms Configuration (Direct Email Forwarding)
const WEB3FORMS_ACCESS_KEY = "5e2bcd94-0674-4224-9ae7-e7f122c540b7";
const CONTACT_EMAIL = "yashrajsharan2006@gmail.com";

// Subtle Web Audio API synthesis for tactile micro-interactions
const playSound = (type: "hover" | "click" | "select" | "celebrate") => {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (type === "hover") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(480, now + 0.04);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === "click" || type === "select") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.06);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === "celebrate") {
      const freqs = [523.25, 659.25, 783.99, 1046.5];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.07, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.22);
      });
    }
  } catch {
    // AudioContext silenced or unpermitted
  }
};

type RoleId = "internships" | "ai-research" | "collaborations" | "ml-engineering";

type RoleCard = {
  id: RoleId;
  tag: string;
  title: string;
  shortDesc: string;
  badge: string;
  accentColor: string;
  accentSoft: string;
  matchCategories: string[];
  defaultOpportunityType: string;
  icon: React.ReactNode;
  skills: string[];
  highlights: string[];
  deliverables: string;
};

const roleCards: RoleCard[] = [
  {
    id: "internships",
    tag: "ROLE 01",
    title: "INTERNSHIPS",
    shortDesc:
      "AI/ML engineering, data science, applied research, and model deployment.",
    badge: "Available 2026",
    accentColor: "#4ade80",
    accentSoft: "rgba(74, 222, 128, 0.12)",
    matchCategories: ["all", "recruiters"],
    defaultOpportunityType: "💼 Full-Time / Internship",
    icon: <FiZap />,
    skills: [
      "PyTorch",
      "Python",
      "FastAPI",
      "Docker",
      "MLOps",
      "Fine-Tuning",
      "Data Pipelines",
    ],
    highlights: [
      "Production ML inference pipelines with latency & memory optimizations",
      "End-to-end data ingestion, cleaning, feature engineering, and validation",
      "Rapid experimentation with SOTA open-source weights (Llama, Mistral, Whisper, ResNet)",
    ],
    deliverables:
      "High-throughput APIs, clean reproducible notebooks, and deployable systems.",
  },
  {
    id: "ai-research",
    tag: "ROLE 02",
    title: "AI RESEARCH",
    shortDesc:
      "Transformers, interpretability, autonomous systems, and human-AI workflows.",
    badge: "Active Focus",
    accentColor: "#38bdf8",
    accentSoft: "rgba(56, 189, 248, 0.12)",
    matchCategories: ["all", "labs"],
    defaultOpportunityType: "🔬 AI Research / Paper",
    icon: <FiCpu />,
    skills: [
      "Transformer Architecture",
      "Attention Probing",
      "LoRA / PEFT",
      "Multi-Agent Swarms",
      "LangChain/LlamaIndex",
      "Evaluation Suites",
    ],
    highlights: [
      "Mechanistic interpretability and attention map probing for generative models",
      "Multi-agent autonomous systems with tool calling, memory, and reasoning loops",
      "Domain-specific evaluation suites and synthetic benchmark generation",
    ],
    deliverables:
      "Research prototypes, benchmark papers, ablation reports, and novel architectures.",
  },
  {
    id: "collaborations",
    tag: "ROLE 03",
    title: "COLLABORATIONS",
    shortDesc:
      "Student teams, hackathons, prototype builds, and technical presentations.",
    badge: "High Energy",
    accentColor: "#fbbf24",
    accentSoft: "rgba(251, 191, 36, 0.12)",
    matchCategories: ["all", "hackers"],
    defaultOpportunityType: "🚀 Hackathon Team",
    icon: <FiUsers />,
    skills: [
      "Rapid Prototyping",
      "Full-Stack Demos",
      "Pitch Decks",
      "Hackathon Sprints",
      "System Architecture",
      "Open Source",
    ],
    highlights: [
      "Zero-to-one product shipping in fast 24–48h hackathon sprints",
      "Clean UI/UX design paired with intelligent backend agents and live databases",
      "Clear technical storytelling and engaging demo presentations",
    ],
    deliverables:
      "Interactive MVPs, live deployed demos, winning hackathon submissions, and open repos.",
  },
  {
    id: "ml-engineering",
    tag: "ROLE 04",
    title: "ML ENGINEERING ROLES",
    shortDesc:
      "Projects where clean baselines, useful metrics, and deployable systems matter.",
    badge: "Production Ready",
    accentColor: "#c2a4ff",
    accentSoft: "rgba(194, 164, 255, 0.12)",
    matchCategories: ["all", "recruiters", "labs"],
    defaultOpportunityType: "⚙️ ML Engineering",
    icon: <FiCode />,
    skills: [
      "ONNX / TensorRT",
      "Vector DBs (Milvus, Pinecone)",
      "Microservices",
      "REST / GraphQL",
      "Kubernetes",
      "CI/CD",
    ],
    highlights: [
      "Deploying quantized and compiled models on edge and cloud infrastructure",
      "RAG pipelines with hybrid keyword-dense retrieval, rerankers, and vector caches",
      "Rigorous unit testing, integration tests, and baseline performance benchmarks",
    ],
    deliverables:
      "Low-latency inference services, scalable vector search systems, and robust microservices.",
  },
];

const audienceFilters = [
  { id: "all", label: "⚡ All Opportunities", hint: "Show all 4 open paths" },
  { id: "recruiters", label: "💼 Recruiters & Leads", hint: "Internships & ML Engineering" },
  { id: "labs", label: "🔬 Research Labs", hint: "AI Research & Deep Learning" },
  { id: "hackers", label: "🚀 Founders & Hackathons", hint: "Fast Prototyping & Builds" },
];

type OpportunityOption = {
  label: string;
  linkedRoleId: RoleId | null;
};

const opportunityOptions: OpportunityOption[] = [
  { label: "🚀 Hackathon Team", linkedRoleId: "collaborations" },
  { label: "💼 Full-Time / Internship", linkedRoleId: "internships" },
  { label: "🔬 AI Research / Paper", linkedRoleId: "ai-research" },
  { label: "💡 Prototype / MVP Build", linkedRoleId: "collaborations" },
  { label: "⚙️ ML Engineering", linkedRoleId: "ml-engineering" },
  { label: "⚡ General Collaboration", linkedRoleId: null },
];

const getInitialFormState = () => ({
  name: "",
  email: "",
  projectType: roleCards[0].defaultOpportunityType,
  subject: "",
  message: "",
});

const HaveQuestion = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeTab, setActiveTab] = useState<"connect" | "deepdive">("connect");
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [inspectedRoleId, setInspectedRoleId] = useState<RoleId>("internships");
  const [targetRole, setTargetRole] = useState<RoleCard | null>(roleCards[0]);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);

  const [formData, setFormData] = useState(getInitialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const inspectedRole =
    roleCards.find((r) => r.id === inspectedRoleId) ?? roleCards[0];

  // Scroll-triggered entrance animation for banner
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const banner = section.querySelector(".havequestion-banner");
    if (banner) {
      gsap.fromTo(
        banner,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: banner,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger && section.contains(trigger.trigger as Node)) {
          trigger.kill();
        }
      });
    };
  }, []);

  // Light-dismiss fallback for browsers without closedby="any" support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        dialog.close();
      };
      dialog.addEventListener("click", handleBackdropClick);
      return () => dialog.removeEventListener("click", handleBackdropClick);
    }
  }, []);

  // Ensure ScrollSmoother is unpaused and timers cleared on unmount
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (closeResetTimerRef.current) clearTimeout(closeResetTimerRef.current);
      if (dialog?.open) {
        ScrollSmoother.get()?.paused(false);
      }
    };
  }, []);

  const openModal = useCallback(() => {
    if (closeResetTimerRef.current) {
      clearTimeout(closeResetTimerRef.current);
      closeResetTimerRef.current = null;
    }
    if (audioEnabled) playSound("select");
    setSubmitError(null);
    dialogRef.current?.showModal();
    ScrollSmoother.get()?.paused(true);
  }, [audioEnabled]);

  const handleDialogClose = useCallback(() => {
    ScrollSmoother.get()?.paused(false);
    if (closeResetTimerRef.current) clearTimeout(closeResetTimerRef.current);
    closeResetTimerRef.current = setTimeout(() => {
      setSubmitted(false);
      setSubmitError(null);
      setActiveTab("connect");
      setActiveFilter("all");
      setInspectedRoleId("internships");
      setFormData(getInitialFormState());
      setTargetRole(roleCards[0]);
      closeResetTimerRef.current = null;
    }, 300);
  }, []);

  const closeModal = useCallback(() => {
    if (audioEnabled) playSound("click");
    dialogRef.current?.close();
  }, [audioEnabled]);

  const handleTabSwitch = (tab: "connect" | "deepdive") => {
    if (audioEnabled) playSound("select");
    setActiveTab(tab);
    if (tab === "deepdive" && targetRole) {
      setInspectedRoleId(targetRole.id);
    }
  };

  const handleFilterClick = (filterId: string) => {
    if (audioEnabled) playSound("select");
    setActiveFilter(filterId);

    const firstMatching = roleCards.find(
      (r) => filterId === "all" || r.matchCategories.includes(filterId)
    );
    if (
      firstMatching &&
      !inspectedRole.matchCategories.includes(filterId) &&
      filterId !== "all"
    ) {
      setInspectedRoleId(firstMatching.id);
    }
  };

  const handleSelectRoleCard = (role: RoleCard) => {
    if (audioEnabled) playSound("click");
    setInspectedRoleId(role.id);
  };

  const handleConnectForRole = (role: RoleCard) => {
    if (audioEnabled) playSound("select");
    setTargetRole(role);
    setSubmitted(false);
    setSubmitError(null);
    setFormData((prev) => ({
      ...prev,
      projectType: role.defaultOpportunityType,
      subject: `Inquiry: ${role.title}`,
      message: `Hi Yash,\n\nI saw your work on ${role.title} and would like to discuss potential collaboration and opportunities with you.`,
    }));
    setActiveTab("connect");
  };

  const handleSelectOpportunityType = (option: OpportunityOption) => {
    if (audioEnabled) playSound("hover");
    const matchedRole = option.linkedRoleId
      ? roleCards.find((r) => r.id === option.linkedRoleId) ?? null
      : null;
    setTargetRole(matchedRole);
    if (matchedRole) {
      setInspectedRoleId(matchedRole.id);
    }
    setFormData((prev) => ({ ...prev, projectType: option.label }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioEnabled) playSound("click");
    try {
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = CONTACT_EMAIL;
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (audioEnabled) playSound("click");

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setSubmitError(
        "Please fill in your name, email, and message before sending."
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const cleanOpportunityType = formData.projectType
        .replace(/^[^\w]+/u, "")
        .trim();
      const resolvedSubject =
        formData.subject.trim() ||
        `Portfolio Inquiry: ${targetRole?.title || cleanOpportunityType}`;

      // Official Web3Forms FormData submission (browser sets multipart boundary; avoids CORS preflight)
      const payload = new FormData(e.currentTarget);
      payload.set("access_key", WEB3FORMS_ACCESS_KEY);
      payload.set("name", trimmedName);
      payload.set("email", trimmedEmail);
      payload.set("from_name", "Yash Raj Sharan Portfolio");
      payload.set("subject", resolvedSubject);
      payload.set("replyto", trimmedEmail);
      payload.set("opportunity_type", cleanOpportunityType);
      payload.set("target_role", targetRole?.title || "General Inquiry");
      payload.set("message", trimmedMessage);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
      });

      const rawText = await response.text();
      let result: { success?: boolean; message?: string } = {};
      try {
        result = JSON.parse(rawText) as {
          success?: boolean;
          message?: string;
        };
      } catch {
        result = {
          success: false,
          message: `Unexpected server response (HTTP ${response.status})`,
        };
      }

      if (response.ok && result.success) {
        if (audioEnabled) playSound("celebrate");
        setIsSubmitting(false);
        setSubmitted(true);
      } else {
        console.error("Web3Forms error response:", response.status, result);
        setIsSubmitting(false);
        const apiMsg = result.message ? ` (${result.message})` : "";
        setSubmitError(
          `Web3Forms couldn't forward this message${apiMsg}. Please use the email button below or copy ${CONTACT_EMAIL}.`
        );
      }
    } catch (err) {
      console.error("Web3Forms network error:", err);
      setIsSubmitting(false);
      setSubmitError(
        `Network error reaching Web3Forms. Please use the email button below or copy ${CONTACT_EMAIL}.`
      );
    }
  };

  const handleSendAnother = () => {
    if (audioEnabled) playSound("click");
    setSubmitted(false);
    setSubmitError(null);
    setFormData(getInitialFormState());
  };

  return (
    <div
      className="havequestion-section section-container"
      id="havequestion"
      ref={sectionRef}
    >
      {/* Banner */}
      <div className="havequestion-banner">
        <h2>Have a Question?</h2>
        <button
          type="button"
          className="havequestion-btn"
          onClick={openModal}
          data-cursor="disable"
        >
          <span>Click Here</span>
        </button>
      </div>

      {/* Unified Interactive Connect & Role Deep Dive Dialog */}
      <dialog
        ref={dialogRef}
        className="havequestion-dialog"
        aria-labelledby="hq-dialog-title"
        onClose={handleDialogClose}
        data-cursor="disable"
        {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      >
        <div className="havequestion-card" data-cursor="disable">
          {/* Top Header */}
          <div className="hq-modal-header">
            <div className="hq-modal-title-group">
              <span
                className="hq-modal-badge"
                style={
                  activeTab === "deepdive"
                    ? {
                        backgroundColor: inspectedRole.accentSoft,
                        borderColor: `${inspectedRole.accentColor}44`,
                        color: inspectedRole.accentColor,
                      }
                    : undefined
                }
              >
                {activeTab === "deepdive"
                  ? `${inspectedRole.tag} • ${inspectedRole.badge}`
                  : targetRole
                    ? `${targetRole.tag} • ${targetRole.title}`
                    : "OPEN TO WORK • AVAILABLE 2026"}
              </span>
              <h3 id="hq-dialog-title">
                {activeTab === "deepdive"
                  ? `${inspectedRole.title} — Deep Dive`
                  : "Connect & Collaborate with Yash"}
              </h3>
            </div>

            <div className="hq-header-controls">
              <button
                type="button"
                className={`hq-sfx-toggle ${audioEnabled ? "is-on" : ""}`}
                onClick={() => setAudioEnabled((prev) => !prev)}
                title={audioEnabled ? "Mute interactive SFX" : "Enable interactive SFX"}
                aria-label={audioEnabled ? "Mute interactive sound effects" : "Enable interactive sound effects"}
                data-cursor="disable"
              >
                {audioEnabled ? <FiVolume2 /> : <FiVolumeX />}
                <span>{audioEnabled ? "SFX ON" : "SFX OFF"}</span>
              </button>

              <button
                type="button"
                className="havequestion-close"
                onClick={closeModal}
                aria-label="Close dialog"
                data-cursor="disable"
              >
                <FiX />
              </button>
            </div>
          </div>

          {/* Mode Switcher Tabs: Connect Form (7th ss) <-> Roles & Deep Dive (6th ss) */}
          <div className="hq-mode-switcher" role="tablist" aria-label="Dialog Views">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "connect"}
              className={`hq-mode-tab ${activeTab === "connect" ? "is-active" : ""}`}
              onClick={() => handleTabSwitch("connect")}
              data-cursor="disable"
            >
              <FiSend />
              <span>Connect &amp; Inquiry</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "deepdive"}
              className={`hq-mode-tab ${activeTab === "deepdive" ? "is-active" : ""}`}
              onClick={() => handleTabSwitch("deepdive")}
              data-cursor="disable"
            >
              <FiLayers />
              <span>Roles &amp; Deep Dive</span>
              <span className="hq-mode-count">4</span>
            </button>
          </div>

          {/* ════════════════════════════════════════════════════════
              TAB 1: CONNECT & COLLABORATE FORM (From 7th Screenshot)
             ════════════════════════════════════════════════════════ */}
          {activeTab === "connect" && (
            <>
              {!submitted ? (
                <form className="hq-connect-form" onSubmit={handleSubmit}>
                  {/* Web3Forms Anti-Spam Honeypot */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="hq-subtext-row">
                    <p className="hq-modal-subtext">
                      {targetRole ? (
                        <>
                          Direct inquiry for <strong>{targetRole.title}</strong>.
                          Fill out this quick form to discuss projects,
                          hackathons, or opportunities.
                        </>
                      ) : (
                        <>
                          Have a question, idea, or collaboration in mind? Fill
                          out this quick form and Yash will get back within 24h.
                        </>
                      )}
                    </p>
                    <button
                      type="button"
                      className="hq-inspect-shortcut"
                      onClick={() => handleTabSwitch("deepdive")}
                      data-cursor="disable"
                    >
                      <span>
                        {targetRole
                          ? `Inspect ${targetRole.title} Stack`
                          : "Explore Open Roles"}
                      </span>
                      <FiArrowUpRight />
                    </button>
                  </div>

                  {/* Opportunity Type Pills */}
                  <div className="hq-form-group">
                    <span className="hq-form-label" id="hq-opportunity-label">
                      <FiTarget /> Opportunity Type:
                    </span>
                    <div
                      className="hq-type-pill-group"
                      role="group"
                      aria-labelledby="hq-opportunity-label"
                    >
                      {opportunityOptions.map((option) => {
                        const isSelected = formData.projectType === option.label;
                        return (
                          <button
                            type="button"
                            key={option.label}
                            aria-pressed={isSelected}
                            className={`hq-type-pill ${
                              isSelected ? "is-selected" : ""
                            }`}
                            onClick={() => handleSelectOpportunityType(option)}
                            data-cursor="disable"
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Two-Column Name & Email Row */}
                  <div className="hq-form-row">
                    <div className="hq-form-group">
                      <label htmlFor="hq-name" className="hq-form-label">
                        <FiUser /> Your Name / Org
                      </label>
                      <input
                        id="hq-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Alex (Founding Team)"
                        value={formData.name}
                        onChange={handleChange}
                        className="hq-form-input"
                      />
                    </div>

                    <div className="hq-form-group">
                      <label htmlFor="hq-email" className="hq-form-label">
                        <FiMail /> Your Email / Contact
                      </label>
                      <input
                        id="hq-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="hq-form-input"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="hq-form-group">
                    <label htmlFor="hq-subject" className="hq-form-label">
                      Subject
                    </label>
                    <input
                      id="hq-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder={
                        targetRole
                          ? `Inquiry: ${targetRole.title}`
                          : "What is this about?"
                      }
                      value={formData.subject}
                      onChange={handleChange}
                      className="hq-form-input"
                    />
                  </div>

                  {/* Note / Proposal */}
                  <div className="hq-form-group">
                    <label htmlFor="hq-message" className="hq-form-label">
                      <FiMessageSquare /> Note / Proposal
                    </label>
                    <textarea
                      id="hq-message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="hq-form-textarea"
                      placeholder="Tell me about your question, what you're building, timelines, or role specs..."
                    />
                  </div>

                  {submitError && (
                    <div className="hq-submit-error" role="alert">
                      <span>{submitError}</span>
                      <a
                        className="hq-mailto-fallback"
                        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                          formData.subject ||
                            `Inquiry: ${targetRole?.title || "Portfolio Contact"}`
                        )}&body=${encodeURIComponent(
                          `From: ${formData.name} (${formData.email})\nType: ${formData.projectType}\n\n${formData.message}`
                        )}`}
                      >
                        Send via Email App <FiArrowUpRight />
                      </a>
                    </div>
                  )}

                  {/* Footer: Quick Copy Email + Social Links + Submit CTA */}
                  <div className="hq-modal-footer">
                    <div className="hq-direct-social-pills">
                      <button
                        type="button"
                        className={`hq-quick-copy-email ${
                          copiedEmail ? "is-copied" : ""
                        }`}
                        onClick={handleCopyEmail}
                        title="Copy direct email"
                        data-cursor="disable"
                      >
                        {copiedEmail ? <FiCheck /> : <FiCopy />}
                        <span>
                          {copiedEmail ? "Copied Email!" : CONTACT_EMAIL}
                        </span>
                      </button>

                      <a
                        href="https://www.linkedin.com/in/yashraj10/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hq-social-quick-link"
                        title="LinkedIn Profile"
                        aria-label="LinkedIn Profile"
                        data-cursor="disable"
                      >
                        <FiLinkedin />
                      </a>

                      <a
                        href="https://x.com/therealyash_17"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hq-social-quick-link"
                        title="Twitter / X Profile"
                        aria-label="Twitter / X Profile"
                        data-cursor="disable"
                      >
                        <FiTwitter />
                      </a>
                    </div>

                    <button
                      type="submit"
                      className="hq-modal-submit-btn"
                      disabled={isSubmitting}
                      data-cursor="disable"
                    >
                      <FiSend />
                      <span>{isSubmitting ? "Sending..." : "Send Inquiry"}</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Success State */
                <div className="havequestion-success">
                  <div className="havequestion-success-icon">
                    <FiCheck />
                  </div>
                  <span className="hq-success-pill">INQUIRY DELIVERED</span>
                  <h4>Message Sent to Yash</h4>
                  <p>
                    Thank you for reaching out! Your inquiry regarding{" "}
                    <strong>{targetRole?.title || formData.projectType}</strong>{" "}
                    has been forwarded directly to Yash. You can expect a
                    response within &lt; 24 hours.
                  </p>
                  <div className="hq-success-actions">
                    <button
                      type="button"
                      className="hq-success-secondary"
                      onClick={handleSendAnother}
                      data-cursor="disable"
                    >
                      Send Another
                    </button>
                    <button
                      type="button"
                      className="havequestion-success-close"
                      onClick={closeModal}
                      data-cursor="disable"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ════════════════════════════════════════════════════════
              TAB 2: ROLES & DEEP DIVE (From 6th Screenshot)
             ════════════════════════════════════════════════════════ */}
          {activeTab === "deepdive" && (
            <div className="hq-deepdive-container">
              {/* Audience Filter Strip */}
              <div
                className="hq-filter-bar"
                role="tablist"
                aria-label="Filter opportunities by audience"
              >
                <span className="hq-filter-lead">
                  <FiTarget /> Filter:
                </span>
                {audienceFilters.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      type="button"
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      className={`hq-filter-pill ${isActive ? "is-active" : ""}`}
                      onClick={() => handleFilterClick(tab.id)}
                      title={tab.hint}
                      data-cursor="disable"
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* 4 Role Selector Cards */}
              <div className="hq-role-selector-grid">
                {roleCards.map((role) => {
                  const isMatch =
                    activeFilter === "all" ||
                    role.matchCategories.includes(activeFilter);
                  const isSelected = inspectedRole.id === role.id;

                  return (
                    <button
                      type="button"
                      key={role.id}
                      className={`hq-role-chip ${
                        isSelected ? "is-selected" : ""
                      } ${isMatch ? "is-match" : "is-dimmed"}`}
                      onClick={() => handleSelectRoleCard(role)}
                      onMouseEnter={() => {
                        if (audioEnabled) playSound("hover");
                      }}
                      aria-pressed={isSelected}
                      style={
                        {
                          "--role-accent": role.accentColor,
                          "--role-soft": role.accentSoft,
                        } as React.CSSProperties
                      }
                      data-cursor="disable"
                    >
                      <div className="hq-role-chip-top">
                        <span className="hq-role-chip-tag">{role.tag}</span>
                        <span className="hq-role-chip-icon">{role.icon}</span>
                      </div>
                      <span className="hq-role-chip-title">{role.title}</span>
                      {isMatch && activeFilter !== "all" && (
                        <span className="hq-role-match-badge">
                          <HiSparkles /> Match
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Deep Dive Inspection Panel */}
              <div
                className="hq-deepdive-panel"
                style={
                  {
                    "--role-accent": inspectedRole.accentColor,
                    "--role-soft": inspectedRole.accentSoft,
                  } as React.CSSProperties
                }
              >
                <p className="hq-deepdive-summary">{inspectedRole.shortDesc}</p>

                <div className="hq-deepdive-grid">
                  {/* Core Competencies & Stack */}
                  <div className="hq-deepdive-box">
                    <h4>
                      <FiLayers /> Core Competencies &amp; Stack
                    </h4>
                    <div className="hq-skill-pills">
                      {inspectedRole.skills.map((skill) => (
                        <span key={skill} className="hq-skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Highlights & Focus Areas */}
                  <div className="hq-deepdive-box">
                    <h4>
                      <FiTarget /> Key Highlights &amp; Focus Areas
                    </h4>
                    <ul className="hq-highlight-list">
                      {inspectedRole.highlights.map((item) => (
                        <li key={item}>
                          <span className="hq-highlight-dot" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Target Deliverables & Connect CTA */}
                <div className="hq-deepdive-footer">
                  <div className="hq-deliverables">
                    <strong>Target Deliverables:</strong>{" "}
                    {inspectedRole.deliverables}
                  </div>
                  <button
                    type="button"
                    className="hq-connect-role-btn"
                    onClick={() => handleConnectForRole(inspectedRole)}
                    data-cursor="disable"
                  >
                    <span>Connect for {inspectedRole.title}</span>
                    <FiArrowUpRight />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
};

export default HaveQuestion;
