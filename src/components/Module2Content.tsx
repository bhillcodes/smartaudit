import { Accordion, AccordionItem, TableOfContents, Figure, TemplatesCard } from '@/components';

export function Module2Content() {
  const tocItems = [
    { id: 'overview', title: 'Overview', level: 1 },
    { id: 'engagement-scope', title: '1. Engagement Scope', level: 1 },
    { id: 'technical-scope', title: '2. Technical Scope', level: 1 },
    { id: 'operational-scope', title: '3. Operational Scope', level: 1 },
    { id: 'capacity-scope', title: '4. Capacity Scope', level: 1 },
    { id: 'why-this-matters', title: 'Why This Matters', level: 1 },
    { id: 'what-you-will-complete', title: 'What You Will Complete', level: 1 },
    { id: 'step-1', title: 'Step 1 — Engagement Scope: Intake & SOW Review', level: 2 },
    { id: 'step-2', title: 'Step 2 — Technical Scope: Testing Period & In-Scope Systems', level: 2 },
    { id: 'step-3', title: 'Step 3 — Operational Scope: Control Mapping & Domain Identification', level: 2 },
    { id: 'step-4', title: 'Step 4 — Assign Responsibilities & Build the Domain Responsibility Matrix', level: 2 },
    { id: 'step-5', title: 'Step 5 — Capacity Scope: Assess Organizational Bandwidth', level: 2 },
    { id: 'step-6', title: 'Step 6 — Build the Audit Cycle Timeline Map', level: 2 },
    { id: 'step-7', title: 'Step 7 — Final Scope Validation with Stakeholders', level: 2 },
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
              Module 2 teaches your team how to design an audit scope that is accurate, manageable, and aligned across stakeholders. Audit challenges often begin long before evidence collection — they start when contracts are signed, timelines are set, and expectations are established without fully understanding the operational impact.
            </p>
            <p>
              This module breaks scope-setting into four layers:
            </p>
            <p className="font-semibold">
              engagement scope, technical scope, operational scope, and capacity scope.
            </p>
            <p>
              Together, these ensure your organization commits to an audit that is realistic, well-defined, and supported by the right people and processes.
            </p>
            <p>
              You will learn how to review SOWs to avoid over-promising, choose valid testing periods, map controls to real organizational functions, define audit domains, assign clear responsibilities, and confirm that teams have the bandwidth to support the upcoming audit cycle.
            </p>
            <p>
              By the end of this module, your audit will have a scope that is not just documented — but truly executable.
            </p>
            <p>
              Below are the four categories of scope addressed in Module 2:
            </p>
          </div>
        </section>

        {/* The Four Layers of Scope */}
        <section id="engagement-scope">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">⭐ 1. Engagement Scope</h2>
          <div className="prose prose-lg max-w-none text-[#4a5568]">
            <p className="font-semibold text-[#1a1f2e] mb-2">What the organization is committing to at the contract/SOW level.</p>
            <p>
              Engagement scope defines:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>What type of audit is being performed</li>
              <li>What requirements the auditor will evaluate</li>
              <li>The expected timeline and fieldwork period</li>
              <li>Whether audits overlap with other engagements</li>
              <li>Whether the audit schedule is feasible</li>
            </ul>
            <p>
              Teams will learn how to review SOWs, identify hidden workload risks, prevent overlapping audits, and negotiate timelines before they become operational problems. This is where many audit failures originate, and fixing it is foundational to smooth execution.
            </p>
          </div>
        </section>

        <section id="technical-scope">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">⭐ 2. Technical Scope</h2>
          <div className="prose prose-lg max-w-none text-[#4a5568]">
            <p className="font-semibold text-[#1a1f2e] mb-2">The systems, controls, testing period, and evidence boundaries.</p>
            <p>
              Technical scope defines:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>The audit testing period (start and end dates)</li>
              <li>Which systems, services, and processes are in scope</li>
              <li>Which controls apply</li>
              <li>What evidence must be gathered</li>
              <li>What is explicitly out of scope</li>
            </ul>
            <p>
              This module teaches how to select the correct testing period and communicate it to SMEs so evidence stays within audit boundaries. Clarity here prevents oversharing, rejected evidence, and findings triggered by out-of-scope material.
            </p>
          </div>
        </section>

        <section id="operational-scope">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">⭐ 3. Operational Scope</h2>
          <div className="prose prose-lg max-w-none text-[#4a5568]">
            <p className="font-semibold text-[#1a1f2e] mb-2">Translating high-level audit requirements into real-world responsibilities.</p>
            <p>
              Operational scope defines how the audit applies to the organization at a practical level by mapping:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Controls → systems</li>
              <li>Controls → teams</li>
              <li>Controls → workflows</li>
              <li>Controls → real evidence owners</li>
            </ul>
            <p>
              You&apos;ll also learn how to identify audit domains (IAM, SRE, Privacy, Legal, Logging, etc.) to group responsibilities logically and streamline routing during fieldwork. This makes the audit manageable instead of chaotic.
            </p>
          </div>
        </section>

        <section id="capacity-scope">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">⭐ 4. Capacity Scope</h2>
          <div className="prose prose-lg max-w-none text-[#4a5568]">
            <p className="font-semibold text-[#1a1f2e] mb-2">Assessing whether the organization has the bandwidth to support the audit.</p>
            <p>
              Even a well-defined scope fails if the timing is unrealistic.
            </p>
            <p>
              Capacity scope evaluates:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>SME availability</li>
              <li>Internal audit overlap</li>
              <li>Product launches or peak operational seasons</li>
              <li>Team bandwidth for rework</li>
              <li>Whether additional support or resourcing is needed</li>
            </ul>
            <p>
              This step ensures the audit is scoped not just correctly — but sustainably.
            </p>
          </div>
        </section>

        {/* Why This Matters */}
        <section id="why-this-matters">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">⭐ Why This Matters</h2>
          <div className="prose prose-lg max-w-none text-[#4a5568]">
            <p>
              A well-defined scope prevents confusion, reduces rework, and creates shared expectations across Engineering, Privacy, Legal, and Audit Support. Instead of reacting to surprises, your organization can walk into the audit prepared, aligned, and confident.
            </p>
            <p>
              Module 2 gives you the tools to design your audit cycle on purpose — not by accident.
            </p>
          </div>
        </section>

        {/* What You Will Complete */}
        <section id="what-you-will-complete">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">📘 What You Will Complete in This Module</h2>
          <div className="prose prose-lg max-w-none text-[#4a5568]">
            <ul className="space-y-3 my-4">
              <li>
                <strong>A complete Scope Definition Canvas</strong> — a one-page blueprint outlining what is in scope, what is out of scope, the testing period, and the systems and processes the audit will cover.
              </li>
              <li>
                <strong>A validated and realistic audit testing period</strong> — a clear date range SMEs can use to ensure all evidence falls within the proper window.
              </li>
              <li>
                <strong>A review of your SOW or audit contract for scope accuracy</strong> — ensuring the organization does not over-commit to unrealistic timelines, workloads, or overlapping audits.
              </li>
              <li>
                <strong>A Control-to-Organizational-Function Map</strong> — a structured mapping of each audit control to the teams, systems, workflows, and evidence it relies on.
              </li>
              <li>
                <strong>A defined set of Audit Domains</strong> — grouped areas of responsibility (IAM, SRE, Privacy, Legal, etc.) that make evidence routing and ownership clear.
              </li>
              <li>
                <strong>An assessment of organizational capacity</strong> — a check to confirm that SMEs, teams, and timelines can realistically support the scope and audit workload.
              </li>
              <li>
                <strong>A transparent Audit Cycle Timeline Map</strong> — a visual timeline showing key audit phases, deadlines, review periods, and expected SME touchpoints.
              </li>
            </ul>
          </div>
        </section>

        {/* Module Sections */}
        <section id="module-sections">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-4">📂 Module Sections</h2>
          <p className="text-[#4a5568] mb-6">Use the toggles below during your workshop or audit prep cycle.</p>

          <Accordion>
            <AccordionItem id="step-1" title="Step 1 — Engagement Scope: Intake & SOW Review">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Purpose</h4>
                  <p>
                    Understand what the organization is committing to before the audit starts.
                  </p>
                  <p>
                    Engagement scope covers the contractual and logistical side of scoping — reviewing SOWs, understanding audit expectations, identifying potential audit overlap, and ensuring timelines are realistic.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Why This Matters</h4>
                  <p>
                    Audit stress often stems from over-committing in contracts, accepting overlapping fieldwork, or misunderstanding engagement terms.
                  </p>
                  <p>
                    Clarifying scope at this stage prevents downstream overload.
                  </p>
                </div>

                {/* Sub-sections within Step 1 */}
                <div className="space-y-6 border-t border-[#e2e8f0] pt-6">
                  <div>
                    <h5 className="font-semibold text-[#1a1f2e] mb-3 text-lg">Fieldwork Timing & Audit Overlap</h5>
                    <Figure
                      title="Fieldwork Timing & Audit Overlap — Example"
                      caption="Replace with screenshot (asset not included in repo)"
                      note="Upload to /public/images/module-2/ and update src"
                    />
                    <div className="space-y-2">
                      <p className="font-semibold">What this is:</p>
                      <p>The period when auditors will send evidence requests, perform walkthroughs, and conduct testing.</p>
                      <p className="font-semibold">Why it matters:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>If fieldwork overlaps with other external audits, you could receive double or triple the evidence requests at once.</li>
                        <li>If it overlaps with internal audits, SMEs may become unavailable or overloaded.</li>
                        <li>If it overlaps with operational peak seasons, evidence quality drops and delays increase.</li>
                      </ul>
                      <p className="font-semibold">What to confirm in the SOW:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Exact dates for kickoff, fieldwork, walkthroughs, and report delivery.</li>
                        <li>Whether the auditor plans phased testing or bulk fieldwork.</li>
                        <li>Whether fieldwork will overlap with any other audit cycles.</li>
                        <li>Ability to negotiate dates before signing the SOW.</li>
                      </ul>
                      <p className="font-semibold">Red flags:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>&quot;Fieldwork will occur in Q1&quot; (too vague).</li>
                        <li>Multiple audits scheduled within the same month.</li>
                        <li>No mention of SME availability or internal workload constraints.</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold text-[#1a1f2e] mb-3 text-lg">Expected Evidence Volume</h5>
                    <div className="space-y-2">
                      <p className="font-semibold">What this is:</p>
                      <p>A rough estimate of how many evidence requests the auditor expects to submit.</p>
                      <p className="font-semibold">Why it matters:</p>
                      <p>Without an estimate, your team cannot plan workload or SME bandwidth.</p>
                      <p className="font-semibold">What to confirm in the SOW:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Approximate number of requests (e.g., &quot;~40–60 items&quot;).</li>
                        <li>Whether they will send one batch, sequential batches, or rolling requests.</li>
                        <li>Whether evidence will require multiple rounds of review.</li>
                        <li>Whether walkthroughs and interviews count toward the evidence load.</li>
                      </ul>
                      <p className="font-semibold">Red flags:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>&quot;Evidence will be requested as needed.&quot;</li>
                        <li>No ceiling on request volume.</li>
                        <li>Walkthroughs not mentioned at all.</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold text-[#1a1f2e] mb-3 text-lg">Controls, Requirements & Scope Definition</h5>
                    <div className="space-y-2">
                      <p className="font-semibold">What this is:</p>
                      <p>Understanding exactly what the auditor will test — all controls, sub-controls, requirements, and criteria.</p>
                      <p className="font-semibold">Why it matters:</p>
                      <p>If you don&apos;t know what&apos;s in scope, your team can&apos;t prepare evidence or route responsibilities correctly.</p>
                      <p className="font-semibold">What to confirm in the SOW:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Full list of controls or requirements included.</li>
                        <li>Whether the auditor can add additional testing after kickoff.</li>
                        <li>Any sub-controls, extended testing, or sample expansion clauses.</li>
                        <li>Whether this audit aligns with other frameworks (SOC, ISO, HIPAA, etc).</li>
                      </ul>
                      <p className="font-semibold">Red flags:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>&quot;Testing will be based on applicable controls.&quot;</li>
                        <li>No explicit list of requirements.</li>
                        <li>&quot;Additional controls may be added as needed.&quot;</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold text-[#1a1f2e] mb-3 text-lg">Organizational Responsibilities</h5>
                    <div className="space-y-2">
                      <p className="font-semibold">What this is:</p>
                      <p>The duties your company is expected to perform during the audit.</p>
                      <p className="font-semibold">Why it matters:</p>
                      <p>You need to ensure nothing is promised that your teams cannot realistically deliver.</p>
                      <p className="font-semibold">Common responsibilities outlined in SOWs:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Evidence collection</li>
                        <li>SME participation in interviews</li>
                        <li>Access provisioning</li>
                        <li>Document updates</li>
                        <li>Audit portal management</li>
                        <li>Pre-submission reviews</li>
                      </ul>
                      <p className="font-semibold">What to confirm:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Are turnaround times realistic?</li>
                        <li>Are enough SMEs available?</li>
                        <li>Do certain responsibilities require new processes or documentation?</li>
                        <li>Are there hidden commitments, like &quot;full system walkthroughs&quot;?</li>
                      </ul>
                      <p className="font-semibold">Red flags:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>SME availability assumed but not validated</li>
                        <li>Unclear evidence formatting expectations</li>
                        <li>Implied daily availability for reviewers</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold text-[#1a1f2e] mb-3 text-lg">Auditor Responsibilities</h5>
                    <div className="space-y-2">
                      <p className="font-semibold">What this is:</p>
                      <p>What the auditor is obligated to provide as part of the engagement.</p>
                      <p className="font-semibold">Why it matters:</p>
                      <p>Clear auditor responsibilities prevent scope creep and ensure accountability.</p>
                      <p className="font-semibold">What to confirm in the SOW:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Turnaround times for follow-up questions</li>
                        <li>How evidence requests will be structured</li>
                        <li>Number of walkthrough sessions included</li>
                        <li>How disagreements on findings will be handled</li>
                        <li>Whether draft reports include a review round</li>
                      </ul>
                      <p className="font-semibold">Red flags:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>No SLA for response times</li>
                        <li>No guarantee of a draft report</li>
                        <li>No clarity on communication cadence</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold text-[#1a1f2e] mb-3 text-lg">Timeline Negotiation</h5>
                    <div className="space-y-2">
                      <p className="font-semibold">What this is:</p>
                      <p>Ensuring the audit timeline is realistic for operational capacity.</p>
                      <p className="font-semibold">Why it matters:</p>
                      <p>Unrealistic timelines create rushed submissions, poor-quality evidence, and SME burnout.</p>
                      <p className="font-semibold">What to negotiate:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Kickoff date</li>
                        <li>Walkthrough scheduling</li>
                        <li>Evidence submission deadlines</li>
                        <li>Reporting timeline</li>
                        <li>Breaks between audit phases</li>
                      </ul>
                      <p className="font-semibold">Key reminder:</p>
                      <p>
                        You can negotiate before signing.
                        <br />
                        Most teams don&apos;t — and regret it later.
                      </p>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold text-[#1a1f2e] mb-3 text-lg">Budget Alignment & Scope Validation</h5>
                    <div className="space-y-2">
                      <p className="font-semibold">What this is:</p>
                      <p>Ensuring the quoted cost reflects the actual testing effort.</p>
                      <p className="font-semibold">Why it matters:</p>
                      <p>Misalignment between cost and scope results in unexpected fees, change orders, or scope reduction.</p>
                      <p className="font-semibold">What to confirm in the SOW:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Which services are included (walkthroughs, retesting, report updates)</li>
                        <li>Which items are billable add-ons</li>
                        <li>Whether sample increases incur additional fees</li>
                        <li>Whether multiple frameworks are included or separate</li>
                      </ul>
                      <p className="font-semibold">Red flags:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Extremely low quotes (often hide scope limitations)</li>
                        <li>No mention of retesting costs</li>
                        <li>&quot;Additional work may be billed separately&quot; with no detail</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold text-[#1a1f2e] mb-3 text-lg">Scope Size & Realism Check</h5>
                    <div className="space-y-2">
                      <p className="font-semibold">What this is:</p>
                      <p>Ensuring your team is not committing to more controls or evidence volume than maturity or capacity will allow.</p>
                      <p className="font-semibold">Why it matters:</p>
                      <p>Teams frequently agree to scope that is too large, too complex, or too immature to support — leading to findings and rushed remediation.</p>
                      <p className="font-semibold">Assess realism by checking:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>SME availability</li>
                        <li>Technical system maturity</li>
                        <li>Control documentation readiness</li>
                        <li>Complexity of evidence requests</li>
                        <li>Whether multiple audits are running simultaneously</li>
                        <li>How much annual change the system has undergone</li>
                      </ul>
                      <p className="font-semibold">When scope is too large:</p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Negotiate a phased audit</li>
                        <li>Narrow the first-year scope</li>
                        <li>Focus on high-value domains first</li>
                      </ul>
                      <Figure
                        title="Scope Size & Realism Check — Example"
                        caption="Replace with screenshot (asset not included in repo)"
                        note="Upload to /public/images/module-2/ and update src"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-2" title="Step 2 — Technical Scope: Testing Period & In-Scope Systems">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Purpose</h4>
                  <p>
                    Define the testing period and what systems, services, and processes fall within the audit boundaries.
                  </p>
                  <p>
                    You&apos;ll learn how to choose a valid audit window, communicate it to SMEs, and prevent out-of-scope evidence from being shared.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Why This Matters</h4>
                  <p>
                    Once out-of-scope evidence is submitted, auditors may treat it as formal evidence, create findings on it, and expand the audit unintentionally.
                  </p>
                  <p>
                    Alignment here prevents unnecessary findings and rework.
                  </p>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-3" title="Step 3 — Operational Scope: Control Mapping & Domain Identification">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Purpose</h4>
                  <p>
                    Translate high-level audit requirements into practical, real-world ownership.
                  </p>
                  <p>
                    This step maps each audit control to the actual teams, systems, and workflows that support it.
                  </p>
                  <p>
                    It also defines your organization&apos;s audit domains — IAM, SRE, Privacy, Legal, Logging, etc.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Why This Matters</h4>
                  <p>
                    Controls are written generically.
                  </p>
                  <p>
                    Without mapping, stakeholders don&apos;t know who owns what, causing delays, confusion, and misrouted evidence during fieldwork.
                  </p>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-4" title="Step 4 — Assign Responsibilities & Build the Domain Responsibility Matrix">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Purpose</h4>
                  <p>
                    Clarify who owns each domain, who collects evidence, who reviews it, and who responds to auditors.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Why This Matters</h4>
                  <p>
                    Ambiguity is the #1 driver of audit delays.
                  </p>
                  <p>
                    Clear ownership creates predictable routing and reduces bottlenecks.
                  </p>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-5" title="Step 5 — Capacity Scope: Assess Organizational Bandwidth">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Purpose</h4>
                  <p>
                    Ensure the organization can support the upcoming audit workload.
                  </p>
                  <p>
                    This includes evaluating SME availability, competing audits, major releases, privacy/legal workload, and seasonal constraints.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Why This Matters</h4>
                  <p>
                    Even the best scope will fail if the organization doesn&apos;t have the people or time to execute it.
                  </p>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-6" title="Step 6 — Build the Audit Cycle Timeline Map">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Purpose</h4>
                  <p>
                    Create a transparent timeline showing audit phases, evidence windows, SLOs, legal/privacy review cycles, and expected request volume.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Why This Matters</h4>
                  <p>
                    A predictable timeline reduces friction, prevents last-minute scrambling, and aligns cross-functional teams around expectations.
                  </p>
                </div>
              </div>
            </AccordionItem>

            <AccordionItem id="step-7" title="Step 7 — Final Scope Validation with Stakeholders">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Purpose</h4>
                  <p>
                    Align Engineering, Legal, Privacy, Security, and Audit Support on the full scope — including boundaries, responsibilities, timelines, and capacity considerations.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#1a1f2e] mb-2">Why This Matters</h4>
                  <p>
                    Scope only works if every stakeholder understands and agrees to it.
                  </p>
                  <p>
                    This step ensures the scope you designed is communicated, approved, and ready for execution.
                  </p>
                </div>
              </div>
            </AccordionItem>
          </Accordion>
        </section>
      </div>

      {/* Right Sidebar */}
      <div className="lg:col-span-4 space-y-6">
        <TableOfContents items={tocItems} />
        <TemplatesCard />
      </div>
    </div>
  );
}

