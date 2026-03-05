import { useState, useCallback } from "react";

const NAVY = "#1B2A4A";
const GOLD = "#C5A55A";
const LIGHT = "#F5F5F5";
const WHITE = "#FFFFFF";
const TEXT = "#2D2D2D";
const BORDER = "#D1D5DB";
const BLUE = "#3B82F6";
const GREEN = "#10B981";
const PURPLE = "#8B5CF6";
const RED = "#EF4444";
const ORANGE = "#F59E0B";
const TEAL = "#14B8A6";
const PINK = "#EC4899";
const INDIGO = "#6366F1";

const tabs = [
  { id: "layers", label: "System Layers" },
  { id: "identity", label: "Identity & Roles" },
  { id: "content", label: "Content Domain" },
  { id: "inspection", label: "Inspection Domain" },
  { id: "comms", label: "Communications" },
  { id: "vault", label: "Vault & Resources" },
  { id: "lessonplan", label: "Lesson Plans" },
  { id: "services", label: "Service Map" },
  { id: "ui", label: "UI Routes" },
  { id: "cross", label: "Cross-Cutting" },
];

// ─── Utility Components ───

const Box = ({ title, color = NAVY, children, width, stereotype, dashed, compact, onClick }) => (
  <div
    onClick={onClick}
    style={{
      border: `2px ${dashed ? "dashed" : "solid"} ${color}`,
      borderRadius: 3,
      background: WHITE,
      width: width || "auto",
      minWidth: 180,
      cursor: onClick ? "pointer" : "default",
      transition: "box-shadow 0.2s",
      fontSize: 12,
    }}
  >
    <div style={{
      background: color,
      color: WHITE,
      padding: compact ? "4px 8px" : "6px 10px",
      fontWeight: 700,
      fontSize: compact ? 11 : 12,
      textAlign: "center",
      fontFamily: "'Courier New', monospace",
    }}>
      {stereotype && <div style={{ fontSize: 9, opacity: 0.8, fontWeight: 400 }}>«{stereotype}»</div>}
      {title}
    </div>
    {children && (
      <div style={{ padding: compact ? "4px 6px" : "6px 10px", fontSize: compact ? 10 : 11, lineHeight: 1.5, fontFamily: "'Courier New', monospace" }}>
        {children}
      </div>
    )}
  </div>
);

const Field = ({ name, type, pk, fk, unique, note }) => (
  <div style={{ display: "flex", gap: 4, alignItems: "baseline", borderBottom: "1px solid #f0f0f0", padding: "1px 0" }}>
    {pk && <span style={{ color: GOLD, fontWeight: 700, fontSize: 9 }}>PK</span>}
    {fk && <span style={{ color: BLUE, fontWeight: 700, fontSize: 9 }}>FK</span>}
    {unique && <span style={{ color: GREEN, fontWeight: 700, fontSize: 9 }}>UQ</span>}
    <span style={{ fontWeight: pk ? 700 : 400 }}>{name}</span>
    <span style={{ color: "#999", marginLeft: "auto", fontSize: 10 }}>{type}</span>
    {note && <span style={{ color: ORANGE, fontSize: 9 }}>  {note}</span>}
  </div>
);

const Arrow = ({ from, to, label, type = "solid", color = "#666" }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 6, fontSize: 10,
    color, fontFamily: "'Courier New', monospace", padding: "2px 0",
  }}>
    <span style={{ fontWeight: 600 }}>{from}</span>
    <span style={{ flex: 1, borderBottom: `1px ${type} ${color}`, position: "relative", minWidth: 30 }}>
      {label && (
        <span style={{
          position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)",
          background: WHITE, padding: "0 4px", fontSize: 9, whiteSpace: "nowrap",
        }}>{label}</span>
      )}
    </span>
    <span>▸ {to}</span>
  </div>
);

const Section = ({ title, children, color = NAVY }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{
      fontSize: 13, fontWeight: 700, color, borderBottom: `2px solid ${color}`,
      paddingBottom: 4, marginBottom: 10, fontFamily: "'Courier New', monospace",
      letterSpacing: 1, textTransform: "uppercase",
    }}>{title}</div>
    {children}
  </div>
);

