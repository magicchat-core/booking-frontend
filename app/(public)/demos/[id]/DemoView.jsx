// app/(public)/demos/[id]/DemoView.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import VideoPlayer from "@/components/VideoPlayer";
import WorkflowVisualizer from "@/components/WorkflowVisualizer";
import styles from "./DemoView.module.css";

export default function DemoView({ demo }) {
  const [openAccordion, setOpenAccordion] = useState(0);

  const methodBg = (m) =>
    m === "GET" ? "#dcfce7" : m === "POST" ? "#dbeafe" : "#fef3c7";

  return (
    <div className={styles.wrapper}>
      {/* Top Navigation */}
      <div className={styles.topNav}>
        <Link href="/demos" style={{ textDecoration: "none" }}>
          <button
            style={{
              background: "transparent",
              border: "1px solid #333",
              color: "#e5e5e5",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ← All demos
          </button>
        </Link>
        <Link href="/owner/inventory" style={{ textDecoration: "none" }}>
          <button
            style={{
              background: "#f59e0b",
              border: "none",
              color: "#000",
              padding: "0.75rem 1.5rem",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Launch Interactive Demo →
          </button>
        </Link>
      </div>

      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>{demo.name}</h1>
        <p className={styles.description}>{demo.description}</p>
      </div>

      {/* Hero: Video + Workflow */}
      <div className={styles.hero}>
        {demo.buildWalkthrough?.videoUrl && (
          <div className={styles.heroVideo}>
            <VideoPlayer url={demo.buildWalkthrough.videoUrl} />
          </div>
        )}
        {demo.workflowGraph && (
          <div style={{ width: "100%" }}>
            <WorkflowVisualizer data={demo.workflowGraph} />
          </div>
        )}
      </div>

      {/* Main Grid */}
      <div className={styles.mainGrid}>
        {/* Build Walkthrough */}
        <div className={styles.card}>
          <p className={styles.eyebrow}>Build Walkthrough</p>
          <h2 className={styles.cardHeading}>{demo.buildWalkthrough.title}</h2>
          <p className={styles.cardSub}>{demo.buildWalkthrough.subtitle}</p>

          <div className={styles.factsGrid}>
            {demo.buildWalkthrough.facts.map((fact, idx) => (
              <div key={idx} className={styles.factCell}>
                <div className={styles.factValue}>{fact.value}</div>
                <div className={styles.factLabel}>{fact.label}</div>
              </div>
            ))}
          </div>

          <div>
            <p className={styles.eyebrow}>APIs Wired in the Agent</p>
            <div className={styles.apiList}>
              {demo.buildWalkthrough.apis.map((api, idx) => (
                <div key={idx} className={styles.apiRow}>
                  <div className={styles.apiLeft}>
                    <span
                      className={styles.apiMethod}
                      style={{ backgroundColor: methodBg(api.method) }}
                    >
                      {api.method}
                    </span>
                    <span className={styles.apiPath}>{api.path}</span>
                  </div>
                  <span className={styles.apiPurpose}>{api.purpose}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What the Agent Does */}
        <div className={styles.card}>
          <p className={styles.eyebrow}>What the Agent Does</p>
          <h2 className={styles.cardHeading}>Inventory workflows covered</h2>
          <p className={styles.cardSub}>
            Three REST calls, one conversation. Click any step.
          </p>

          <div className={styles.accordionList}>
            {demo.workflows.map((wf, idx) => (
              <div key={idx} className={styles.accordionItem}>
                <button
                  className={styles.accordionButton}
                  onClick={() =>
                    setOpenAccordion(openAccordion === idx ? -1 : idx)
                  }
                >
                  <div
                    className={styles.accordionDot}
                    style={{
                      backgroundColor:
                        openAccordion === idx ? "#ffffff" : "#525252",
                    }}
                  />
                  <span className={styles.accordionTitle}>{wf.title}</span>
                  <span className={styles.accordionChevron}>
                    {openAccordion === idx ? "▲" : "▼"}
                  </span>
                </button>
                {openAccordion === idx && (
                  <div className={styles.accordionBody}>{wf.content}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom comparison */}
      <div className={styles.bottomIntro}>
        <h2 className={styles.bottomTitle}>
          What used to take months can now be done in days.
        </h2>
        <p className={styles.bottomSub}>
          You already built the engine (your mature backend). We provide the
          rocket fuel (the AI agent runtime). Stop rebuilding the infrastructure
          to fly.
        </p>
      </div>

      <div className={styles.compareGrid}>
        {/* Old Way */}
        <div className={styles.compareCard}>
          <div className={styles.compareHeader}>
            <div className={`${styles.compareIcon} ${styles.compareIconBad}`}>
              ✕
            </div>
            <h3 className={styles.compareHeading}>
              The Old Way (Framework Trap)
            </h3>
          </div>

          <div className={styles.compareList}>
            <div>
              <div className={styles.compareItemTitle}>
                Data migration required
              </div>
              <div className={styles.compareItemBody}>
                You have to sync your CRM's database to an external vector store
                just to make the AI work.
              </div>
            </div>
            <div>
              <div className={styles.compareItemTitle}>
                Silent failures pile up
              </div>
              <div className={styles.compareItemBody}>
                LLMs guess based on probability. When they get a price or stock
                count wrong, they fail silently and slowly pile up as tickets
                you never expected.
              </div>
            </div>
            <div>
              <div className={styles.compareItemTitle}>
                Wrapper code maintenance
              </div>
              <div className={styles.compareItemBody}>
                When your schema changes, you have to rewrite your integration
                code, redeploy your backend, and hope nothing breaks.
              </div>
            </div>
          </div>
        </div>

        {/* Sageion Way */}
        <div className={`${styles.compareCard} ${styles.compareCardGood}`}>
          <div className={styles.compareHeader}>
            <div className={`${styles.compareIcon} ${styles.compareIconGood}`}>
              ✓
            </div>
            <h3 className={styles.compareHeading}>
              The Sageion Way (The Runtime)
            </h3>
          </div>

          <div className={styles.compareList}>
            <div>
              <div className={styles.compareItemTitle}>
                Your data stays yours
              </div>
              <div className={styles.compareItemBody}>
                We don't store personal data. We only map a{" "}
                <code className={styles.inlineCode}>uid</code>. You can debug
                explicit request/response logs via the Admin UI, but everything
                else remains at your API boundary.
              </div>
            </div>
            <div>
              <div className={styles.compareItemTitle}>Zero hallucinations</div>
              <div className={styles.compareItemBody}>
                We don't guess. The AI queries your existing REST APIs directly,
                guaranteeing that the user sees the exact live data from your
                database.
              </div>
            </div>
            <div>
              <div className={styles.compareItemTitle}>Click, don't code</div>
              <div className={styles.compareItemBody}>
                When your schema changes, just update the mapping in the Sageion
                Admin UI. No code deployments, no wrapper rewrites.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}