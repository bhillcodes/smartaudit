import { Accordion, AccordionItem, TableOfContents, Figure, DownloadsCard } from '@/components';
import Link from 'next/link';

export function Module1Content() {
  const tocItems = [
    { id: 'overview', title: 'Overview', level: 1 },
    { id: 'what-you-will-complete', title: 'What You Will Complete', level: 1 },
    { id: 'module-sections', title: 'Module Sections', level: 1 },
    { id: 'step-1', title: 'Step 1 — Collect & Organize Past Audit Materials', level: 2 },
    { id: 'step-2', title: 'Step 2 — Run the Retrospective Session', level: 2 },
    { id: 'step-3', title: 'Step 3 — Categorize Findings', level: 2 },
    { id: 'step-4', title: 'Step 4 — Add Issues to the Historical Issue Tracker', level: 2 },
    { id: 'step-5', title: 'Step 5 — Translate Issues Into Action Items', level: 2 },
    { id: 'step-6', title: 'Step 6 — Review Dashboard Insights', level: 2 },
    { id: 'document-summary', title: 'Document Summary', level: 1 },
    { id: 'additional-case-studies', title: 'Additional Case Studies', level: 1 },
  ];

  const downloadLinks = [
    {
      title: 'Audit Historical Insight Matrix (AHIM)',
      url: 'https://docs.google.com/spreadsheets/d/1RHjvuwszbJ2aaFTXS5frblwX0o-sEGqLcziZ0RNGg-k/edit?gid=1975126184#gid=1975126184',
    },
    {
      title: 'Retrospective Meeting Notes Template',
      url: 'https://docs.google.com/document/d/1lCHupdu6LQt4PcTHydtcjwn3pRMHrGvnzCHSyxQzhZY/edit?tab=t.0#heading=h.qtwy5oyoy17n',
    },
    {
      title: 'Action Item Creation Guide',
      url: 'https://docs.google.com/document/d/1NnsgsPKWWUKKPc3mt8eiMLiX8R9JGoGPPY05qU2YRy0/edit?tab=t.0',
    },
    {
      title: 'Audit Action Prioritization Grid (AAPG)',
      url: 'https://docs.google.com/spreadsheets/d/1O8KvIWKq420Tsst93YZAzQg0hIUpgOn2qo3boT6sSXk/edit?gid=0#gid=0',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-8 space-y-8">
        {/* Overview */}
        <section id="overview">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">📌 Overview</h2>
          <div className="prose prose-lg max-w-none text-[#4a5568]">
            <p>
              This module provides a structured approach for documenting lessons from past audits, surfacing recurring patterns, analyzing underlying root causes, and transforming stakeholder insights into actionable improvements.
            </p>
            <p>
              The objective is to establish institutional audit memory — enabling organizations to continuously refine their processes, reduce rework, and achieve smoother, more controlled audit cycles year over year.
            </p>
          </div>
        </section>

        {/* What You Will Complete */}
        <section id="what-you-will-complete">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">📘 What You Will Complete in This Module</h2>
          <div className="prose prose-lg max-w-none text-[#4a5568]">
            <p>By the end of this module, you will have:</p>
            <ul className="space-y-3 my-4">
              <li>
                <strong>A structured Past Audit Storage System</strong>
                <br />
                <span className="text-sm">A reusable folder architecture for storing past evidence, communications, issue packets, and reports in a way that&apos;s searchable and understandable year over year.</span>
              </li>
              <li>
                <strong>A completed Retrospective Meeting Notes document</strong>
                <br />
                <span className="text-sm">Using the Retrospective Meeting Notes Template to capture raw stakeholder feedback across Engineering, Privacy, Legal, and Audit Support.</span>
              </li>
              <li>
                <strong>A populated Retrospective Input tab in the Audit Historical Insight Matrix (AHIM)</strong>
                <br />
                <span className="text-sm">Clean, structured entries summarizing key themes, stakeholder comments, and candidate issues ready for formal tracking.</span>
              </li>
              <li>
                <strong>A validated set of categorized issues</strong>
                <br />
                <span className="text-sm">Each issue tagged by type (Process, People, Tool/Access, Scope, Knowledge Gap, etc.), making patterns and root causes visible.</span>
              </li>
              <li>
                <strong>An updated Historical Issue Tracker (Audit History Intelligence Register – AHIR)</strong>
                <br />
                <span className="text-sm">A central log of issues with Impact, Root Cause, Rework Hours, Recurrence, Stakeholders, Fix Status, and links back to Issue Packets.</span>
              </li>
              <li>
                <strong>A concrete set of audit improvement action items</strong>
                <br />
                <span className="text-sm">Well-formed, owner-assigned, time-bound actions derived from real issues, using the Action Item Creation Guide.</span>
              </li>
              <li>
                <strong>A prioritized action roadmap</strong>
                <br />
                <span className="text-sm">Your action items scored in the Audit Action Prioritization Grid (AAPG) and mapped onto the Impact–Effort Matrix so you know what to do now, what to schedule, and what to defer.</span>
              </li>
              <li>
                <strong>Insight Dashboard views of your audit history</strong>
                <br />
                <span className="text-sm">A visual summary of recurring issues, high-impact patterns, and rework hotspots to guide planning for the next audit cycle.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Module Sections */}
        <section id="module-sections">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">📂 Module Sections</h2>
          <p className="text-[#4a5568] mb-6">Use the toggles below during your workshop or audit prep cycle.</p>

          <Accordion>
            <AccordionItem id="step-1" title="Step 1 — Collect & Organize Past Audit Materials">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Purpose</h4>
                  <p>
                    Before you can understand audit patterns, you need a reliable place to store and review historical evidence, findings, communication logs, and stakeholder notes. This step helps your organization build a structured archive so nothing gets lost from cycle to cycle.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Why This Matters</h4>
                  <p>
                    Raw evidence gets dumped into a folder with no narrative, no structure, and no context — and then everyone expects the next year&apos;s team to magically understand it.
                  </p>
                  <p>
                    The framework noted in this module solves this by teaching a system that makes stored evidence narrative-rich, searchable, and meaningful, not a junk drawer of screenshots.
                  </p>
                  <p>
                    Audit memory is often lost because people store files inconsistently or only on personal drives.
                  </p>
                  <p>
                    A stable, year-over-year storage structure means:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>You don&apos;t reinvent the wheel every audit cycle</li>
                    <li>You reduce confusion and rework</li>
                    <li>New team members immediately understand context</li>
                    <li>Repeat issues become obvious (and preventable)</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">How to Set Up Your Past Audit Storage System</h4>
                  <p>
                    You may use Google Drive, SharePoint, Confluence, or any internal repository your team prefers. The goal is consistency and accessibility — not a specific tool.
                  </p>
                  <p className="mb-2">Create a folder structure like this:</p>
                  <Figure
                    title="Past Audit Storage System — Example Folder Structure"
                    caption="Replace with screenshot (asset not included in repo)"
                    note="Upload your screenshot to /public/images/module-1/ and update src"
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">What to Store in Each Audit Cycle Folder</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Auditor findings &amp; final report</li>
                    <li>Evidence submitted + rework versions</li>
                    <li>SME responses</li>
                    <li>Screenshots</li>
                    <li>Access requests</li>
                    <li>Slack/Email threads relevant to delays or misalignment</li>
                    <li>Notes from live sessions</li>
                    <li>Timeline slips</li>
                    <li>Oversharing incidents</li>
                    <li>Questions auditors repeated or pushed back on</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">How to Store Information so that it is easy to find/understand</h4>
                  <p className="font-semibold text-[#1a1f2e] mb-2">THE SECRET:</p>
                  <p>
                    People should never store raw screenshots or Slack threads by themselves.
                  </p>
                  <p>
                    They should store them with contextual notes and issue summaries in a structured folder pattern.
                  </p>

                  <div className="my-4">
                    <h5 className="font-semibold text-[#1a1f2e] mb-2">Every &quot;Issue&quot; Has a Mini-Packet</h5>
                    <p>Instead of storing random screenshots, teams store Issue Packets.</p>
                    <p className="mb-2">Each Issue Packet contains:</p>

                    <div className="ml-4 space-y-3">
                      <div>
                        <p className="font-semibold">A. Summary Note (the most important piece)</p>
                        <p className="text-sm">A 1–3 sentence summary:</p>
                        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                          <li>What happened</li>
                          <li>Why it mattered</li>
                          <li>Who was involved</li>
                          <li>What the impact was</li>
                        </ul>
                        <p className="text-sm mt-2">Example:</p>
                        <p className="text-sm italic bg-[#f5f7fa] p-3 rounded border-l-4 border-[#2563eb]">
                          &quot;IAM logs for January were rejected by the auditor because they included out-of-scope data from March. Rework required 3 hours from the SRE team. The root cause was unclear guidance on testing period boundaries.&quot;
                        </p>
                        <p className="text-sm mt-2">This note is the key.</p>
                      </div>

                      <div>
                        <p className="font-semibold">B. Evidence Supporting the Issue</p>
                        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                          <li>The Slack screenshot showing the miscommunication</li>
                          <li>The email thread where the auditor requested rework</li>
                          <li>The original evidence file and the corrected version (if relevant)</li>
                        </ul>
                      </div>

                      <div>
                        <p className="font-semibold">C. A filename convention</p>
                        <Figure
                          title="Filename Convention — Recommended Pattern"
                          caption="Replace with screenshot (asset not included in repo)"
                          note="Upload your screenshot to /public/images/module-1/ and update src"
                        />
                        <p className="text-sm mb-2">To avoid chaos - an example:</p>
                        <Figure
                          title="Filename Convention — Example"
                          caption="Replace with screenshot (asset not included in repo)"
                          note="Upload your screenshot to /public/images/module-1/ and update src"
                        />
                        <p className="text-sm mt-2">
                          Now, when someone looks inside:
                        </p>
                        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                          <li>Each issue is a self-contained unit</li>
                          <li>Every file is named logically</li>
                          <li>There is a written summary before any evidence</li>
                          <li>Anyone new to the audit can understand what happened without digging through raw files</li>
                        </ul>
                        <p className="text-sm mt-2">
                          So the drive contains the files, and your Google Sheet contains the index.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#f5f7fa] border-l-4 border-[#2563eb] p-4 rounded my-4">
                    <p className="font-semibold text-[#1a1f2e] mb-2">To consider when storing information in your drive:</p>
                    <p className="text-sm">
                      People don&apos;t need to look at every Slack thread or PDF, or screenshot - they need the summary and the ability to view the supporting evidence only when needed. Try to keep your information short, sweet and to the point.
                    </p>
                  </div>

                  <div className="my-4">
                    <p className="font-semibold text-[#1a1f2e] mb-2">Storage system summary:</p>
                    <ul className="list-none space-y-1">
                      <li className="flex items-start gap-2">
                        <span className="text-[#10b981] mt-1">✓</span>
                        <span>Don&apos;t store raw files alone</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#10b981] mt-1">✓</span>
                        <span>Build Issue Packets with summaries</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#10b981] mt-1">✓</span>
                        <span>Use naming conventions so files are findable</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#10b981] mt-1">✓</span>
                        <span>Store all Issue Packets in structured folders</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#10b981] mt-1">✓</span>
                        <span>Link each Issue Packet back to the tracker</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#10b981] mt-1">✓</span>
                        <span>Use the tracker + dashboard as the overview</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#10b981] mt-1">✓</span>
                        <span>Use the Issue Packets only when details matter</span>
                      </li>
                    </ul>
                    <p className="mt-3">
                      That creates a real audit memory system, not a chaotic dump of screenshots.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1a1f2e] mb-2">How This Module Uses Your Storage System</h4>
                    <p>You will refer to your Past Audit Storage System when:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Filling out the Retrospective Worksheet</li>
                      <li>Logging issues into the Historical Issue Tracker</li>
                      <li>Identifying recurring problems</li>
                      <li>Reviewing evidence inconsistencies across cycles</li>
                    </ul>
                    <p className="mt-2">
                      This step is foundational.
                      <br />
                      Every future insight comes from having clean historical data.
                    </p>
                  </div>

                  <div className="bg-[#f5f7fa] border border-[#e2e8f0] rounded-lg p-4 my-4">
                    <h4 className="font-semibold text-[#1a1f2e] mb-2">Mini Case Study - Step 1</h4>
                    <p className="font-semibold mb-2">Scenario:</p>
                    <p className="text-sm mb-3">
                      A mid-size SaaS company struggled each year during SOC 2 audits because past evidence was scattered across individual employee drives, Slack messages, and outdated Confluence pages. No one knew where previous findings, rejected evidence, or rework threads lived. Each new cycle felt like starting from zero.
                    </p>
                    <p className="font-semibold mb-2">What Happened:</p>
                    <p className="text-sm mb-3">
                      When the audit kicked off, the Audit Support team spent days searching for last year&apos;s artifacts, repeating questions that had already been answered, and re-creating evidence that had been generated in past cycles. SME frustration grew because they had to redo tasks they&apos;d already done the year before.
                    </p>
                    <p className="font-semibold mb-2">How the Framework Helped:</p>
                    <p className="text-sm mb-3">
                      Using the Past Audit Storage System guidance in Step 1, the team built a structured archive with:
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                      <li>Year-by-year folders</li>
                      <li>Dedicated Issue Packet folders</li>
                      <li>Evidence folders organized by domain</li>
                      <li>Communications and rework threads stored in one place</li>
                      <li>A &quot;Findings &amp; Reports&quot; folder for quick access</li>
                    </ul>
                    <p className="text-sm mt-3 mb-2">
                      They also followed naming conventions and included summary notes inside each Issue Packet.
                    </p>
                    <p className="font-semibold mb-2">Result:</p>
                    <p className="text-sm">
                      When the next audit cycle began, the team located all past issues and evidence within minutes. SMEs no longer repeated past mistakes, rework decreased, and the audit kickoff was far more efficient.
                    </p>
                    <p className="text-sm mt-2">
                      The company finally had institutional audit memory instead of relying on tribal knowledge.
                    </p>
                  </div>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-2" title="Step 2 — Run the Retrospective Session">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Purpose</h4>
                  <p className="mb-2">Capture what went well, what didn&apos;t, and why.</p>
                  <p>
                    During the retrospective session, discussions often move quickly and cover multiple perspectives, making it difficult to structure information in real time. To keep the meeting fluid and natural, all initial notes should be captured in a Google Doc Retrospective Notes Template. This document serves as the &quot;raw capture space&quot; for everything said in the session — including loose comments, observations, stakeholder issues, timeline delays, evidence challenges, and cross-functional feedback.
                  </p>
                  <p>
                    The purpose of the raw notes is not organization; it&apos;s speed, clarity, and completeness. Teams can type freely, record bullet points as they arise, and follow the guided prompts in the template to ensure key areas are covered (e.g., engineering challenges, privacy/legal blockers, evidence quality issues, communication gaps, and success highlights).
                  </p>
                  <p>
                    After the meeting ends, the raw notes are reviewed, cleaned, and translated into structured entries inside the Retrospective Input tab of the Audit Historical Insight Matrix. This tab acts as the formal intake layer that prepares issues for the Historical Issue Tracker. Facilitators will break the raw notes into clear fields such as:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Session Date</li>
                    <li>Attendees</li>
                    <li>Topic or Issue Theme</li>
                    <li>Summary of Notes</li>
                    <li>Stakeholder Comments</li>
                    <li>Suggested Issue Name</li>
                    <li>Action Items / Follow-up</li>
                    <li>Whether it should be added to the Historical Issue Tracker</li>
                  </ul>
                  <p>
                    This two-step process ensures teams never lose important context from the meeting while still producing a clean, standardized dataset that can be easily analyzed. The raw doc captures everything; the Retrospective Input Sheet captures what matters — and turns it into insight.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Use This Template during your Retrospective sessions</h4>
                  <p>
                    <Link
                      href="https://docs.google.com/document/d/1lCHupdu6LQt4PcTHydtcjwn3pRMHrGvnzCHSyxQzhZY/edit?tab=t.0#heading=h.xk2rupqh7lph"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#2563eb] hover:text-[#1d4ed8] underline"
                    >
                      Retrospective Template
                    </Link>
                  </p>
                </div>

                <div className="bg-[#f5f7fa] border-l-4 border-[#2563eb] p-4 rounded my-4">
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Why This Template Works</h4>
                  <ul className="list-none space-y-1">
                    <li className="flex items-start gap-2">
                      <span className="text-[#10b981] mt-1">✓</span>
                      <span>It naturally maps to your Retrospective Input Sheet fields</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#10b981] mt-1">✓</span>
                      <span>It gives facilitators a clear script</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#10b981] mt-1">✓</span>
                      <span>It reduces the cognitive load during meetings</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#10b981] mt-1">✓</span>
                      <span>It helps pull out both technical and cross-functional issues</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#10b981] mt-1">✓</span>
                      <span>It elevates your system to a professional-grade audit readiness framework</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#f5f7fa] border border-[#e2e8f0] rounded-lg p-4 my-4">
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Mini Case Study - Step 2</h4>
                  <p className="text-sm text-[#4a5568]">
                    (Content to be added based on your original Module 1 text)
                  </p>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-3" title="Step 3 — Categorize Findings (Turning Raw Notes Into Insight)">
              <div className="space-y-4">
                <div>
                  <p>
                    After collecting past audit materials and completing the retrospective session, the next step is to translate all of that raw information into structured, repeatable categories. This is where patterns become visible and where the organization starts learning from its own history.
                  </p>
                  <p>
                    The goal of Step 3 is to take everything you&apos;ve captured — past issues, SME feedback, delays, rework, evidence problems, communication breakdowns — and categorize each item using a consistent schema. Categorization turns chaos into clarity.
                  </p>
                  <p>
                    Teams should review the raw retrospective notes and the past audit storage folders, then begin grouping observations into categories such as:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Process Issues (workflow gaps, unclear steps, inconsistent execution)</li>
                    <li>People / SME Issues (knowledge gaps, delays, misunderstandings)</li>
                    <li>Tool / Access Issues (system permissions, missing screenshots, unavailable logs)</li>
                    <li>Scope Issues (wrong time period, oversharing, misunderstanding control requirements)</li>
                    <li>Knowledge Gaps (teams not understanding expectations or terminology)</li>
                    <li>Cross-Functional Issues (hand-off delays, unclear ownership)</li>
                  </ul>
                  <p>
                    These categories help your organization move away from &quot;this happened once&quot; thinking and towards, &quot;this is the kind of issue we repeatedly struggle with.&quot; Once grouped, each category becomes a lens for identifying deeper root causes and systemic weaknesses.
                  </p>
                  <p>
                    This step is essential because it transforms qualitative notes into quantifiable patterns. Without categorization, issues remain isolated events instead of data points that reveal trends.
                  </p>
                </div>

                <div className="bg-[#f5f7fa] border border-[#e2e8f0] rounded-lg p-4 my-4">
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Mini Case Study - Step 3</h4>
                  <p className="font-semibold mb-2">Scenario:</p>
                  <p className="text-sm mb-3">
                    A global e-commerce company completed its retrospective session and gathered dozens of notes:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>&quot;IAM logs took too long to export.&quot;</li>
                    <li>&quot;Legal wasn&apos;t looped in early enough.&quot;</li>
                    <li>&quot;Privacy didn&apos;t review evidence until the last week.&quot;</li>
                    <li>&quot;Engineers didn&apos;t know the correct date range.&quot;</li>
                    <li>&quot;Tool access for new SMEs wasn&apos;t set up.&quot;</li>
                    <li>&quot;Architectural diagrams were outdated again.&quot;</li>
                  </ul>
                  <p className="text-sm mb-3">
                    While the team had plenty of information, everything looked like a long, overwhelming list. Nobody could tell which issues mattered most or whether the same problems were happening year after year.
                  </p>
                  <p className="font-semibold mb-2">How the Framework Helped:</p>
                  <p className="text-sm mb-3">
                    Using the categorization guidance in Step 3, the Audit team grouped each observation into consistent issue types:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>Process Issues: late legal involvement, unclear handoffs</li>
                    <li>People / SME Issues: misunderstanding date ranges</li>
                    <li>Tool / Access Issues: delayed IAM access, missing permissions</li>
                    <li>Documentation Issues: outdated architecture diagrams</li>
                    <li>Knowledge Gaps: SMEs unsure which evidence needed privacy review</li>
                  </ul>
                  <p className="text-sm mb-3">
                    Categorizing the notes gave the team clarity they&apos;d never had before.
                  </p>
                  <p className="text-sm mb-3 font-semibold">Patterns immediately emerged:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>Evidence delays were mostly process issues, not individual mistakes.</li>
                    <li>Access problems were happening across multiple domains, not just IAM.</li>
                    <li>Privacy review issues stemmed from knowledge gaps, not privacy team delays.</li>
                    <li>Documentation problems were recurring every cycle.</li>
                  </ul>
                  <p className="font-semibold mb-2">Result:</p>
                  <p className="text-sm">
                    Instead of reacting to isolated comments, the team finally saw the underlying system failures. Categorization transformed loose feedback into actionable intelligence — making it obvious which issues needed escalation and which ones should be added to the Historical Issue Tracker.
                  </p>
                  <p className="text-sm mt-2">
                    For the first time, leadership could see why audits were slowing down, not just where.
                  </p>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-4" title="Step 4 — Add Issues to the Historical Issue Tracker (Building Institutional Memory)">
              <div className="space-y-4">
                <div>
                  <p>
                    After categorizations are established, each validated issue is formally added to the Historical Issue Tracker. This is the system&apos;s &quot;memory bank&quot; — the place where insights become long-term organizational knowledge rather than disappearing into individual inboxes or old Slack threads.
                  </p>
                  <p>
                    Each row in the tracker represents a single issue. Each column has a purpose that strengthens audit readiness:
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">▶ COLUMN-BY-COLUMN EXPLANATION of the Audit History Intelligence Register (AHIR)</h4>
                  <h5 className="font-semibold text-[#1a1f2e] mb-2 mt-4">Why Each Field Matters</h5>
                  
                  <div className="space-y-3 my-4">
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Issue ID</p>
                      <p className="text-sm">
                        A unique reference number so issues can be tracked, searched, and linked to supporting folders.
                        This ensures consistency across years and makes reporting easier.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Audit Cycle</p>
                      <p className="text-sm">
                        Shows when the issue occurred (e.g., SOC 2 2024).
                        Helps teams compare year-over-year patterns and identify recurrences.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Audit Type</p>
                      <p className="text-sm">
                        Identifies whether the issue occurred in SOC 2, ISO 27001, Privacy, etc.
                        Different audit types reveal different operational weaknesses.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Domain / Area</p>
                      <p className="text-sm">
                        Captures which part of the organization was affected (e.g., IAM, SRE, Privacy, Legal).
                        Useful for identifying which teams need training or improved processes.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Issue Name</p>
                      <p className="text-sm">
                        A short, descriptive title that makes it easy to reference later.
                        Clear naming enables filtering and faster communication.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Issue Type (Category)</p>
                      <p className="text-sm">
                        The categorization from Step 3 — Process, People, Tool, Scope, Knowledge Gap.
                        This column is the foundation for pattern analysis.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Description (What Happened)</p>
                      <p className="text-sm">
                        Provides context so anyone reading the tracker understands the issue without digging through raw files.
                        This becomes invaluable for new team members or leadership.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Root Cause</p>
                      <p className="text-sm">
                        Explains the underlying reason the issue occurred — not just the surface symptom.
                        Root cause is critical for creating effective fixes.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Impact Level</p>
                      <p className="text-sm">
                        High, Medium, or Low — representing risk severity, operational cost, or audit friction.
                        Allows leadership to prioritize which issues to resolve first.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Rework Hours</p>
                      <p className="text-sm">
                        Quantifies how much time was lost because of the issue.
                        Helps teams measure inefficiency and justify process improvements.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Times Repeated / Recurring</p>
                      <p className="text-sm">
                        Shows whether the same issue appeared across cycles.
                        Recurring issues are the strongest indicators of systemic weakness.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Affected Stakeholders</p>
                      <p className="text-sm">
                        Which teams or roles were impacted or involved.
                        Helps spot cross-functional breakdowns.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Fix Implemented?</p>
                      <p className="text-sm">
                        Yes / No / In Progress — shows whether the issue has been addressed.
                        This column turns the tracker into an accountability tool.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Fix Description</p>
                      <p className="text-sm">
                        Explains what actions were taken to resolve the issue.
                        Useful for verifying whether the fix was effective during the next cycle.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Owner</p>
                      <p className="text-sm">
                        Assigns responsibility for closing out or monitoring the issue.
                        Ensures follow-through and reduces ambiguity.
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-[#1a1f2e] mb-1">Notes</p>
                      <p className="text-sm">
                        A flexible area for additional context or links to the Issue Packet folder.
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-[#f5f7fa] border-l-4 border-[#2563eb] p-4 rounded my-4">
                    <p className="text-sm">
                      <span className="font-semibold">Tip:</span> Create multi-select tags and color-code them.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">The Purpose of Step 4</h4>
                  <p>
                    Step 4 turns every issue into a structured datapoint that:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Can be filtered</li>
                    <li>Can be summarized</li>
                    <li>Can be reported to leadership</li>
                    <li>Can be linked to root causes</li>
                    <li>Can identify recurring patterns</li>
                    <li>Can inform training and process changes</li>
                    <li>Can reduce rework in future audit cycles</li>
                    <li>Prevents teams from repeating the same mistakes year after year</li>
                  </ul>
                  <p className="mt-2">
                    This is the shift from &quot;what happened?&quot; to &quot;what should we fix next?&quot;
                  </p>
                </div>

                <div className="bg-[#f5f7fa] border border-[#e2e8f0] rounded-lg p-4 my-4">
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Mini Case Study - Step 4</h4>
                  <p className="font-semibold mb-2">Scenario:</p>
                  <p className="text-sm mb-3">
                    A fast-growing healthcare tech company had been running SOC 2 audits for several years, but their retrospective notes and past issues were scattered across Slack, emails, and personal Google Docs. Even when the team identified meaningful problems — like recurring evidence rejections or missing screenshots — nothing was ever captured in a formal system.
                  </p>
                  <p className="text-sm mb-3">
                    As a result, the same issues resurfaced each year, costing hours of rework and frustrating SMEs.
                  </p>
                  <p className="text-sm mb-3">
                    During the most recent retrospective, the team surfaced three significant problems:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>Evidence logs included out-of-scope dates</li>
                    <li>Architectural diagrams were outdated (third year in a row)</li>
                    <li>Engineers lacked consistent instructions for screenshots</li>
                  </ul>
                  <p className="text-sm mb-3">
                    The notes existed, but without a structured system, nothing changed cycle to cycle.
                  </p>
                  <p className="font-semibold mb-2">How the Framework Helped:</p>
                  <p className="text-sm mb-3">
                    With the Historical Issue Tracker, each issue was added as a structured entry instead of remaining a vague memory.
                  </p>
                  <p className="text-sm mb-3">
                    For each issue, the facilitator filled out:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>Issue ID: e.g., AIM-004</li>
                    <li>Audit Cycle: SOC 2 2024</li>
                    <li>Issue Name: Outdated Architecture Diagrams</li>
                    <li>Domain: Engineering / Architecture</li>
                    <li>Issue Type: Documentation Issue</li>
                    <li>Description: Diagrams submitted to auditor did not match current system state</li>
                    <li>Root Cause: No quarterly architecture review process</li>
                    <li>Impact Level: High (caused evidence rejection)</li>
                    <li>Rework Hours: 6</li>
                    <li>Recurring?: Yes (2022, 2023)</li>
                    <li>Fix Implemented?: No</li>
                    <li>Owner: Head of Architecture</li>
                  </ul>
                  <p className="text-sm mb-3">
                    The moment this issue was entered, a clear narrative formed:
                    This wasn&apos;t a one-off mistake — it was a recurring, high-impact problem with a clear root cause and a neglected fix.
                  </p>
                  <p className="text-sm mb-3">
                    The same happened for the other issues: oversharing logs and inconsistent screenshot instructions.
                  </p>
                  <p className="font-semibold mb-2">Result:</p>
                  <p className="text-sm mb-2">
                    The tracker made the patterns undeniable.
                  </p>
                  <p className="text-sm mb-2">
                    Leadership finally saw:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>Which issues were recurring</li>
                    <li>Which ones required immediate investment</li>
                    <li>Which teams needed training</li>
                    <li>How much rework was being caused annually</li>
                    <li>Which fixes still lacked owners</li>
                  </ul>
                  <p className="text-sm">
                    For the first time, past audit problems weren&apos;t lost or forgotten — they were captured in a structured, searchable, year-over-year intelligence system. The audit team could now prevent issues rather than react to them.
                  </p>
                  <p className="text-sm mt-2">
                    Step 4 turned a pile of notes into institutional audit memory.
                  </p>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-5" title="Step 5 — Translate Issues Into Action Items">
              <div className="space-y-4">
                <div>
                  <p>
                    Once issues have been categorized and documented in the Historical Issue Tracker, the next step is to convert insights into actionable improvements.
                  </p>
                  <p>
                    The purpose of this step is to ensure that each issue leads to a concrete change in process, documentation, tooling, or communication — rather than becoming a passive record of what went wrong.
                  </p>
                  <p>
                    Translating issues into action items turns the audit retrospective into a continuous improvement engine. For every issue, teams should identify what specific steps are required to prevent similar problems in future audit cycles. These actions may involve updating templates, improving workflows, clarifying responsibilities, or strengthening stakeholder communication.
                  </p>
                  <p>
                    Action items should be specific, measurable, assigned to an owner, and tied to a clear timeline. They can be tracked in a Notion task database, Google Sheet, JIRA, Asana, or any workflow tool your organization already uses.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Action Item Examples (use these to show what &quot;translation&quot; looks like)</h4>
                  
                  <div className="space-y-4 my-4">
                    <div className="bg-[#f5f7fa] border-l-4 border-[#2563eb] p-4 rounded">
                      <p className="font-semibold text-[#1a1f2e] mb-2">Example Issue: Oversharing logs outside the audit testing period</p>
                      <p className="font-semibold mb-1">Action Items:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>Create a standardized IAM evidence template that includes required date-range parameters</li>
                        <li>Add training for SMEs on how to verify testing periods before exporting logs</li>
                        <li>Add a pre-submission review step in the audit workflow</li>
                      </ul>
                    </div>

                    <div className="bg-[#f5f7fa] border-l-4 border-[#2563eb] p-4 rounded">
                      <p className="font-semibold text-[#1a1f2e] mb-2">Example Issue: Legal responses delayed due to unclear routing</p>
                      <p className="font-semibold mb-1">Action Items:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>Document a Legal Request Routing SOP for audit-related queries</li>
                        <li>Set SLO expectations for legal review timelines</li>
                        <li>Map out escalation paths for time-sensitive requests</li>
                      </ul>
                    </div>

                    <div className="bg-[#f5f7fa] border-l-4 border-[#2563eb] p-4 rounded">
                      <p className="font-semibold text-[#1a1f2e] mb-2">Example Issue: Privacy reviews slowed down engineering responses</p>
                      <p className="font-semibold mb-1">Action Items:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>Create a privacy pre-check checklist for engineering teams</li>
                        <li>Hold a training session on when evidence needs privacy review</li>
                        <li>Define a shared turnaround timeline for privacy reviews</li>
                      </ul>
                    </div>

                    <div className="bg-[#f5f7fa] border-l-4 border-[#2563eb] p-4 rounded">
                      <p className="font-semibold text-[#1a1f2e] mb-2">Example Issue: SME lacked access to tools needed for evidence</p>
                      <p className="font-semibold mb-1">Action Items:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                        <li>Automate access provisioning for audit role accounts</li>
                        <li>Add an &quot;Access Check&quot; step to pre-audit planning</li>
                        <li>Document required permissions by evidence type</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-[#f5f7fa] border border-[#e2e8f0] rounded-lg p-4 my-4">
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Mini Case Study - Step 5</h4>
                  <p className="font-semibold mb-2">Scenario:</p>
                  <p className="text-sm mb-3">
                    A cybersecurity startup identified several meaningful issues during their retrospective and added them into the Historical Issue Tracker. Among them were:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>Inconsistent screenshot formatting among engineering teams</li>
                    <li>IAM logs repeatedly exported with incorrect date ranges</li>
                    <li>Privacy reviews slowing down evidence submission</li>
                    <li>A recurring delay in legal&apos;s response time</li>
                  </ul>
                  <p className="text-sm mb-3">
                    However, even with all this information clearly documented, nothing changed throughout the year because the issues weren&apos;t turned into actionable work. Everyone agreed the problems mattered, but no one owned solving them.
                  </p>
                  <p className="font-semibold mb-2">How the Framework Helped:</p>
                  <p className="text-sm mb-3">
                    In Step 5, each issue from the tracker was translated into clear, structured action items.
                  </p>
                  <p className="text-sm mb-3">
                    For example:
                  </p>
                  <div className="bg-white border border-[#e2e8f0] rounded p-3 mb-3">
                    <p className="font-semibold text-sm mb-1">Issue: Incorrect IAM log date ranges</p>
                    <p className="font-semibold text-sm mb-1">Action Items:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                      <li>Create a standardized IAM evidence export template</li>
                      <li>Add a mandatory &quot;Testing Period Check&quot; step before evidence submission</li>
                      <li>Conduct a 20-minute SME refresher training before audit kickoff</li>
                    </ul>
                  </div>
                  <div className="bg-white border border-[#e2e8f0] rounded p-3 mb-3">
                    <p className="font-semibold text-sm mb-1">Issue: Late legal responses</p>
                    <p className="font-semibold text-sm mb-1">Action Items:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                      <li>Build a Legal Request Routing SOP (with intake form &amp; escalation path)</li>
                      <li>Define a 48-hour turnaround SLO for contract-related audit questions</li>
                      <li>Add a legal liaison to the audit kickoff meeting</li>
                    </ul>
                  </div>
                  <div className="bg-white border border-[#e2e8f0] rounded p-3 mb-3">
                    <p className="font-semibold text-sm mb-1">Issue: Privacy review bottlenecks</p>
                    <p className="font-semibold text-sm mb-1">Action Items:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                      <li>Create a Privacy Pre-Check Checklist for engineers</li>
                      <li>Add privacy review requirements to evidence submission instructions</li>
                      <li>Set predictable weekly windows for privacy triage</li>
                    </ul>
                  </div>
                  <p className="text-sm mb-3">
                    Each action was assigned an owner, due date, and priority level inside the team&apos;s internal task management system (Notion Tasks, Jira, or Asana).
                  </p>
                  <p className="font-semibold mb-2">Result:</p>
                  <p className="text-sm mb-2">
                    For the first time, the team had concrete fixes tied to specific issues — not vague ideas or wishful thinking.
                  </p>
                  <p className="text-sm mb-2">
                    By the next audit cycle:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>IAM evidence was correct the first time</li>
                    <li>Legal responses came back on time</li>
                    <li>Privacy wasn&apos;t scrambling at the last minute</li>
                    <li>Stakeholders felt more confident because expectations were clear</li>
                  </ul>
                  <p className="text-sm">
                    Translating issues into action items moved the organization from awareness to execution. Instead of repeating mistakes, they built a continuous improvement loop directly into their audit process.
                  </p>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-6" title="Step 6 — Review Dashboard Insights">
              <div className="space-y-4">
                <div>
                  <p>
                    The final step in Module 1 is to review the Insight Dashboard, which consolidates everything captured in the Historical Issue Tracker into a visual summary of audit patterns. The dashboard highlights recurring issues, high-impact risks, domain-specific weaknesses, and average rework hours — giving teams a data-driven understanding of where to focus their improvement efforts.
                  </p>
                  <p>
                    Reviewing dashboard insights helps stakeholders answer key questions:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>What types of issues recur most frequently?</li>
                    <li>Which domains or teams face the most friction?</li>
                    <li>Which issues cause the highest operational cost?</li>
                    <li>Are improvements from previous years working?</li>
                    <li>Where should we prioritize process changes for the next audit cycle?</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">How to Use the AAPG + Impact-Effort Matrix to Prioritize Audit Action Items</h4>
                  <p>
                    Once issues from the Historical Issue Tracker have been translated into action items, the Audit Action Prioritization Grid (AAPG) and the Impact-Effort Matrix (below) work together to help teams decide what to tackle first. Instead of choosing improvements based on intuition or stakeholder pressure, these tools introduce a structured, data-driven way to determine which actions will have the greatest impact on future audit cycles.
                  </p>
                  <p>
                    With the AAPG, each potential action item is assigned an Impact Score (how much it reduces audit friction) and an Effort Score (how difficult or time-consuming it is to implement). The table automatically calculates a Priority Score, which highlights high-leverage fixes — the ones that provide maximum benefit with minimal effort.
                  </p>
                  <p>
                    The Impact-Effort Matrix then visualizes these priorities. Items that fall into the High-Impact / Low-Effort quadrant become immediate &quot;Do Now&quot; tasks, while high-effort, low-impact items can be safely deferred. This combination of quantitative scoring and visual interpretation gives teams clarity, alignment, and confidence when planning audit improvements.
                  </p>
                  <p>
                    By using both tools together, organizations create a clear improvement roadmap:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>What to fix first</li>
                    <li>What to schedule next</li>
                    <li>What to monitor</li>
                    <li>What to deprioritize</li>
                  </ul>
                  <p className="mt-2">
                    This ensures that the audit program evolves strategically rather than reactively — and that time and resources are invested where they matter most.
                  </p>
                </div>

                <div className="my-6">
                  <Figure
                    title="Impact–Effort Matrix"
                    caption="Replace with image asset (not included in repo)"
                    note="Upload to /public/images/module-1/impact-effort-matrix.png and update src"
                  />
                </div>

                <div className="bg-[#f5f7fa] border-l-4 border-[#2563eb] p-4 rounded my-4">
                  <p>
                    For more information on how to identify the best action items for your issues, please read the{' '}
                    <Link
                      href="https://docs.google.com/document/d/1NnsgsPKWWUKKPc3mt8eiMLiX8R9JGoGPPY05qU2YRy0/edit?tab=t.0"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#2563eb] hover:text-[#1d4ed8] underline"
                    >
                      Action Item Creation Guide
                    </Link>
                    {' '}for more information.
                  </p>
                </div>

                <div>
                  <p>
                    This step transforms a list of issues into actionable intelligence and sets the stage for planning the upcoming audit with clarity and confidence.
                  </p>
                </div>

                <div className="bg-[#f5f7fa] border border-[#e2e8f0] rounded-lg p-4 my-4">
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Mini Case Study - Step 6</h4>
                  <p className="font-semibold mb-2">Scenario:</p>
                  <p className="text-sm mb-3">
                    A mid-market tech company had completed their retrospective, categorized issues, and populated the Historical Issue Tracker for the first time. While the tracker contained valuable details, leadership struggled to understand the bigger picture:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>Which problems mattered most?</li>
                    <li>Where were the recurring breakdowns?</li>
                    <li>Were the issues isolated or systemic?</li>
                    <li>What should they fix first for the next audit cycle?</li>
                  </ul>
                  <p className="text-sm mb-3">
                    Even though all the data was there, the team couldn&apos;t see the patterns clearly.
                  </p>
                  <p className="font-semibold mb-2">How the Framework Helped:</p>
                  <p className="text-sm mb-3">
                    The Insight Dashboard automatically surfaced the most important trends:
                  </p>
                  <p className="text-sm mb-2 font-semibold">Dashboard Highlights:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>41% of issues were Process Issues</li>
                    <li>3 recurring issues appeared across the last two audit cycles</li>
                    <li>The highest rework hours came from evidence formatting problems</li>
                    <li>Engineering + Privacy accounted for most cross-functional delays</li>
                    <li>IAM Evidence Issues had the highest impact score overall</li>
                  </ul>
                  <p className="text-sm mb-3">
                    With this visual summary, the team finally understood where audit friction was coming from.
                  </p>
                  <p className="text-sm mb-2 font-semibold">What They Learned:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>Evidence formatting training should be prioritized in next year&apos;s kickoff</li>
                    <li>Privacy review delays stemmed from unclear workflows, not team capacity</li>
                    <li>IAM access and date-range confusion were recurring issues requiring systemic fixes</li>
                    <li>Legal routing was improving but still needed clearer documentation</li>
                  </ul>
                  <p className="text-sm mb-3">
                    The dashboard made the audit program&apos;s weaknesses unmistakable.
                  </p>
                  <p className="font-semibold mb-2">Result:</p>
                  <p className="text-sm mb-2">
                    Leadership used the dashboard to create a focused improvement roadmap for the next audit cycle.
                  </p>
                  <p className="text-sm mb-2">
                    Instead of trying to fix everything — or guessing which issues mattered — they targeted the highest-impact patterns:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-3">
                    <li>Updated evidence templates</li>
                    <li>Standardized IAM export instructions</li>
                    <li>Created an audit workflow playbook</li>
                    <li>Streamlined privacy + engineering handoffs</li>
                  </ul>
                  <p className="text-sm mb-2">
                    During the next audit, evidence rework dropped by nearly 50%, and turnaround times improved across multiple domains.
                  </p>
                  <p className="text-sm">
                    The dashboard turned reflection into strategy, giving the team a data-driven foundation for smarter audit planning.
                  </p>
                </div>
              </div>
            </AccordionItem>
          </Accordion>
        </section>

        {/* Document Summary */}
        <section id="document-summary">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">Document Summary</h2>
          <ul className="space-y-3">
            <li>
              <Link
                href="https://docs.google.com/spreadsheets/d/1RHjvuwszbJ2aaFTXS5frblwX0o-sEGqLcziZ0RNGg-k/edit?gid=1975126184#gid=1975126184"
                target="_blank"
                rel="noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline"
              >
                Audit Historical Insight Matrix (AHIM)
              </Link>
            </li>
            <li>
              <Link
                href="https://docs.google.com/document/d/1lCHupdu6LQt4PcTHydtcjwn3pRMHrGvnzCHSyxQzhZY/edit?tab=t.0#heading=h.qtwy5oyoy17n"
                target="_blank"
                rel="noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline"
              >
                Retrospective Meeting Notes Template
              </Link>
            </li>
            <li>
              <Link
                href="https://docs.google.com/document/d/1NnsgsPKWWUKKPc3mt8eiMLiX8R9JGoGPPY05qU2YRy0/edit?tab=t.0"
                target="_blank"
                rel="noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline"
              >
                Action Item Creation Guide
              </Link>
            </li>
            <li>
              <Link
                href="https://docs.google.com/spreadsheets/d/1O8KvIWKq420Tsst93YZAzQg0hIUpgOn2qo3boT6sSXk/edit?gid=0#gid=0"
                target="_blank"
                rel="noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline"
              >
                Audit Action Prioritization Grid (AAPG)
              </Link>
            </li>
            <li>
              <span className="text-[#4a5568]">Impact_Effort_Matrix.pdf</span>
              <span className="text-sm text-[#718096] ml-2">(Link TBD)</span>
            </li>
          </ul>
        </section>

        {/* Additional Case Studies */}
        <section id="additional-case-studies">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">Additional Case Studies</h2>
          
          <div className="space-y-8">
            {/* Case Study 1 */}
            <div className="bg-[#f5f7fa] border border-[#e2e8f0] rounded-lg p-6">
              <h3 className="text-xl font-semibold text-[#1a1f2e] mb-4">Case Study 1 — Resolving Evidence Oversharing</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Background:</p>
                  <p className="text-sm">
                    A cloud infrastructure team repeatedly overshared log data beyond the audit testing window. This resulted in rework and privacy concerns for two consecutive years.
                  </p>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 2 (Retrospective Notes):</p>
                  <p className="text-sm mb-2">Raw notes captured:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>&quot;Logs include March data instead of Feb only&quot;</li>
                    <li>&quot;SME unclear on testing period dates&quot;</li>
                    <li>&quot;We need a template for this&quot;</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 3 (Categorization):</p>
                  <p className="text-sm">The issue was tagged as:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Scope Issue</li>
                    <li>Knowledge Gap</li>
                    <li>People Issue</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 4 (Historical Issue Tracker):</p>
                  <p className="text-sm mb-2">Entered as:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Issue Name: Oversharing Logs Outside Testing Window</li>
                    <li>Impact: Medium</li>
                    <li>Rework Hours: 12</li>
                    <li>Recurring?: Yes</li>
                    <li>Root Cause: SME unclear on date boundaries</li>
                    <li>Stakeholders: SRE, Privacy</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 5 (Action Items):</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Create IAM log export template</li>
                    <li>Add testing window guidance to audit kickoff</li>
                    <li>Add pre-submission review by Audit Support</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Outcome:</p>
                  <p className="text-sm">
                    In the next audit cycle, the issue did not recur for the first time in three years.
                  </p>
                </div>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="bg-[#f5f7fa] border border-[#e2e8f0] rounded-lg p-6">
              <h3 className="text-xl font-semibold text-[#1a1f2e] mb-4">Case Study 2 — Legal Review Bottlenecks</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Background:</p>
                  <p className="text-sm">
                    Legal responses to auditor questions consistently delayed evidence submission and pushed audits behind schedule.
                  </p>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 2 (Retrospective Notes):</p>
                  <p className="text-sm mb-2">Stakeholders noted:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>&quot;Legal didn&apos;t know an audit was happening&quot;</li>
                    <li>&quot;No routing process for audit questions&quot;</li>
                    <li>&quot;We had to wait days for contract clarifications&quot;</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 3 (Categorization):</p>
                  <p className="text-sm">Tagged as:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Process Issue</li>
                    <li>Cross-Functional Issue</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 4 (Historical Issue Tracker):</p>
                  <p className="text-sm mb-2">Key fields:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Issue Name: Legal Routing Delay</li>
                    <li>Impact: High</li>
                    <li>Rework Hours: 8</li>
                    <li>Recurring?: Yes (2022, 2023)</li>
                    <li>Root Cause: No clear owner for legal intake</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 5 (Action Items):</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Create Legal Routing SOP</li>
                    <li>Establish 48-hour turnaround SLO</li>
                    <li>Assign legal liaison for all audits</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Outcome:</p>
                  <p className="text-sm">
                    Legal turnaround improved by 70% in the next audit cycle.
                  </p>
                </div>
              </div>
            </div>

            {/* Case Study 3 */}
            <div className="bg-[#f5f7fa] border border-[#e2e8f0] rounded-lg p-6">
              <h3 className="text-xl font-semibold text-[#1a1f2e] mb-4">Case Study 3 — Privacy Review Gaps</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Background:</p>
                  <p className="text-sm">
                    Engineers delivered evidence that required privacy approval but did not route it correctly, leading to late-cycle rework.
                  </p>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 3 (Categorization):</p>
                  <p className="text-sm">Tagged as:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Process Issue</li>
                    <li>Knowledge Gap</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 4 (Historical Issue Tracker):</p>
                  <p className="text-sm">
                    High Impact due to repeated delays and unclear responsibilities.
                  </p>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Step 5 (Action Items):</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                    <li>Introduce privacy pre-check checklist</li>
                    <li>Train engineering on when privacy review is required</li>
                    <li>Add a privacy sign-off step in audit workflow</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-[#1a1f2e] mb-2">Outcome:</p>
                  <p className="text-sm">
                    Rework reduced by 40% and privacy escalations dropped to zero.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Right Sidebar */}
      <div className="lg:col-span-4 space-y-6">
        <TableOfContents items={tocItems} />
        <DownloadsCard links={downloadLinks} />
      </div>
    </div>
  );
}