const Grid = ({ children, cols = 3, gap = 12 }) => (
  <div style={{
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, 1fr)`,
    gap,
    alignItems: "start",
  }}>{children}</div>
);

const Relation = ({ items }) => (
  <div style={{
    background: "#FAFAFA", border: `1px solid ${BORDER}`, borderRadius: 3,
    padding: 8, marginTop: 8, fontSize: 10, fontFamily: "'Courier New', monospace",
  }}>
    <div style={{ fontWeight: 700, marginBottom: 4, color: NAVY, fontSize: 11 }}>Relationships</div>
    {items.map((r, i) => <Arrow key={i} {...r} />)}
  </div>
);

// ─── Tab Views ───

const LayersView = () => (
  <div>
    <Section title="Concentric Layer Architecture">
      <div style={{ position: "relative", padding: 10 }}>
        {[
          { layer: "LAYER 4: UI SHELL", sub: "disposable — rebuild weekly", color: "#E8D5B7", border: GOLD, items: ["42+ pages", "13 role dashboards", "25 Arabic routes", "Maps (6000+ schools)", "Components library"] },
          { layer: "LAYER 3: SERVICE", sub: "stable — change monthly", color: "#D4E6F1", border: BLUE, items: ["200+ REST endpoints", "AI Engine (9 methods)", "Agentic Chatbot (4 functions)", "ViewSets + business logic"] },
          { layer: "LAYER 2: ACCESS", sub: "durable — change quarterly", color: "#D5F5E3", border: GREEN, items: ["JWT auth (SimpleJWT)", "13 roles", "8 permission classes", "Progressive disclosure (stages 1-5)"] },
          { layer: "LAYER 1: CORE DATA", sub: "permanent — change rarely", color: "#F9E79F", border: ORANGE, items: ["62+ Django models", "accounts + core apps", "JSON fields for flexibility", "Unique constraints"] },
          { layer: "LAYER 0: FOUNDATION", sub: "immutable — set once", color: "#F5B7B1", border: RED, items: ["Django 4.2 + DRF", "React 18 + TS + Vite", "SQLite / Africa/Tunis", "Env config"] },
        ].map((l, i) => (
          <div key={i} style={{
            border: `2px solid ${l.border}`,
            background: l.color,
            borderRadius: 4,
            padding: i === 4 ? "12px 16px" : "12px 16px 4px",
            marginBottom: i < 4 ? 0 : 0,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
              <span style={{ fontWeight: 800, fontSize: 13, color: NAVY, fontFamily: "'Courier New', monospace" }}>{l.layer}</span>
              <span style={{ fontSize: 10, color: "#666", fontStyle: "italic" }}>{l.sub}</span>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: i < 4 ? 10 : 0 }}>
              {l.items.map((item, j) => (
                <span key={j} style={{
                  background: "rgba(255,255,255,0.7)", padding: "2px 8px", borderRadius: 2,
                  fontSize: 10, fontFamily: "'Courier New', monospace", border: `1px solid ${l.border}40`,
                }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>

    <Section title="Dependency Rule">
      <div style={{
        background: "#FEF9E7", border: `1px solid ${ORANGE}`, borderRadius: 3,
        padding: 12, fontSize: 11, fontFamily: "'Courier New', monospace", lineHeight: 1.8,
      }}>
        <div>UI → calls → Service → calls → Data → sits on → Foundation</div>
        <div style={{ color: RED, fontWeight: 700, marginTop: 4 }}>✗ NEVER reverse direction. UI never touches models. Services never render HTML.</div>
        <div style={{ color: GREEN, marginTop: 4 }}>✓ Swap React for Vue → Layers 0-3 untouched.</div>
        <div style={{ color: GREEN }}>✓ Add new endpoint → Layer 1 unchanged.</div>
      </div>
    </Section>

    <Section title="Build Order">
      <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap", fontSize: 11, fontFamily: "'Courier New', monospace" }}>
        {["L0: Scaffold", "L1: Models + migrate", "L2: Auth + perms", "L3: ViewSets + AI", "L4: Pages + routes", "Seed Data", "Polish"].map((s, i) => (
          <span key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{
              background: [RED, ORANGE, GREEN, BLUE, GOLD, PURPLE, PINK][i],
              color: WHITE, padding: "4px 10px", borderRadius: 2, fontWeight: 600,
            }}>Step {i + 1}: {s}</span>
            {i < 6 && <span style={{ color: "#999" }}>→</span>}
          </span>
        ))}
      </div>
    </Section>
  </div>
);

const IdentityView = () => (
  <div>
    <Section title="User Model & Role Hierarchy">
      <Grid cols={2}>
        <div>
          <Box title="accounts.User" color={NAVY} stereotype="AbstractUser">
            <Field name="id" type="int" pk />
            <Field name="username" type="str" />
            <Field name="role" type="enum" note="13 choices" />
            <Field name="school" type="FK→School" fk />
            <Field name="date_of_birth" type="date?" />
            <Field name="phone" type="str" />
            <Field name="gender" type="M/F?" />
            <Field name="grade_level" type="1-12?" />
            <Field name="subjects" type="JSON[]" note="subject codes" />
            <Field name="assigned_delegation" type="str?" />
            <Field name="assigned_region" type="str?" />
            <Field name="journey_stage" type="int 1-5" note="progressive disclosure" />
            <Field name="login_count" type="int" note="stage trigger" />
          </Box>
          <div style={{ height: 8 }} />
          <Box title="accounts.School" color={TEAL} stereotype="entity">
            <Field name="id" type="int" pk />
            <Field name="name" type="str" unique />
            <Field name="name_ar" type="str" />
            <Field name="address" type="text" />
            <Field name="latitude" type="float?" />
            <Field name="longitude" type="float?" />
            <Field name="school_code" type="str" />
            <Field name="school_type" type="str" />
            <Field name="delegation" type="str" />
            <Field name="cre" type="str" />
            <Field name="region" type="FK→Region" fk />
          </Box>
          <div style={{ height: 8 }} />
          <Box title="core.Region" color={TEAL} stereotype="entity">
            <Field name="name" type="str" unique />
            <Field name="name_ar" type="str" />
            <Field name="code" type="str" unique />
            <Field name="governorate" type="str" />
            <Field name="is_active" type="bool" />
          </Box>
        </div>
        <div>
          <div style={{
            fontFamily: "'Courier New', monospace", fontSize: 11, lineHeight: 2,
            background: "#F8F9FA", border: `1px solid ${BORDER}`, borderRadius: 3, padding: 12,
          }}>
            <div style={{ fontWeight: 700, color: NAVY, marginBottom: 6, fontSize: 12 }}>Role Hierarchy (13 roles)</div>
            <pre style={{ margin: 0, fontSize: 10, lineHeight: 1.6 }}>{`
          ┌──────────┐
          │ minister │ ← national
          └────┬─────┘
    ┌──────────┼───────────┐
┌───┴────┐ ┌──┴──┐  ┌─────┴──┐
│secretary│ │gdhr │  │  gpi   │
└────────┘ └─────┘  └───┬────┘
               ┌────────┼─────────┐
          ┌────┴───┐ ┌──┴─────┐ ┌─┴──┐
          │inspector│ │delegat.│ │cnp │
          └────┬───┘ └──┬─────┘ └────┘
               │   ┌────┴────┐
               │   │ advisor │
               │   └────┬────┘
               └────┬───┘
               ┌────┴────┐
               │ director │
               └────┬────┘
               ┌────┴────┐
               │ teacher  │
               └────┬────┘
           ┌───────┼────────┐
      ┌────┴──┐        ┌───┴───┐
      │student│        │parent │
      └───────┘        └───────┘

      ┌───────┐
      │ admin │ ← superuser
      └───────┘`}</pre>
          </div>

          <div style={{ height: 10 }} />
          <Box title="SUBJECT_CHOICES" color={PURPLE} stereotype="constant" compact>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              {["math", "arabic", "french", "english", "science", "history", "geography", "islamic_studies", "civic_education", "physical_education", "art", "music", "technology", "computer_science", "philosophy"].map(s => (
                <span key={s} style={{
                  background: `${PURPLE}15`, padding: "1px 5px", borderRadius: 2,
                  fontSize: 9, border: `1px solid ${PURPLE}30`,
                }}>{s}</span>
              ))}
            </div>
          </Box>

          <div style={{ height: 10 }} />
          <Box title="Progressive Disclosure" color={GREEN} stereotype="behavior" compact>
            <div style={{ fontSize: 10, lineHeight: 1.6 }}>
              <div><b>Stage 1</b> (1st login): 3 cards only</div>
              <div><b>Stage 2</b> (3 logins): + grades, planner</div>
              <div><b>Stage 3</b> (1st grades): + homework, attendance</div>
              <div><b>Stage 4</b> (2 weeks): + AI, analytics</div>
              <div><b>Stage 5</b> (power): full platform</div>
            </div>
          </Box>
        </div>
      </Grid>
    </Section>

    <Section title="Relationship Models">
      <Grid cols={3}>
        <Box title="TeacherStudentRelationship" color={BLUE} stereotype="accounts" compact>
          <Field name="teacher" type="FK→User" fk />
          <Field name="student" type="FK→User" fk />
          <Field name="rating_by_teacher" type="1-5?" />
          <Field name="rating_by_student" type="1-5?" />
          <Field name="is_active" type="bool" />
          <div style={{ color: GREEN, fontSize: 9, marginTop: 2 }}>UQ: [teacher, student]</div>
        </Box>
        <Box title="ParentStudentRelationship" color={BLUE} stereotype="accounts" compact>
          <Field name="parent" type="FK→User" fk />
          <Field name="student" type="FK→User" fk />
          <Field name="relationship_type" type="enum" />
          <Field name="can_view_grades" type="bool" />
          <Field name="can_chat_teachers" type="bool" />
          <Field name="ai_exposure_allowed" type="bool" note="opt-IN" />
          <div style={{ color: GREEN, fontSize: 9, marginTop: 2 }}>UQ: [parent, student]</div>
        </Box>
        <Box title="TeacherGradeAssignment" color={BLUE} stereotype="accounts" compact>
          <Field name="teacher" type="FK→User" fk />
          <Field name="grade_level" type="1-12" />
          <Field name="subject" type="enum" />
          <Field name="assigned_by" type="FK→User(dir)" fk />
          <Field name="academic_year" type="str" />
          <div style={{ color: GREEN, fontSize: 9, marginTop: 2 }}>UQ: [teacher, grade, subj, year]</div>
        </Box>
        <Box title="TeacherAdvisorAssignment" color={BLUE} stereotype="accounts" compact>
          <Field name="teacher" type="FK→User" fk />
          <Field name="advisor" type="FK→User" fk />
          <Field name="assigned_by" type="FK→User(del)" fk />
          <Field name="subject" type="enum" />
          <div style={{ color: GREEN, fontSize: 9, marginTop: 2 }}>UQ: [teacher, advisor, subj]</div>
        </Box>
        <Box title="InspectorAssignment" color={BLUE} stereotype="accounts" compact>
          <Field name="inspector" type="FK→User" fk />
          <Field name="assignment_type" type="region|subject" />
          <Field name="assigned_region" type="str?" />
          <Field name="school_level" type="pri|mid|sec" />
          <Field name="assigned_by" type="FK→User" fk />
        </Box>
        <Box title="InspectorRegionAssignment" color={INDIGO} stereotype="core" compact>
          <Field name="inspector" type="FK→User" fk />
          <Field name="region" type="FK→Region" fk />
          <Field name="assigned_by" type="FK→User" fk />
          <div style={{ color: GREEN, fontSize: 9, marginTop: 2 }}>UQ: [inspector, region]</div>
        </Box>
      </Grid>
    </Section>

    <Section title="Permission Classes">
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {[
          { name: "IsAdmin", roles: "admin" },
          { name: "IsCNPAgent", roles: "cnp" },
          { name: "IsAdminOrCNP", roles: "admin, cnp" },
          { name: "IsInspector", roles: "inspector" },
          { name: "IsGPI", roles: "gpi" },
          { name: "IsInspectorOrGPI", roles: "inspector, gpi" },
          { name: "IsInspectorOrGPIOrAdmin", roles: "insp, gpi, admin" },
          { name: "IsInspectorOfRegion", roles: "own region + gpi + admin" },
        ].map(p => (
          <div key={p.name} style={{
            background: `${GREEN}10`, border: `1px solid ${GREEN}40`, borderRadius: 2,
            padding: "4px 8px", fontFamily: "'Courier New', monospace", fontSize: 10,
          }}>
            <div style={{ fontWeight: 700, color: GREEN }}>{p.name}</div>
            <div style={{ color: "#666" }}>{p.roles}</div>
          </div>
        ))}
      </div>
    </Section>
  </div>
);

const ContentView = () => (
  <div>
    <Section title="Content Pipeline: Lesson → Test → Submission → Portfolio">
      <div style={{
        display: "flex", alignItems: "center", gap: 6, marginBottom: 12,
        fontFamily: "'Courier New', monospace", fontSize: 11,
      }}>
        {["Lesson", "Test/QATest", "Submission", "Portfolio"].map((s, i) => (
          <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{
              background: [BLUE, PURPLE, ORANGE, GREEN][i], color: WHITE,
              padding: "6px 14px", borderRadius: 2, fontWeight: 700,
            }}>{s}</span>
            {i < 3 && <span style={{ fontSize: 16, color: "#999" }}>→</span>}
          </span>
        ))}
        <span style={{ fontSize: 9, color: ORANGE, marginLeft: 8 }}>AI grading at submission step</span>
      </div>

      <Grid cols={2} gap={10}>
        <Box title="core.Lesson" color={BLUE} stereotype="entity">
          <Field name="id" type="int" pk />
          <Field name="title" type="str" />
          <Field name="content" type="text" />
          <Field name="subject" type="enum" />
          <Field name="grade_level" type="1-6" />
          <Field name="created_by" type="FK→User" fk />
          <Field name="school" type="FK→School" fk />
          <Field name="scheduled_date" type="date?" />
          <Field name="vault_source" type="FK→VaultPlan?" fk />
        </Box>
        <Box title="core.Test (MCQ)" color={PURPLE} stereotype="entity">
          <Field name="lesson" type="FK→Lesson" fk />
          <Field name="title" type="str" />
          <Field name="questions" type="JSON[]" note="{q, opts, ans, expl}" />
          <Field name="status" type="draft|pend|appr|rej" />
          <Field name="created_by" type="FK→User" fk />
          <Field name="reviewed_by" type="FK→User?" fk />
          <Field name="num_questions" type="int=10" />
        </Box>
        <Box title="core.QATest" color={PURPLE} stereotype="entity">
          <Field name="lesson" type="FK→Lesson" fk />
          <Field name="questions" type="JSON[]" note="{q, expected_pts}" />
          <Field name="time_limit" type="int=30 min" />
          <Field name="status" type="draft|pend|appr|rej" />
          <Field name="num_questions" type="int=5" />
        </Box>
        <Box title="core.PersonalizedTest" color={PINK} stereotype="AI-generated">
          <Field name="base_test" type="FK→Test" fk />
          <Field name="student" type="FK→User" fk />
          <Field name="questions" type="JSON" />
          <Field name="difficulty_level" type="str=medium" />
          <Field name="performance_score" type="float?" />
          <div style={{ color: GREEN, fontSize: 9, marginTop: 2 }}>UQ: [base_test, student]</div>
        </Box>
        <Box title="core.TestSubmission" color={ORANGE} stereotype="entity">
          <Field name="test" type="FK→Test" fk />
          <Field name="student" type="FK→User" fk />
          <Field name="answers" type="JSON" />
          <Field name="score" type="float" />
          <Field name="status" type="sub|appr|rej" />
          <Field name="attempt_number" type="int=1" />
          <div style={{ color: RED, fontSize: 9, marginTop: 2 }}>→ on approve: auto-save to Portfolio</div>
        </Box>
        <Box title="core.QASubmission" color={ORANGE} stereotype="AI-graded">
          <Field name="test" type="FK→QATest" fk />
          <Field name="student" type="FK→User" fk />
          <Field name="answers" type="JSON" />
          <Field name="ai_feedback" type="JSON" note="per-Q grades" />
          <Field name="ai_analysis" type="JSON" note="weakness map" />
          <Field name="status" type="sub|ai|review|final" />
          <Field name="fullscreen_exits" type="int=0" />
          <div style={{ color: RED, fontSize: 9, marginTop: 2 }}>→ on finalize: auto-save to Portfolio</div>
        </Box>
        <Box title="core.Portfolio" color={GREEN} stereotype="OneToOne→User">
          <Field name="student" type="1:1→User" pk />
          <Field name="summary" type="text" />
          <Field name="achievements" type="JSON[]" />
          <Field name="test_results" type="JSON[]" note="aggregated" />
          <div style={{ borderTop: `1px dashed ${BORDER}`, marginTop: 4, paddingTop: 4, fontSize: 10 }}>
            <div>+ add_test_result()</div>
            <div>+ get_subject_statistics()</div>
            <div>+ get_historical_weakness_analysis()</div>
          </div>
        </Box>
        <Box title="core.Progress" color={GREEN} stereotype="entity" compact>
          <Field name="student" type="FK→User" fk />
          <Field name="lesson" type="FK→Lesson" fk />
          <Field name="score" type="float?" />
          <Field name="completed_at" type="datetime?" />
        </Box>
      </Grid>
    </Section>

    <Section title="Teaching Management">
      <Grid cols={3}>
        <Box title="core.TeachingPlan" color={TEAL} stereotype="core" compact>
          <Field name="teacher" type="FK→User" fk />
          <Field name="subject" type="enum" />
          <Field name="grade_level" type="1-12" />
          <Field name="date" type="date" />
          <Field name="status" type="plan|taught|cancel" />
          <Field name="lesson" type="FK→Lesson?" fk />
        </Box>
        <Box title="TeacherProgress" color={TEAL} stereotype="accounts" compact>
          <Field name="teacher" type="FK→User" fk />
          <Field name="subject" type="enum" />
          <Field name="current_chapter" type="str" />
          <Field name="chapter_number" type="int" />
          <Field name="total_chapters" type="int=10" />
          <div style={{ color: GREEN, fontSize: 9, marginTop: 2 }}>UQ: [teacher, subj, grade]</div>
        </Box>
        <Box title="TeacherAnalytics" color={TEAL} stereotype="1:1→User" compact>
          <Field name="total_lessons_created" type="int" />
          <Field name="total_mcq/qa_tests" type="int" />
          <Field name="average_student_score" type="float" />
          <Field name="overall_rating" type="float" />
          <Field name="subjects_taught" type="JSON[]" />
        </Box>
      </Grid>
    </Section>

    <Section title="Attendance & Timetable">
      <Grid cols={3}>
        <Box title="TeacherAttendance" color={INDIGO} stereotype="accounts" compact>
          <Field name="teacher" type="FK→User" fk />
          <Field name="date" type="date" />
          <Field name="status" type="pres|abs|late|planned" />
          <Field name="check_in/out_time" type="time?" />
          <Field name="verified_by_*" type="bool" />
          <div style={{ color: GREEN, fontSize: 9 }}>UQ: [teacher, date]</div>
        </Box>
        <Box title="StudentAttendance" color={INDIGO} stereotype="accounts" compact>
          <Field name="student" type="FK→User" fk />
          <Field name="teacher" type="FK→User" fk />
          <Field name="date" type="date" />
          <Field name="status" type="pres|abs|late|excused" />
          <div style={{ color: GREEN, fontSize: 9 }}>UQ: [student, teacher, date]</div>
        </Box>
        <Box title="AttendanceSummary" color={INDIGO} stereotype="accounts" compact>
          <Field name="user" type="FK→User" fk />
          <Field name="month" type="date" />
          <Field name="present/absent/late" type="int" />
          <Field name="attendance_rate" type="float" />
          <div style={{ color: GREEN, fontSize: 9 }}>UQ: [user, month]</div>
        </Box>
      </Grid>
    </Section>

    <Section title="Notebook">
      <Grid cols={2}>
        <Box title="core.StudentNotebook" color={PINK} stereotype="1:1→User" compact>
          <Field name="student" type="1:1→User" pk />
        </Box>
        <Box title="core.NotebookPage" color={PINK} stereotype="core" compact>
          <Field name="notebook" type="FK→Notebook" fk />
          <Field name="date" type="date" />
          <Field name="exercises_set_by_teacher" type="text" />
          <Field name="exercises_answers" type="text" />
          <Field name="answer_status" type="pend|correct|wrong|partial" />
          <Field name="teacher_comment" type="text" />
          <div style={{ color: GREEN, fontSize: 9 }}>UQ: [notebook, date]</div>
        </Box>
      </Grid>
    </Section>
  </div>
);

const InspectionView = () => (
  <div>
    <Section title="Inspection Domain (Dual-App Architecture)">
      <div style={{ fontSize: 10, color: "#666", marginBottom: 10, fontFamily: "'Courier New', monospace" }}>
        accounts app = delegation-initiated inspections &nbsp;|&nbsp; core app = inspector-initiated visits
      </div>
      <Grid cols={2}>
        <div>
          <div style={{ fontWeight: 700, color: BLUE, fontSize: 11, marginBottom: 6, fontFamily: "'Courier New', monospace" }}>── accounts (delegation flow) ──</div>
          <Box title="TeacherInspection" color={BLUE} stereotype="accounts" compact>
            <Field name="teacher" type="FK→User" fk />
            <Field name="delegator" type="FK→User" fk />
            <Field name="advisor" type="FK→User?" fk />
            <Field name="school" type="FK→School" fk />
            <Field name="subject" type="enum" />
            <Field name="scheduled_date/time" type="date/time" />
            <Field name="status" type="sched|prog|done|cancel" />
            <Field name="*_verified_by_delegator" type="bool×2" />
          </Box>
          <div style={{ height: 6 }} />
          <Box title="InspectionReview" color={BLUE} stereotype="1:1→Inspection" compact>
            <Field name="inspection" type="1:1→TeacherInsp" pk />
            <Field name="6 scores (1-5)" type="int×6" note="avg→overall" />
            <Field name="strengths" type="text" />
            <Field name="areas_for_improvement" type="text" />
            <Field name="action_items" type="JSON[]" />
            <Field name="teacher_acknowledged" type="bool" />
          </Box>
          <div style={{ height: 6 }} />
          <Box title="DelegationTeacherMetrics" color={BLUE} stereotype="1:1→User" compact>
            <Field name="total_inspections" type="int" />
            <Field name="average_score" type="float" />
            <Field name="improvement_trend" type="↑ | → | ↓ | new" />
            <Field name="needs_attention" type="bool" />
          </Box>
          <div style={{ height: 6 }} />
          <Box title="DelegationDashboardStats" color={BLUE} stereotype="1:1→User" compact>
            <Field name="total_teachers_assigned" type="int" />
            <Field name="inspections_this_month" type="int" />
            <Field name="average_teacher_score" type="float" />
          </Box>
        </div>
        <div>
          <div style={{ fontWeight: 700, color: INDIGO, fontSize: 11, marginBottom: 6, fontFamily: "'Courier New', monospace" }}>── core (inspector flow) ──</div>
          <Box title="InspectionVisit" color={INDIGO} stereotype="core" compact>
            <Field name="inspector" type="FK→User" fk />
            <Field name="teacher" type="FK→User" fk />
            <Field name="school" type="FK→School" fk />
            <Field name="related_complaint" type="FK→Complaint?" fk />
            <Field name="inspection_type" type="5 types" />
            <Field name="status" type="sched|prog|done|cancel|resched" />
          </Box>
          <div style={{ height: 6 }} />
          <Box title="InspectionReport" color={INDIGO} stereotype="1:1→Visit" compact>
            <Field name="visit" type="1:1→Visit" pk />
            <Field name="summary" type="text" />
            <Field name="final_rating" type="float 1-5" />
            <Field name="gpi_status" type="pend|appr|rej|revision" />
            <Field name="gpi_reviewer" type="FK→User?" fk />
            <Field name="follow_up_required" type="bool" />
          </Box>
          <div style={{ height: 6 }} />
          <Box title="TeacherComplaint" color={RED} stereotype="core" compact>
            <Field name="teacher" type="FK→User" fk />
            <Field name="filed_by" type="FK→User" fk />
            <Field name="severity" type="low|med|high|crit" />
            <Field name="status" type="pend|invest|resolved|dismiss" />
            <Field name="assigned_inspector" type="FK→User?" fk />
          </Box>
          <div style={{ height: 6 }} />
          <Box title="MonthlyReport" color={INDIGO} stereotype="core" compact>
            <Field name="inspector" type="FK→User" fk />
            <Field name="month" type="date" />
            <Field name="total/completed/cancelled" type="int×4" />
            <Field name="rating_distribution" type="JSON" />
            <Field name="status" type="draft|sub|appr|revision" />
            <div style={{ color: GREEN, fontSize: 9 }}>UQ: [inspector, month]</div>
          </Box>
          <div style={{ height: 6 }} />
          <Box title="TeacherRatingHistory" color={INDIGO} stereotype="core" compact>
            <Field name="teacher/inspector" type="FK→User×2" fk />
            <Field name="inspection_report" type="1:1→Report" />
            <Field name="rating" type="int 1-5" />
          </Box>
        </div>
      </Grid>
    </Section>

    <Section title="Advisor Review">
      <Box title="accounts.AdvisorReview" color={TEAL} stereotype="accounts" compact>
        <Field name="advisor" type="FK→User" fk />
        <Field name="review_type" type="lesson|mcq_test|qa_test" />
        <Field name="lesson / mcq_test / qa_test" type="FK→...?" fk />
        <Field name="rating" type="int 1-5" />
        <Field name="remarks" type="text" />
      </Box>
    </Section>

    <Section title="Notifications">
      <Box title="accounts.Notification" color={"#666"} stereotype="accounts" compact>
        <Field name="recipient" type="FK→User" fk />
        <Field name="notification_type" type="enum" note="11 types" />
        <Field name="title / message" type="str / text" />
        <Field name="related_object_type/id" type="generic FK" />
        <Field name="is_read" type="bool" />
      </Box>
    </Section>

    <Section title="Secretary Domain">
      <Grid cols={4}>
        {[
          { name: "Task", fields: ["priority: hi|med|lo", "status: 4 states", "due_date", "tags: JSON"] },
          { name: "Meeting", fields: ["meeting_date: datetime", "status: 4 states", "followup_completed: bool"] },
          { name: "Decision", fields: ["ref: unique", "sector/unit", "progress: 0-100%", "status: 5 states"] },
          { name: "Document", fields: ["ref: unique", "stage: 4 states", "is_urgent: bool"] },
        ].map(m => (
          <Box key={m.name} title={`accounts.${m.name}`} color={"#666"} stereotype="secretary" compact>
            {m.fields.map((f, i) => <div key={i} style={{ fontSize: 9, padding: "1px 0" }}>{f}</div>)}
          </Box>
        ))}
      </Grid>
    </Section>
  </div>
);

const CommsView = () => (
  <div>
    <Section title="Messaging Architecture (3 Separate Systems)">
      <Grid cols={3}>
        <div>
          <div style={{ textAlign: "center", fontWeight: 700, color: BLUE, fontSize: 11, marginBottom: 6 }}>Advisor ↔ Teacher Groups</div>
          <Box title="accounts.GroupChat" color={BLUE} stereotype="entity" compact>
            <Field name="name" type="str" />
            <Field name="subject" type="enum" />
            <Field name="advisor" type="FK→User" fk />
            <Field name="teachers" type="M2M→User" fk />
          </Box>
          <div style={{ height: 4 }} />
          <Box title="accounts.ChatMessage" color={BLUE} stereotype="entity" compact>
            <Field name="chat" type="FK→GroupChat" fk />
            <Field name="sender" type="FK→User" fk />
            <Field name="message" type="text" />
            <Field name="file_attachment" type="file" />
            <Field name="read_by" type="M2M→User" />
          </Box>
        </div>
        <div>
          <div style={{ textAlign: "center", fontWeight: 700, color: GREEN, fontSize: 11, marginBottom: 6 }}>Parent ↔ Teacher Direct</div>
          <Box title="accounts.ParentTeacherChat" color={GREEN} stereotype="entity" compact>
            <Field name="parent" type="FK→User" fk />
            <Field name="teacher" type="FK→User" fk />
            <Field name="student" type="FK→User" fk />
            <div style={{ color: GREEN, fontSize: 9 }}>UQ: [parent, teacher, student]</div>
          </Box>
          <div style={{ height: 4 }} />
          <Box title="accounts.ParentTeacherMessage" color={GREEN} stereotype="entity" compact>
            <Field name="chat" type="FK→PTChat" fk />
            <Field name="sender" type="FK→User" fk />
            <Field name="message" type="text" />
            <Field name="is_read" type="bool" />
          </Box>
        </div>
        <div>
          <div style={{ textAlign: "center", fontWeight: 700, color: PURPLE, fontSize: 11, marginBottom: 6 }}>AI Chatbot (per user)</div>
          <Box title="core.ChatConversation" color={PURPLE} stereotype="entity" compact>
            <Field name="user" type="FK→User" fk />
            <Field name="title" type="str" />
          </Box>
          <div style={{ height: 4 }} />
          <Box title="core.ChatMessage" color={PURPLE} stereotype="AI" compact>
            <Field name="conversation" type="FK→Conv" fk />
            <Field name="role" type="user|asst|system" />
            <Field name="content" type="text" />
            <Field name="function_name" type="str?" />
            <Field name="function_args" type="JSON?" />
            <Field name="function_result" type="JSON?" />
          </Box>
        </div>
      </Grid>
    </Section>

    <Section title="ChapterProgressNotification (AI-driven)">
      <Box title="accounts.ChapterProgressNotification" color={ORANGE} stereotype="AI-detected" compact>
        <Field name="teacher_progress" type="FK→TeacherProgress" fk />
        <Field name="advisor" type="FK→User" fk />
        <Field name="previous/new chapter" type="str + int" />
        <Field name="ai_detected" type="bool=True" />
        <Field name="ai_confidence" type="float" />
        <Field name="status" type="pending|confirmed|rejected" />
      </Box>
    </Section>

    <Section title="Forum System">
      <Grid cols={3}>
        <Box title="ForumCategory" color={TEAL} stereotype="core" compact>
          <Field name="name / name_ar" type="str" />
          <Field name="category_type" type="7 types" />
          <Field name="order" type="int" />
        </Box>
        <Box title="ForumTopic" color={TEAL} stereotype="core" compact>
          <Field name="category" type="FK→Cat" fk />
          <Field name="author" type="FK→User" fk />
          <Field name="title / content" type="str / text" />
          <Field name="status" type="open|closed|pinned|arch" />
          <Field name="views_count" type="int" />
        </Box>
        <Box title="ForumReply" color={TEAL} stereotype="core" compact>
          <Field name="topic" type="FK→Topic" fk />
          <Field name="parent_reply" type="FK→self?" fk note="threading" />
          <Field name="is_solution" type="bool" />
        </Box>
      </Grid>
      <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
        {["ForumLike (user, topic|reply)", "ForumBookmark (user, topic)", "ForumTag + TopicTag (pivot)", "ForumNotification (reply|mention|like|solution)"].map(s => (
          <span key={s} style={{
            background: `${TEAL}10`, border: `1px solid ${TEAL}30`, borderRadius: 2,
            padding: "3px 8px", fontSize: 9, fontFamily: "'Courier New', monospace",
          }}>{s}</span>
        ))}
      </div>
    </Section>
  </div>
);

const VaultView = () => (
  <div>
    <Section title="Vault System (Advisor Resource Library)">
      <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
        <div style={{ flex: 2 }}>
          <Box title="core.VaultLessonPlan" color={GOLD} stereotype="central entity">
            <Field name="title / description / content" type="str/text/text" />
            <Field name="subject" type="enum" />
            <Field name="grade_level" type="1-6" />
            <Field name="objectives / materials / tags" type="JSON[]" />
            <Field name="grammar / vocabulary / life_skills" type="JSON[]" note="languages" />
            <Field name="source_type" type="manual|ai_yearly|ai_single|imported" />
            <Field name="source_teacher" type="FK→User?" fk />
            <Field name="teacher_guide_file" type="file" />
            <Field name="created_by" type="FK→User(adv/admin)" fk />
            <Field name="school" type="FK→School" fk />
            <Field name="is_featured" type="bool" />
            <Field name="view_count / use_count" type="int" />
          </Box>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
          <Box title="VaultLessonPlanUsage" color={GOLD} stereotype="core" compact>
            <Field name="lesson_plan" type="FK→VLP" fk />
            <Field name="teacher" type="FK→User" fk />
            <Field name="rating" type="1-5?" />
            <Field name="feedback" type="text" />
          </Box>
          <Box title="VaultComment" color={GOLD} stereotype="threaded" compact>
            <Field name="lesson_plan" type="FK→VLP" fk />
            <Field name="parent_comment" type="FK→self?" fk />
            <Field name="comment" type="text" />
          </Box>
          <Box title="VaultExercise" color={GOLD} stereotype="core" compact>
            <Field name="vault_lesson_plan" type="FK→VLP" fk />
            <Field name="exercise_type" type="mcq|qa" />
            <Field name="questions" type="JSON" />
            <Field name="difficulty_level" type="easy|med|hard" />
          </Box>
          <Box title="VaultMaterial" color={GOLD} stereotype="core" compact>
            <Field name="vault_lesson_plan" type="FK→VLP" fk />
            <Field name="material_type" type="6 types" />
            <Field name="file / external_link" type="file|url" />
          </Box>
        </div>
      </div>
      <div style={{ height: 10 }} />
      <Box title="core.YearlyBreakdown" color={ORANGE} stereotype="AI pipeline" compact>
        <Field name="advisor" type="FK→User" fk />
        <Field name="school" type="FK→School" fk />
        <Field name="input_pdf" type="file" note="uploaded PDF" />
        <Field name="custom_instructions" type="text" />
        <Field name="status" type="pending|processing|completed|failed" />
        <Field name="generated_plans_count" type="int" note="→ creates VaultLessonPlans" />
      </Box>
      <div style={{ height: 10 }} />
      <Box title="core.CNPTeacherGuide" color={"#666"} stereotype="core" compact>
        <Field name="title / description" type="str / text" />
        <Field name="subject / grade_level" type="enum / 1-12" />
        <Field name="guide_type" type="yearly|unit|lesson|assess|resource" />
        <Field name="pdf_file" type="file" />
        <Field name="status" type="pending|approved|archived" />
        <Field name="uploaded_by" type="FK→User(cnp)" fk />
      </Box>
    </Section>
  </div>
);

const LessonPlanView = () => {
  const [showPrompts, setShowPrompts] = useState(false);

  const PromptBlock = ({ label, children }) => (
    <div style={{
      background: "#1E1E1E", color: "#D4D4D4", borderRadius: 3,
      padding: 10, fontSize: 9, fontFamily: "'Courier New', monospace",
      lineHeight: 1.5, whiteSpace: "pre-wrap", maxHeight: 180, overflow: "auto",
      border: `1px solid #333`,
    }}>
      <div style={{ color: GOLD, fontWeight: 700, marginBottom: 4, fontSize: 10 }}>{label}</div>
      {children}
    </div>
  );

  const PathCard = ({ number, title, actor, color, endpoint, steps, target }) => (
    <div style={{ border: `2px solid ${color}`, borderRadius: 3, overflow: "hidden" }}>
      <div style={{
        background: color, color: WHITE, padding: "6px 10px",
        fontFamily: "'Courier New', monospace", fontSize: 11, fontWeight: 700,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span>Path {number}: {title}</span>
        <span style={{
          background: "rgba(255,255,255,0.2)", padding: "1px 6px", borderRadius: 2, fontSize: 9,
        }}>{actor}</span>
      </div>
      <div style={{ padding: "8px 10px", fontSize: 10, fontFamily: "'Courier New', monospace", lineHeight: 1.6 }}>
        {endpoint && (
          <div style={{
            background: `${color}10`, border: `1px solid ${color}30`, borderRadius: 2,
            padding: "3px 8px", marginBottom: 6, fontSize: 9, fontWeight: 600,
          }}>{endpoint}</div>
        )}
        {steps.map((s, i) => (
          <div key={i} style={{ display: "flex", gap: 6, padding: "2px 0" }}>
            <span style={{ color, fontWeight: 700, minWidth: 14 }}>{i + 1}.</span>
            <span>{s}</span>
          </div>
        ))}
        {target && (
          <div style={{
            marginTop: 6, padding: "3px 8px", borderRadius: 2, fontSize: 9,
            background: `${GREEN}10`, border: `1px solid ${GREEN}30`, color: GREEN, fontWeight: 600,
          }}>→ {target}</div>
        )}
      </div>
    </div>
  );

  return (
    <div>
      <Section title="Lesson Plan Generation — 6 Paths to Content">
        <div style={{
          display: "flex", gap: 6, alignItems: "center", marginBottom: 16,
          fontFamily: "'Courier New', monospace", fontSize: 10, flexWrap: "wrap",
        }}>
          <span style={{ fontWeight: 700, color: NAVY }}>All paths converge to:</span>
          {["AIService.generate_lesson()", "→", "Gemini 2.5-pro", "→", "Lesson / VaultLessonPlan saved"].map((s, i) => (
            <span key={i} style={{
              background: i % 2 === 1 ? "transparent" : `${PURPLE}12`,
              border: i % 2 === 1 ? "none" : `1px solid ${PURPLE}30`,
              padding: i % 2 === 1 ? 0 : "3px 8px", borderRadius: 2,
              color: i % 2 === 1 ? "#999" : PURPLE, fontWeight: i % 2 === 0 ? 600 : 400,
            }}>{s}</span>
          ))}
        </div>

        <Grid cols={2} gap={10}>
          <PathCard
            number={1} title="Lessons Tab (Direct Form)" actor="Teacher" color={BLUE}
            endpoint="POST /api/lessons/generate/"
            steps={[
              "Teacher opens Lessons tab in dashboard",
              "Fills form: title?, subject↓, grade↓, prompt✎",
              "Validates: TeacherGradeAssignment exists",
              "Calls AIService.generate_lesson(prompt, subj, grade)",
              "Gemini returns structured lesson text",
              "Creates Lesson object in DB",
              "Success toast + lesson dialog opens",
            ]}
            target="Lesson saved to teacher's personal list"
          />
          <PathCard
            number={2} title="AI Chatbot" actor="Teacher" color={PURPLE}
            endpoint="POST /api/chatbot/conversations/chat/"
            steps={[
              'Teacher sends: "Create a lesson about fractions for 3rd grade"',
              "GeminiTeachingAssistant parses → FUNCTION_CALL",
              "Dispatches to create_lesson_plan(title, subj, grade, prompt)",
              "Calls same AIService.generate_lesson() internally",
              "Creates Lesson object in DB",
              "Returns result in chat thread",
            ]}
            target="Lesson saved + appears in Lessons tab"
          />
          <PathCard
            number={3} title="Vault — Direct Copy" actor="Teacher" color={GREEN}
            endpoint="POST /api/vault-lesson-plans/{id}/use_plan/"
            steps={[
              "Teacher browses vault (filtered by subject/grade)",
              "Selects plan → clicks 'Use Plan'",
              "VaultLessonPlan copied as-is to teacher's Lesson list",
              "Creates VaultLessonPlanUsage record",
              "Increments vault plan use_count",
            ]}
            target="Lesson copied — no AI call"
          />
          <PathCard
            number={4} title="Vault — AI-Enhanced" actor="Teacher" color={GOLD}
            endpoint="POST /api/vault-lesson-plans/{id}/generate_lesson/"
            steps={[
              "Teacher selects vault plan + adds custom_instructions",
              "Backend builds rich prompt from ALL vault plan fields",
              "Injects: objectives, materials, grammar, vocabulary, life_skills",
              "Calls AIService.generate_lesson(vault_context + instructions)",
              "Creates Lesson with vault_source FK → VaultLessonPlan",
              "Optional: scheduled_date for timeline placement",
            ]}
            target="Enhanced Lesson with provenance tracking"
          />
          <PathCard
            number={5} title="Yearly Breakdown" actor="Advisor" color={RED}
            endpoint="POST /api/vault-lesson-plans/generate_yearly/"
            steps={[
              "Advisor selects approved CNPTeacherGuide PDF (uploaded by CNP agent)",
              "Creates YearlyBreakdown linking to the guide's pdf_file",
              "PDF sent to Gemini via genai.upload_file() (multimodal)",
              "Prompt: 'Analyze PDF → generate 20-30 lesson plans'",
              "Each plan saved as VaultLessonPlan (source_type='ai_yearly')",
              "YearlyBreakdown status: pending → processing → completed",
            ]}
            target="20-30 VaultLessonPlans from 1 CNP-approved PDF"
          />
          <PathCard
            number={6} title="Single Plan from PDF" actor="Advisor" color={ORANGE}
            endpoint="POST /api/vault-lesson-plans/generate_single/"
            steps={[
              "Advisor selects CNPTeacherGuide PDF + provides custom topic text",
              "PDF + instructions sent to Gemini (multimodal)",
              "Prompt: 'Using attached guide, create detailed plan for [topic]'",
              "Returns single JSON plan object",
              "Saved as VaultLessonPlan (source_type='ai_single')",
            ]}
            target="1 VaultLessonPlan from CNP-approved guide"
          />
        </Grid>
      </Section>

      <Section title="AI Architecture — Current vs. Target">
        <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
          <div style={{ flex: 1 }}>
            <Box title="CURRENT (Shortcut — Prototyping)" color={ORANGE} stereotype="temporary">
              <div style={{ lineHeight: 1.7 }}>
                <div><b>Model:</b> Google Gemini 2.5-pro (cloud)</div>
                <div><b>SDK:</b> google-generativeai Python</div>
                <div><b>Key:</b> GEMINI_API_KEY in .env</div>
                <div><b>PDF:</b> CNPTeacherGuide.pdf_file → genai.upload_file()</div>
                <div><b>Knowledge:</b> Gemini's training + uploaded CNP guides</div>
                <div><b>Hosting:</b> Google Cloud API</div>
              </div>
              <div style={{
                marginTop: 6, padding: "4px 8px", borderRadius: 2,
                background: `${ORANGE}15`, border: `1px solid ${ORANGE}40`,
                fontSize: 9, color: ORANGE, fontWeight: 600,
              }}>⚠ External dependency — data leaves premise</div>
            </Box>
          </div>

          <div style={{
            display: "flex", flexDirection: "column", justifyContent: "center",
            fontFamily: "'Courier New', monospace", fontSize: 20, color: "#CCC", padding: "0 4px",
          }}>→</div>

          <div style={{ flex: 1 }}>
            <Box title="TARGET (Production — On-Premise)" color={GREEN} stereotype="intended">
              <div style={{ lineHeight: 1.7 }}>
                <div><b>Model:</b> Fine-tuned LLM, locally hosted</div>
                <div><b>Knowledge:</b> RAG over CNPTeacherGuide PDFs</div>
                <div><b>Vector DB:</b> CNP-approved PDFs chunked + embedded per grade/subject</div>
                <div><b>Retrieval:</b> Relevant chunks injected at generation time</div>
                <div><b>PDF:</b> Pre-indexed once (not per-request)</div>
                <div><b>Hosting:</b> On-premise — zero external API</div>
              </div>
              <div style={{
                marginTop: 6, padding: "4px 8px", borderRadius: 2,
                background: `${GREEN}15`, border: `1px solid ${GREEN}40`,
                fontSize: 9, color: GREEN, fontWeight: 600,
              }}>✓ Data stays on-premise — curriculum-aligned via RAG</div>
            </Box>
          </div>
        </div>

        <div style={{
          marginTop: 12, background: "#F8F9FA", border: `1px solid ${BORDER}`,
          borderRadius: 3, padding: 12, fontFamily: "'Courier New', monospace", fontSize: 10,
        }}>
          <div style={{ fontWeight: 700, color: NAVY, marginBottom: 6 }}>RAG Pipeline (Target Architecture)</div>
          <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap" }}>
            {[
              { label: "CNP uploads PDFs", sub: "via CNP Dashboard", color: RED },
              { label: "→ CNPTeacherGuide", sub: "approved, 1 per grade×subj", color: ORANGE },
              { label: "→ Chunk + Embed", sub: "pre-processing", color: PURPLE },
              { label: "→ Vector Store", sub: "indexed knowledge", color: INDIGO },
              { label: "→ Retrieve chunks", sub: "at generation time", color: TEAL },
              { label: "→ Inject into prompt", sub: "context window", color: GREEN },
              { label: "→ Local LLM generates", sub: "curriculum-aligned", color: GOLD },
            ].map((s, i) => (
              <div key={i} style={{
                background: `${s.color}12`, border: `1px solid ${s.color}30`,
                padding: "4px 10px", borderRadius: 2, textAlign: "center",
              }}>
                <div style={{ fontWeight: 700, color: s.color, fontSize: 10 }}>{s.label}</div>
                <div style={{ fontSize: 8, color: "#888" }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Data Flow Diagram">
        <div style={{
          background: "#FAFAFA", border: `1px solid ${BORDER}`, borderRadius: 3,
          padding: 16, fontFamily: "'Courier New', monospace", fontSize: 10,
        }}>
          <pre style={{ margin: 0, lineHeight: 1.6, overflow: "auto" }}>{`
 ┌──────────────────┐
 │    CNP AGENT     │  ← uploads teacher guide PDFs
 │                  │
 │ /api/cnp-teacher─┼──┐
 │   -guides/       │  │
 └──────────────────┘  │
                       │ approved PDFs (status='approved')
                       ▼
              ┌──────────────────┐
              │ CNPTeacherGuide  │  ← 1 per grade × subject
              │ pdf_file         │
              │ subject/grade    │
              └────────┬─────────┘
                       │
          ┌────────────┼────────────────────────┐
          │ (current)  │                        │ (target)
          │            ▼                        ▼
          │  ┌─────────────────┐     ┌────────────────────┐
          │  │ Advisor selects │     │ Chunk + Embed      │
          │  │ PDF for vault   │     │ → Vector Store     │
          │  │ AI generation   │     │ → RAG retrieval    │
          │  └────────┬────────┘     └────────────────────┘
          │           │
 ┌────────┼───────────┼─────────────────────────────────────┐
 │        │           │                                     │
 │  ┌─────┴─────┐     │     ┌─────────────┐  ┌───────────┐ │
 │  │  TEACHER  │     │     │   ADVISOR   │  │ AI SERVICE│ │
 │  │           │     │     │             │  │           │ │
 │  │ Path 1: F─┼──┐  │     │ Path 5: PDF─┼──┤ generate_ │ │
 │  │ Path 2: C─┼──┤  │     │ Path 6: PDF─┼──┤ lesson()  │ │
 │  │ Path 3: C─┼┐ │  │     │ Manual ─────┼──┤ generate_ │ │
 │  │ Path 4: V─┼┤ │  │     │ Import ─────┼──┤ yearly()  │ │
 │  └───────────┘│ │  │     └─────────────┘  └─────┬─────┘ │
 │               │ │  │                             │       │
 │               │ │  └─────────────────────────────┘       │
 │               │ │                │                       │
 │               │ │                ▼                       │
 │               │ │  ┌───────────────────┐                 │
 │               │ │  │ VaultLessonPlan   │◄────────────────┘
 │               │ │  │ source_type:      │  (Paths 5, 6)
 │               │ │  │  manual/ai_yearly │
 │               │ │  │  /ai_single/      │
 │               │ │  │  imported          │
 │               │ │  └───────┬───────────┘
 │               │ │          │ use_plan / generate_lesson
 │               │ │          ▼
 │               │ └──►┌───────────────┐
 │               │     │    Lesson      │◄──────────────────
 │               └────►│ (teacher's    │  (Paths 1, 2)
 │                     │  personal)    │
 │                     │ vault_source? │ ← FK to VaultPlan
 │                     └───────┬───────┘
 │                             │ generate-test
 │                             ▼
 │                     ┌───────────────┐
 │                     │  Test / QATest│ → Submissions → Portfolio
 │                     └───────────────┘
 └──────────────────────────────────────────────────────────┘`}</pre>
        </div>
      </Section>

      <Section title="Generation Form (Lessons Tab UI)">
        <div style={{
          border: `2px solid ${NAVY}`, borderRadius: 3, overflow: "hidden", maxWidth: 500,
        }}>
          <div style={{
            background: NAVY, color: WHITE, padding: "8px 12px",
            fontFamily: "'Courier New', monospace", fontSize: 12, fontWeight: 700,
          }}>✨ Generate Lesson</div>
          <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { label: "Title", hint: "optional — defaults to 'AI Generated: {prompt[:50]}'", type: "text" },
              { label: "Subject", hint: "restricted to teacher's assigned subjects", type: "select" },
              { label: "Grade Level", hint: "restricted to teacher's assigned grades", type: "select" },
              { label: "Prompt", hint: "describe what the lesson should cover", type: "textarea" },
            ].map(f => (
              <div key={f.label}>
                <div style={{ fontSize: 10, fontWeight: 600, color: NAVY, marginBottom: 2 }}>{f.label}</div>
                <div style={{
                  border: `1px solid ${BORDER}`, borderRadius: 2,
                  padding: f.type === "textarea" ? "8px" : "6px 8px",
                  height: f.type === "textarea" ? 50 : "auto",
                  fontSize: 10, color: "#999", background: "#FAFAFA",
                  fontFamily: "'Courier New', monospace",
                }}>{f.hint}</div>
              </div>
            ))}
            <div style={{
              background: BLUE, color: WHITE, padding: "8px 16px", borderRadius: 2,
              textAlign: "center", fontWeight: 700, fontSize: 11,
              fontFamily: "'Courier New', monospace",
            }}>✨ Generate</div>
            <div style={{ fontSize: 9, color: RED, fontFamily: "'Courier New', monospace" }}>
              Disabled if: prompt empty | no subject | no TeacherGradeAssignment
            </div>
          </div>
        </div>
      </Section>

      <Section title="AI Prompt Templates">
        <div style={{ marginBottom: 8 }}>
          <button
            onClick={() => setShowPrompts(!showPrompts)}
            style={{
              background: showPrompts ? NAVY : WHITE, color: showPrompts ? WHITE : NAVY,
              border: `1px solid ${NAVY}`, borderRadius: 2, padding: "4px 12px",
              fontSize: 10, fontFamily: "'Courier New', monospace", cursor: "pointer",
            }}
          >{showPrompts ? "Hide Prompt Templates" : "Show Prompt Templates (5)"}</button>
        </div>
        {showPrompts && (
          <Grid cols={1} gap={8}>
            <PromptBlock label="1. Direct Lesson Generation (Paths 1 & 2)">
{`You are an expert educational content creator.
Generate a comprehensive lesson based on:
  Subject: [subject]  |  Grade Level: [grade]

[teacher's prompt]

Structure: 1. Clear title  2. Learning objectives
3. Detailed content  4. Examples  5. Practice questions
→ Age-appropriate vocabulary and difficulty.`}
            </PromptBlock>
            <PromptBlock label="2. Vault AI-Enhanced (Path 4)">
{`Based on the following vault lesson plan, generate
a customized, detailed lesson for teaching.

VAULT PLAN: [title] | [subject] | [grade]
OBJECTIVES: [objectives JSON array]
CONTENT: [full content]
MATERIALS: [materials]  |  DURATION: [minutes]
GRAMMAR / VOCABULARY / LIFE_SKILLS (if language subj)
TEACHER'S CUSTOM INSTRUCTIONS: [custom_instructions]

Generate: expanded content, examples, activities,
step-by-step teaching instructions, assessment Qs.`}
            </PromptBlock>
            <PromptBlock label="3. Yearly Breakdown from PDF (Path 5)">
{`Analyze the attached PDF curriculum document
for [Subject] - [Grade Level].
[custom_instructions if provided]

Generate 20-30 lesson plans. Return as JSON array:
[{ title, description, content, objectives[],
   materials_needed[], duration_minutes, tags[],
   grammar[], vocabulary[], life_skills_and_values[] }]

Language subjects: include grammar + vocabulary.
Others: empty arrays for those fields.`}
            </PromptBlock>
            <PromptBlock label="4. Single Plan from PDF (Path 6)">
{`Using the attached teacher's guide PDF, create
a detailed lesson plan for [Subject] - [Grade].
Topic: [custom_text]

Return as JSON object:
{ title, description, content, objectives[],
  materials_needed[], duration_minutes, tags[],
  grammar[], vocabulary[], life_skills_and_values[] }

Make it classroom-ready. Align with teacher's guide.`}
            </PromptBlock>
            <PromptBlock label="5. Chatbot FUNCTION_CALL Format">
{`FUNCTION_CALL: create_lesson_plan
{
  "title": "Introduction to Fractions",
  "subject": "math",
  "grade_level": "3",
  "prompt": "Teach 3rd grade students about fractions,
    covering: parts of a whole, numerators and
    denominators, visual representations, practice"
}`}
            </PromptBlock>
          </Grid>
        )}
      </Section>

      <Section title="Output Structure">
        <Grid cols={2} gap={10}>
          <Box title="Lesson Output (Plain Text)" color={BLUE} stereotype="stored in Lesson.content">
            <div style={{ fontSize: 10, lineHeight: 1.6 }}>
              <div style={{ fontWeight: 700 }}>1. Title</div>
              <div style={{ fontWeight: 700 }}>2. Learning Objectives</div>
              <div style={{ paddingLeft: 12, color: "#666" }}>- Appropriate for grade level</div>
              <div style={{ fontWeight: 700 }}>3. Detailed Content Explanation</div>
              <div style={{ paddingLeft: 12, color: "#666" }}>- Tailored to subject + grade</div>
              <div style={{ fontWeight: 700 }}>4. Examples</div>
              <div style={{ fontWeight: 700 }}>5. Practice Questions / Activities</div>
              <div style={{ paddingLeft: 12, color: "#666" }}>- Age-appropriate difficulty</div>
            </div>
          </Box>
          <Box title="VaultLessonPlan Output (JSON)" color={GOLD} stereotype="stored in model fields">
            <div style={{ fontSize: 10, lineHeight: 1.6 }}>
              <div><span style={{ color: PURPLE }}>title:</span> str</div>
              <div><span style={{ color: PURPLE }}>description:</span> str (2-3 sentences)</div>
              <div><span style={{ color: PURPLE }}>content:</span> full lesson plan text</div>
              <div><span style={{ color: PURPLE }}>objectives:</span> ["obj1", "obj2", ...]</div>
              <div><span style={{ color: PURPLE }}>materials_needed:</span> ["mat1", ...]</div>
              <div><span style={{ color: PURPLE }}>duration_minutes:</span> int (e.g. 45)</div>
              <div><span style={{ color: PURPLE }}>tags:</span> ["tag1", "tag2", ...]</div>
              <div style={{ borderTop: `1px dashed ${BORDER}`, marginTop: 4, paddingTop: 4 }}>
                <div style={{ color: TEAL, fontSize: 9, fontWeight: 700 }}>Language subjects only:</div>
                <div><span style={{ color: PURPLE }}>grammar:</span> ["point1", ...]</div>
                <div><span style={{ color: PURPLE }}>vocabulary:</span> ["word1", ...]</div>
                <div><span style={{ color: PURPLE }}>life_skills_and_values:</span> ["skill1", ...]</div>
              </div>
            </div>
          </Box>
        </Grid>
      </Section>

      <Section title="Key Design Facts">
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6,
          fontFamily: "'Courier New', monospace", fontSize: 10,
        }}>
          {[
            { fact: "All 3 teacher paths call the same AIService.generate_lesson()", color: PURPLE },
            { fact: "Language subjects (EN/FR/AR) get extra: grammar, vocabulary, life_skills", color: TEAL },
            { fact: "vault_source FK tracks provenance from VaultLessonPlan → Lesson", color: GOLD },
            { fact: "source_type tracks origin: manual / ai_yearly / ai_single / imported", color: ORANGE },
            { fact: "PDF multimodal input: advisors use CNP-approved guide PDFs for AI generation", color: RED },
            { fact: "CNPTeacherGuide is the single source of truth for curriculum PDFs (uploaded by CNP agents, approved, then used by advisors + RAG)", color: "#666" },
            { fact: "No curriculum database — knowledge comes from CNP guide PDFs + AI training data", color: NAVY },
            { fact: "TeacherGradeAssignment gates what subjects a teacher can generate for", color: BLUE },
            { fact: "scheduled_date integrates lessons into the teaching timeline", color: GREEN },
            { fact: "Gemini API = stopgap. Target = local fine-tuned model + RAG pipeline", color: ORANGE },
            { fact: "YearlyBreakdown status tracks: pending → processing → completed / failed", color: INDIGO },
          ].map((f, i) => (
            <div key={i} style={{
              background: `${f.color}08`, border: `1px solid ${f.color}25`,
              padding: "6px 10px", borderRadius: 2, lineHeight: 1.5,
            }}>
              <span style={{ color: f.color, fontWeight: 700 }}>{i + 1}.</span> {f.fact}
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

const ServicesView = () => (
  <div>
    <Section title="AI Engine (core/ai_service.py)">
      <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
        <Box title="AIService" color={PURPLE} stereotype="singleton" width={280}>
          <div style={{ borderBottom: `1px dashed ${BORDER}`, paddingBottom: 4, marginBottom: 4, fontWeight: 700 }}>Content Generation</div>
          <div>+ generate_lesson(prompt, subj, grade)</div>
          <div>+ generate_test_questions(content, n)</div>
          <div>+ generate_qa_questions(content, n)</div>
          <div style={{ borderBottom: `1px dashed ${BORDER}`, paddingBottom: 4, marginBottom: 4, marginTop: 4, fontWeight: 700 }}>Grading & Analysis</div>
          <div>+ grade_qa_submission(q, ans)</div>
          <div>+ analyze_student_weaknesses(q, ans, name)</div>
          <div style={{ borderBottom: `1px dashed ${BORDER}`, paddingBottom: 4, marginBottom: 4, marginTop: 4, fontWeight: 700 }}>Vault Generation</div>
          <div>+ generate_yearly_breakdown(pdf, ...)</div>
          <div>+ generate_single_lesson_plan(...)</div>
          <div>+ generate_vault_mcq_exercise(...)</div>
          <div>+ generate_vault_qa_exercise(...)</div>
        </Box>
        <Box title="GeminiTeachingAssistant" color={PINK} stereotype="agentic chatbot" width={280}>
          <div style={{ fontSize: 10, color: "#666", marginBottom: 4 }}>Per-user stateful. Parses FUNCTION_CALL from LLM output → dispatches to Python → injects results back.</div>
          <div style={{ borderBottom: `1px dashed ${BORDER}`, paddingBottom: 4, marginBottom: 4, fontWeight: 700 }}>Available Functions</div>
          <div>+ create_lesson → Lesson model</div>
          <div>+ list_lessons → DB query</div>
          <div>+ generate_quiz → PersonalizedTest/student</div>
          <div>+ analyze_student_performance → reports</div>
          <div style={{ borderBottom: `1px dashed ${BORDER}`, paddingBottom: 4, marginBottom: 4, marginTop: 4, fontWeight: 700 }}>Difficulty Mapping</div>
          <div style={{ fontSize: 9 }}>{"<"}40% → easy | 40-60% → medium</div>
          <div style={{ fontSize: 9 }}>60-80% → medium-hard | {">"}80% → hard</div>
        </Box>
      </div>
    </Section>

    <Section title="Service Groups (Layer 3 — 200+ endpoints)">
      <Grid cols={3} gap={6}>
        {[
          { name: "Core CRUD", color: BLUE, endpoints: ["/api/schools/", "/api/users/ + 5 custom", "/api/relationships/ + 6 custom", "/api/advisor-reviews/ + 3 custom"] },
          { name: "Content", color: PURPLE, endpoints: ["/api/lessons/ + generate, gen-test", "/api/tests/ + 10 custom actions", "/api/qa-tests/ + generate", "/api/qa-submissions/ + AI grading", "/api/portfolios/ + stats, gamification", "/api/teaching-plans/"] },
          { name: "Vault", color: GOLD, endpoints: ["/api/vault-lesson-plans/ + 10 custom", "/api/vault-usage/", "/api/vault-comments/", "/api/vault-exercises/ + AI gen", "/api/vault-materials/"] },
          { name: "Attendance", color: INDIGO, endpoints: ["/api/teacher-attendance/ + 7 custom", "/api/student-attendance/ + bulk", "/api/attendance-summaries/"] },
          { name: "Inspection", color: RED, endpoints: ["/api/inspection/inspector-dashboard/", "/api/inspection/gpi-dashboard/", "/api/inspection/complaints/", "/api/inspection/visits/", "/api/inspection/reports/", "/api/inspection/monthly-reports/", "/api/inspection/rating-history/"] },
          { name: "Delegation & Advisor", color: TEAL, endpoints: ["/api/delegation-teachers/", "/api/teacher-advisor-assignments/", "/api/teacher-inspections/", "/api/delegation-dashboard/", "/api/advisor-dashboard/"] },
          { name: "Support", color: "#666", endpoints: ["/api/notifications/ + 6 custom", "/api/secretary/ (4 ViewSets)", "/api/cnp-teacher-guides/", "/api/teacher-grade-assignments/", "/api/teacher-timetables/", "/api/teacher-analytics/"] },
          { name: "Forum", color: TEAL, endpoints: ["/api/forum/categories/", "/api/forum/topics/ + like,bookmark", "/api/forum/replies/ + mark_solution", "/api/forum/tags/, notifications, bookmarks"] },
          { name: "Chat & Parent", color: GREEN, endpoints: ["/api/group-chats/", "/api/chat-messages/", "/api/parent-students/", "/api/parent-dashboard/", "/api/parent-teacher-chats/", "/api/chatbot/conversations/"] },
          { name: "Analytics", color: ORANGE, endpoints: ["/api/minister-analytics/", "/api/analytics/hr-*/ (5 endpoints)", "/api/career-plans/ (4 endpoints)", "/api/administrator/ (20+ actions)", "/api/regional-education-search/"] },
          { name: "Inspector Assignments", color: RED, endpoints: ["/api/inspector-assignments/ + 7 custom"] },
          { name: "Delegation Extended", color: BLUE, endpoints: ["/api/delegation-advisors/", "/api/inspection-reviews/", "/api/advisor-inspections/"] },
        ].map(g => (
          <Box key={g.name} title={g.name} color={g.color} stereotype="service group" compact>
            {g.endpoints.map((e, i) => (
              <div key={i} style={{ fontSize: 9, padding: "1px 0", color: TEXT }}>{e}</div>
            ))}
          </Box>
        ))}
      </Grid>
    </Section>
  </div>
);

const UIView = () => (
  <div>
    <Section title="Dashboard Map (13 Roles → 13 Dashboards)">
      <Grid cols={3} gap={8}>
        {[
          { role: "teacher", path: "/teacher", color: BLUE, features: "Richest. Arabic sub-routes (25 pages). Grades, lessons, tests, attendance, notebook, parent chat. Print-ready outputs." },
          { role: "student", path: "/student", color: GREEN, features: "Lessons, MCQ/QA tests (fullscreen QA), Portfolio + radar chart, Notebook. AI gated by parent opt-in." },
          { role: "parent", path: "/parent", color: PINK, features: "Child-focused. Grades, homework, attendance. AI opt-out toggle PROMINENT. Teacher messaging." },
          { role: "minister", path: "/minister", color: NAVY, features: "National KPIs. Governorate map (24 regions). Stats table. 8 tabs incl. User Mgmt, Career Plans, Inspector Assignment." },
          { role: "admin", path: "/admin", color: RED, features: "School CRUD + 6000-school map. User CRUD. Teacher/advisor analytics. National KPIs. CSV exports." },
          { role: "inspector", path: "/inspector", color: INDIGO, features: "Stats, visits, reports (with GPI status), monthly reports. Region map. Sub-pages for CRUD." },
          { role: "gpi", path: "/gpi", color: PURPLE, features: "Approve/reject reports. Monthly reports. Inspector list. National map." },
          { role: "delegation", path: "/delegation", color: TEAL, features: "Teacher metrics. Advisor assignments. Inspection scheduling. Area map." },
          { role: "director", path: "/director", color: ORANGE, features: "Teacher-grade-subject assignments. Timetable. Room booking. Announcements." },
          { role: "advisor", path: "/advisor", color: GOLD, features: "Chapter notifications. Attendance verification. Vault management + AI generation." },
          { role: "cnp", path: "/cnp", color: "#666", features: "PDF upload. Guide approval/archive. Stats." },
          { role: "secretary", path: "/secretary", color: "#888", features: "4 tabs: Tasks, Meetings, Decisions, Documents. All CRUD." },
          { role: "gdhr", path: "/gdhr", color: "#555", features: "HR overview. Demographics. Regional performance." },
        ].map(d => (
          <div key={d.role} style={{
            border: `2px solid ${d.color}`, borderRadius: 3, overflow: "hidden",
          }}>
            <div style={{
              background: d.color, color: WHITE, padding: "4px 8px",
              fontFamily: "'Courier New', monospace", fontSize: 11, fontWeight: 700,
              display: "flex", justifyContent: "space-between",
            }}>
              <span>{d.role}</span>
              <span style={{ opacity: 0.8, fontSize: 10 }}>{d.path}</span>
            </div>
            <div style={{ padding: "6px 8px", fontSize: 10, lineHeight: 1.5 }}>{d.features}</div>
          </div>
        ))}
      </Grid>
    </Section>

    <Section title="Teacher Arabic Route Map (25 Routes)">
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4,
        fontFamily: "'Courier New', monospace", fontSize: 9,
      }}>
        {[
          "/ → Dashboard home", "/الأعداد → Grades", "/الأعداد/التصرف → Entry", "/الأعداد/ملاحظات → Notes",
          "/السلوك → Behavior", "/التلاميذ → Students", "/التلاميذ/قائمة → List", "/التلاميذ/معطيات → Profiles",
          "/التلاميذ/طبي → Medical", "/التلاميذ/عقوبات → Discipline", "/التلاميذ/إضافي → Extra", "/التلاميذ/صور → Photos",
          "/دفتر-الإعداد → Planner", "/الواجبات → Homework", "/الإدارة → Admin", "/الإدارة/حجز-قاعة → Rooms",
          "/الإدارة/الأوقات → Timetable", "/الإدارة/مناشير → Circulars", "/الإدارة/المدرسة → School", "/الإدارة/روزنامة → Calendar",
          "/الإدارة/الفروض → Exams", "/المساعد → AI Asst", "/المساعد/سجل → AI Log", "/التكوين → Training", "/الإعدادات → Settings",
        ].map(r => (
          <div key={r} style={{
            background: `${NAVY}08`, padding: "3px 6px", borderRadius: 2,
            border: `1px solid ${NAVY}20`, direction: "ltr",
          }}>{r}</div>
        ))}
      </div>
    </Section>

    <Section title="Map Components">
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {[
          { name: "SchoolMapView", scope: "6000+ schools, clustered", role: "Admin" },
          { name: "GovernorateMapView", scope: "24 governorates, density", role: "Minister" },
          { name: "InspectorMapView", scope: "Assigned region", role: "Inspector" },
          { name: "GPIMapView", scope: "National", role: "GPI" },
          { name: "DelegatorMapView", scope: "Delegation area", role: "Delegation" },
        ].map(m => (
          <div key={m.name} style={{
            border: `1px solid ${TEAL}`, borderRadius: 2, padding: "6px 10px",
            fontFamily: "'Courier New', monospace", fontSize: 10,
          }}>
            <div style={{ fontWeight: 700, color: TEAL }}>{m.name}</div>
            <div>{m.scope} → {m.role}</div>
          </div>
        ))}
        <div style={{ fontSize: 10, color: "#666", alignSelf: "center" }}>All: Tunisia center (36.807°N, 10.126°E)</div>
      </div>
    </Section>
  </div>
);

const CrossCuttingView = () => (
  <div>
    <Section title="Cross-Cutting Concerns (Span All Layers)">
      <Grid cols={2} gap={12}>
        <Box title="CC-1: Institutional Identity" color={NAVY} stereotype="constraint">
          <div>Palette: Navy #1B2A4A + Gold #C5A55A</div>
          <div>Corners: 4px max. No pills.</div>
          <div>Typography: Arabic serif headings</div>
          <div>Layout: Document-style, ministry reports</div>
          <div>No "AI-powered!" badges. No startup vibes.</div>
          <div style={{ color: GOLD, marginTop: 4, fontWeight: 700 }}>Trust: Ministry crest, formal Arabic</div>
        </Box>
        <Box title="CC-2: Bilingual i18n / RTL" color={GREEN} stereotype="constraint">
          <div>Arabic = PRIMARY. English = secondary.</div>
          <div>dir="rtl" on root when AR selected.</div>
          <div>useLanguage() → t() + isRTL</div>
          <div>Arabic route slugs supported.</div>
          <div>Dates, forms, toasts — all bilingual.</div>
        </Box>
        <Box title="CC-3: Print Readiness" color={BLUE} stereotype="constraint">
          <div>@media print on every table/form.</div>
          <div>School header on all printouts.</div>
          <div>Outputs: كشف الأعداد, دفتر إعداد الدروس,</div>
          <div>attendance sheets, remedy plans.</div>
          <div style={{ color: RED, marginTop: 4, fontWeight: 700 }}>The real product = the paper for the inspector</div>
        </Box>
        <Box title="CC-4: AI Framing" color={PURPLE} stereotype="constraint">
          <div>AI = "مساعدك" (your assistant). NEVER "AI".</div>
          <div>Log = سجل المساعدة (Assistance Log).</div>
          <div>Suggestions: "مساعدك يقترح"</div>
          <div>Teacher = always the authority.</div>
          <div>Student AI insights gated by parent opt-in.</div>
        </Box>
      </Grid>
    </Section>

    <Section title="The Manal Test (Every Page Must Pass)">
      <div style={{
        background: "#FEF9E7", border: `2px solid ${GOLD}`, borderRadius: 4,
        padding: 16, fontFamily: "'Courier New', monospace",
      }}>
        <div style={{ fontWeight: 700, color: NAVY, fontSize: 13, marginBottom: 8 }}>
          أستاذة منال — Teacher, 48, Mahdia
        </div>
        <div style={{ fontSize: 11, lineHeight: 2 }}>
          <div>1. ✓ Can she understand this page in <b>3 seconds</b>?</div>
          <div>2. ✓ Does it use terms from the <b>2008 paper system</b>?</div>
          <div>3. ✓ Can she <b>print</b> something useful for an inspector?</div>
          <div>4. ✓ Does AI feel like a <b>helpful colleague</b>, not a judge?</div>
          <div>5. ✓ Would she feel <b>proud</b> — not exposed — if an inspector watches?</div>
        </div>
      </div>
    </Section>

    <Section title="Personas">
      <Grid cols={3}>
        <Box title="أستاذة منال" color={NAVY} stereotype="teacher, 48">
          <div>Skeptical veteran. Paper grade books.</div>
          <div>Not anti-tech — anti-feeling-stupid.</div>
          <div>Wants: less paperwork, student success.</div>
        </Box>
        <Box title="المدير عماد" color={TEAL} stereotype="principal, 52">
          <div>School-level oversight.</div>
          <div>Trusts institutional tools.</div>
          <div>Not flashy apps.</div>
        </Box>
        <Box title="ولية أمر سارة" color={PINK} stereotype="parent, 38">
          <div>Wants child safety.</div>
          <div>Simple, warm, safe interface.</div>
          <div>AI opt-in gate prominent.</div>
        </Box>
      </Grid>
    </Section>

    <Section title="Gamification (Portfolio)">
      <div style={{
        display: "flex", gap: 12, fontFamily: "'Courier New', monospace", fontSize: 11,
      }}>
        <div style={{ background: `${GOLD}15`, padding: 8, borderRadius: 3, border: `1px solid ${GOLD}40` }}>
          <b>XP</b>: 10 base + score × 0.4 per test
        </div>
        <div style={{ background: `${GREEN}15`, padding: 8, borderRadius: 3, border: `1px solid ${GREEN}40` }}>
          <b>Levels</b>: every 200 XP
        </div>
        <div style={{ background: `${BLUE}15`, padding: 8, borderRadius: 3, border: `1px solid ${BLUE}40` }}>
          <b>Streaks</b>: weekly chain
        </div>
      </div>
    </Section>

    <Section title="Seed Data Scripts">
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2px 12px",
        fontFamily: "'Courier New', monospace", fontSize: 10, lineHeight: 1.8,
      }}>
        {[
          ["load_schools_data.py", "6000+ schools from CSV"],
          ["populate_inspection_regions.py", "Tunisian governorates → Region"],
          ["create_admin_account.py", "Admin user + test school"],
          ["create_test_users.py", "1 user per role"],
          ["create_inspection_test_users.py", "Inspector + GPI + regions"],
          ["create_inspection_demo_data.py", "Visits, reports, complaints"],
          ["create_parent_test_data.py", "Parent + student + teacher + chat"],
          ["create_director_test_data.py", "Director + grade assignments"],
          ["create_secretary_mock_data.py", "Tasks, meetings, decisions"],
          ["seed_demo.sql", "3 demo schools (incl. Manal's)"],
        ].map(([script, desc]) => (
          <>
            <span style={{ fontWeight: 700, color: NAVY }}>{script}</span>
            <span style={{ color: "#666" }}>{desc}</span>
          </>
        ))}
      </div>
    </Section>
  </div>
);

// ─── Main App ───

export default function App() {
  const [activeTab, setActiveTab] = useState("layers");

  const renderTab = useCallback(() => {
    switch (activeTab) {
      case "layers": return <LayersView />;
      case "identity": return <IdentityView />;
      case "content": return <ContentView />;
      case "inspection": return <InspectionView />;
      case "comms": return <CommsView />;
      case "vault": return <VaultView />;
      case "lessonplan": return <LessonPlanView />;
      case "services": return <ServicesView />;
      case "ui": return <UIView />;
      case "cross": return <CrossCuttingView />;
      default: return null;
    }
  }, [activeTab]);

  return (
    <div style={{ background: LIGHT, minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <div style={{
        background: NAVY, color: WHITE, padding: "16px 24px",
        fontFamily: "'Courier New', monospace",
      }}>
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 2 }}>
          منصة الشعب — SYSTEM ARCHITECTURE
        </div>
        <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>
          Native Learn Nexus · UML Schema · 62+ Models · 200+ Endpoints · 13 Roles · 5 Layers · 6 AI Generation Paths
        </div>
      </div>

      <div style={{
        display: "flex", gap: 2, padding: "8px 24px", background: WHITE,
        borderBottom: `2px solid ${NAVY}`, overflowX: "auto",
      }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              padding: "6px 14px",
              border: "none",
              background: activeTab === t.id ? NAVY : "transparent",
              color: activeTab === t.id ? WHITE : NAVY,
              fontWeight: activeTab === t.id ? 700 : 400,
              fontSize: 11,
              fontFamily: "'Courier New', monospace",
              cursor: "pointer",
              borderRadius: "3px 3px 0 0",
              whiteSpace: "nowrap",
              transition: "all 0.15s",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 24px", maxWidth: 1200, margin: "0 auto" }}>
        {renderTab()}
      </div>

      <div style={{
        background: NAVY, color: `${WHITE}80`, padding: "12px 24px",
        fontFamily: "'Courier New', monospace", fontSize: 10, textAlign: "center",
      }}>
        Build Order: L0 Foundation → L1 Data → L2 Access → L3 Service → L4 UI → Seed → Polish
      </div>
    </div>
  );
}
