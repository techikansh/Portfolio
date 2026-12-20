/**
 * Line-art schematics used as project covers until real videos/screenshots exist.
 * All drawn on an 800 × 500 canvas, coloured only with the site tokens.
 */

import type { IllustrationName as Name } from "../content";

/** `label` is the accessible description, passed in the page language (see i18n.ts). */
export default function Illustration({ name, label }: { name: Name; label: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label={label}
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="800" height="500" className="fill-paper-2" />
      {name === "agents" && <Agents />}
      {name === "pipeline" && <Pipeline />}
      {name === "kanban" && <Kanban />}
      {name === "chat" && <Chat />}
      {name === "realestate" && <RealEstate />}
      {name === "api" && <Api />}
    </svg>
  );
}

function Dots({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" className="fill-rule" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill={`url(#${id})`} />
    </>
  );
}

function TopBar({ left, right }: { left: string; right: string }) {
  return (
    <g>
      <text x="40" y="36" className="fill-ink font-sans" fontSize="16" fontWeight="600">
        {left}
      </text>
      <text x="760" y="36" textAnchor="end" className="fill-muted font-mono" fontSize="11" letterSpacing="0.6">
        {right}
      </text>
      <line x1="40" x2="760" y1="52" y2="52" className="stroke-ink" strokeWidth="1.25" />
    </g>
  );
}

/** Small arrowhead pointing in a direction, tip at (x, y). */
function Head({ x, y, dir }: { x: number; y: number; dir: "down" | "right" }) {
  const d = dir === "down" ? `M${x - 4} ${y - 6} L${x} ${y} L${x + 4} ${y - 6}` : `M${x - 6} ${y - 4} L${x} ${y} L${x - 6} ${y + 4}`;
  return <path d={d} className="fill-none stroke-ink" strokeWidth="1.25" strokeLinejoin="round" />;
}

/* ---------------------------------------------------------------- Agents */

function Agents() {
  const agents = [
    { name: "Requirements", out: "→ RefinedRequirements" },
    { name: "Test generation", out: "→ GeneratedTests" },
    { name: "Gap analysis", out: "→ GapAnalysis" },
  ];
  const ay = (i: number) => 80 + i * 124; // agent top
  const cy = (i: number) => ay(i) + 87; // checkpoint centre
  const state: [string, string, string][] = [
    ["ticket", "✓", "fill-ink"],
    ["requirements", "✓ approved", "fill-ink"],
    ["tests", "● in review", "fill-accent-ink"],
    ["gaps", "—", "fill-muted"],
  ];
  const cases = [
    ["TC-01 · AC-1", "Export button is visible", true],
    ["TC-02 · AC-2", "CSV contains all columns", true],
    ["TC-03 · AC-3", "Empty list → header only", false],
  ] as const;

  return (
    <g>
      <Dots id="dots-agents" />
      <TopBar left="AI-Tracer" right="LANGGRAPH · THREAD KAN-5" />

      {/* Jira ticket in */}
      <rect x="40" y="76" width="190" height="122" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="54" y="98" className="fill-muted font-mono" fontSize="10">
        KAN-5
      </text>
      <rect x="172" y="87" width="44" height="15" className="fill-none stroke-ink" strokeWidth="1" />
      <text x="194" y="98" textAnchor="middle" className="fill-ink font-mono" fontSize="8.5" letterSpacing="0.5">
        STORY
      </text>
      <text x="54" y="124" className="fill-ink font-sans" fontSize="15" fontWeight="600">
        Export orders as CSV
      </text>
      <rect x="54" y="137" width="150" height="5" className="fill-paper-3" />
      <rect x="54" y="149" width="110" height="5" className="fill-paper-3" />
      <line x1="40" x2="230" y1="166" y2="166" className="stroke-rule" />
      <text x="54" y="185" className="fill-accent-ink font-mono" fontSize="9.5" fontWeight="700" letterSpacing="0.6">
        VIA ATLASSIAN MCP
      </text>
      <line x1="230" x2="289" y1="100" y2="100" className="stroke-ink" strokeWidth="1.25" />
      <Head x={289} y={100} dir="right" />

      {/* Shared state */}
      <rect x="40" y="250" width="190" height="226" className="fill-paper stroke-ink" strokeWidth="1.25" fillOpacity="0.6" />
      <text x="54" y="272" className="fill-muted font-mono" fontSize="9.5" letterSpacing="0.8">
        SHARED STATE
      </text>
      <line x1="40" x2="230" y1="284" y2="284" className="stroke-rule" />
      {state.map(([k, v, cls], i) => (
        <g key={k}>
          <text x="54" y={310 + i * 30} className="fill-ink font-mono" fontSize="11">
            {k}
          </text>
          <text x="216" y={310 + i * 30} textAnchor="end" className={`${cls} font-mono`} fontSize="10">
            {v}
          </text>
        </g>
      ))}
      <line x1="40" x2="230" y1="434" y2="434" className="stroke-rule" />
      <text x="54" y="458" className="fill-muted font-mono" fontSize="9">
        checkpointer: InMemorySaver
      </text>

      {/* Agents and human checkpoints */}
      {agents.map((a, i) => {
        const y = ay(i);
        const c = cy(i);
        const nextTop = i < agents.length - 1 ? ay(i + 1) : 448;
        return (
          <g key={a.name}>
            <rect x="290" y={y} width="200" height="54" className="fill-paper stroke-ink" strokeWidth="1.25" />
            <text x="304" y={y + 17} className="fill-muted font-mono" fontSize="9" letterSpacing="0.6">
              AGENT {String(i + 1).padStart(2, "0")}
            </text>
            <rect x="452" y={y + 7} width="26" height="14" className="fill-none stroke-ink" strokeWidth="1" />
            <text x="465" y={y + 17} textAnchor="middle" className="fill-ink font-mono" fontSize="8">
              LLM
            </text>
            <text x="304" y={y + 34} className="fill-ink font-sans" fontSize="15" fontWeight="600">
              {a.name}
            </text>
            <text x="304" y={y + 47} className="fill-muted font-mono" fontSize="9">
              {a.out}
            </text>

            <line x1="390" x2="390" y1={y + 54} y2={c - 16} className="stroke-ink" strokeWidth="1.25" />
            <Head x={390} y={c - 16} dir="down" />

            {i === 1 && <circle cx="390" cy={c} r="15" className="ill-ripple fill-none stroke-accent" strokeWidth="2" />}
            <path d={`M390 ${c - 15} L405 ${c} L390 ${c + 15} L375 ${c} Z`} className="fill-accent stroke-ink" strokeWidth="1.25" />
            <rect x="385.5" y={c - 5} width="2.5" height="10" className="fill-on-accent" />
            <rect x="392" y={c - 5} width="2.5" height="10" className="fill-on-accent" />

            <line x1="390" x2="390" y1={c + 15} y2={nextTop - 1} className="stroke-ink" strokeWidth="1.25" />
            <Head x={390} y={nextTop - 1} dir="down" />

            {/* revise loop back into the same agent */}
            {i < 2 && (
              <>
                <path
                  d={`M375 ${c} H270 V${y + 40} H288`}
                  className="fill-none stroke-ink"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
                <Head x={289} y={y + 40} dir="right" />
                <text x="300" y={c - 6} className="fill-muted font-mono" fontSize="9">
                  revise
                </text>
              </>
            )}
            {i === 0 && (
              <text x="414" y={c + 3} className="fill-muted font-mono" fontSize="9">
                human review
              </text>
            )}
            {i === 2 && (
              <>
                <path
                  d={`M375 ${c} H252 V${ay(0) + 48} H288`}
                  className="fill-none stroke-ink"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                  strokeLinejoin="round"
                />
                <Head x={289} y={ay(0) + 48} dir="right" />
                <text x="292" y={c - 6} className="fill-muted font-mono" fontSize="9">
                  gap → redo
                </text>
                <text x="414" y={c + 3} className="fill-muted font-mono" fontSize="9">
                  review gaps
                </text>
              </>
            )}
          </g>
        );
      })}

      <rect x="310" y="448" width="160" height="28" className="fill-panel" />
      <text x="390" y="466" textAnchor="middle" className="fill-on-panel font-mono" fontSize="9.5" letterSpacing="0.6">
        FINAL APPROVAL → JIRA
      </text>

      {/* interrupt() → human review panel */}
      <line x1="406" x2="534" y1={cy(1)} y2={cy(1)} className="stroke-ink" strokeWidth="1" strokeDasharray="4 3" />
      <Head x={535} y={cy(1)} dir="right" />
      <text x="420" y={cy(1) - 7} className="fill-ink font-mono" fontSize="9.5">
        interrupt()
      </text>

      <rect x="543" y="83" width="224" height="400" className="fill-shadow" />
      <rect x="536" y="76" width="224" height="400" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="550" y="98" className="fill-accent-ink font-mono" fontSize="9.5" fontWeight="700" letterSpacing="0.6">
        PAUSED · YOUR REVIEW
      </text>
      <text x="550" y="124" className="fill-ink font-sans" fontSize="17" fontWeight="600">
        Test cases
      </text>
      <text x="550" y="142" className="fill-muted font-mono" fontSize="9.5">
        3 generated · mapped to ACs
      </text>
      <line x1="536" x2="760" y1="156" y2="156" className="stroke-rule" />
      {cases.map(([id, text, done], i) => {
        const y = 172 + i * 46;
        return (
          <g key={id}>
            <rect x="550" y={y} width="12" height="12" className="fill-paper stroke-ink" strokeWidth="1" />
            {done && <path d={`M552.5 ${y + 6} l3 3 l5 -6`} className="fill-none stroke-ink" strokeWidth="1.5" />}
            <text x="570" y={y + 10} className="fill-muted font-mono" fontSize="9">
              {id}
            </text>
            <text x="570" y={y + 28} className="fill-ink font-sans" fontSize="13">
              {text}
            </text>
          </g>
        );
      })}
      <line x1="536" x2="760" y1="318" y2="318" className="stroke-rule" />
      <text x="550" y="338" className="fill-muted font-mono" fontSize="9" letterSpacing="0.6">
        FEEDBACK
      </text>
      <rect x="550" y="346" width="196" height="56" className="fill-paper-2 stroke-rule" />
      <text x="560" y="368" className="fill-ink font-sans" fontSize="12.5">
        Add a case for umlauts
      </text>
      <text x="560" y="386" className="fill-ink font-sans" fontSize="12.5">
        in customer names
      </text>
      <rect x="669" y="376" width="1.5" height="13" className="ill-blink fill-ink" />
      <rect x="550" y="420" width="72" height="28" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="586" y="438" textAnchor="middle" className="fill-ink font-sans" fontSize="12" fontWeight="600">
        Approve
      </text>
      <rect x="628" y="420" width="60" height="28" className="fill-accent stroke-ink" strokeWidth="1.25" />
      <text x="658" y="438" textAnchor="middle" className="fill-on-accent font-sans" fontSize="12" fontWeight="600">
        Revise
      </text>
      <rect x="694" y="420" width="52" height="28" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="720" y="438" textAnchor="middle" className="fill-ink font-sans" fontSize="12">
        Reject
      </text>
      <text x="550" y="466" className="fill-muted font-mono" fontSize="8.5">
        Command(resume=…)
      </text>
    </g>
  );
}

/* -------------------------------------------------------------- Pipeline */

function Chip({ x, y, w, label, accent = false }: { x: number; y: number; w: number; label: string; accent?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="24"
        className={accent ? "fill-accent stroke-ink" : "fill-paper stroke-ink"}
        strokeWidth="1"
      />
      <text
        x={x + w / 2}
        y={y + 16}
        textAnchor="middle"
        className={`${accent ? "fill-on-accent" : "fill-ink"} font-sans`}
        fontSize="12"
        fontWeight={accent ? 600 : 500}
      >
        {label}
      </text>
    </g>
  );
}

function Pipeline() {
  const steps = [
    { label: "✓ npm ci", w: 74 },
    { label: "✓ npm audit", w: 86 },
    { label: "✓ unit tests", w: 88 },
    { label: "✓ Bruno API", w: 88 },
  ];
  const xs = steps.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 130 : acc[i - 1] + steps[i - 1].w + 10], []);
  const trackEnd = xs[xs.length - 1] + steps[steps.length - 1].w;
  const spark = "494,440 520,432 546,436 572,420 598,428 624,414 650,422 676,404 702,412 728,398 746,404";

  return (
    <g>
      <Dots id="dots-pipeline" />
      <TopBar left="PokéDelivery" right="GITHUB ACTIONS → JENKINS → AZURE" />

      {/* Lane labels and dividers */}
      {[
        ["01 · CI", 92],
        ["02 · CD", 268],
        ["03 · RUN", 396],
      ].map(([l, y]) => (
        <text key={l} x="40" y={y} className="fill-muted font-mono" fontSize="9.5" letterSpacing="0.6">
          {l}
        </text>
      ))}
      <line x1="40" x2="760" y1="230" y2="230" className="stroke-rule" strokeDasharray="4 4" />
      <line x1="40" x2="760" y1="362" y2="362" className="stroke-rule" strokeDasharray="4 4" />

      {/* CI: push fans out to two runners */}
      <circle cx="66" cy="152" r="10" className="fill-ink" />
      <text x="66" y="180" textAnchor="middle" className="fill-ink font-mono" fontSize="9">
        git push
      </text>
      <path d="M76 152 C 102 152, 100 122, 128 122" className="fill-none stroke-ink" strokeWidth="1.25" />
      <path d="M76 152 C 102 152, 100 186, 128 186" className="fill-none stroke-ink" strokeWidth="1.25" />
      <text x="130" y="104" className="fill-muted font-mono" fontSize="9">
        ubuntu-24.04 · x86
      </text>
      <text x="130" y="168" className="fill-muted font-mono" fontSize="9">
        ubuntu-24.04-arm · ARM64
      </text>
      {[110, 174].map((ty) => (
        <g key={ty}>
          {steps.map((s, i) => (
            <g key={s.label}>
              {i > 0 && (
                <line x1={xs[i] - 10} x2={xs[i]} y1={ty + 12} y2={ty + 12} className="stroke-ink" strokeWidth="1" />
              )}
              <Chip x={xs[i]} y={ty} w={s.w} label={s.label} />
            </g>
          ))}
        </g>
      ))}
      <line x1={trackEnd} x2={trackEnd + 10} y1="186" y2="186" className="stroke-ink" strokeWidth="1" />
      <Chip x={trackEnd + 10} y={174} w={104} label="deployment.zip" accent />

      {/* Branch protection */}
      <rect x="632" y="98" width="128" height="100" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="644" y="116" className="fill-muted font-mono" fontSize="9" letterSpacing="0.6">
        MASTER
      </text>
      {["PR only", "1 approval", "CI must pass"].map((t, i) => (
        <text key={t} x="644" y={138 + i * 20} className="fill-ink font-sans" fontSize="12">
          ✓ {t}
        </text>
      ))}

      {/* CD: Jenkins in Docker on a Pi */}
      <rect x="130" y="242" width="630" height="110" className="fill-paper-3 stroke-rule" fillOpacity="0.45" />
      <text x="142" y="260" className="fill-muted font-mono" fontSize="9" letterSpacing="0.6">
        RASPBERRY PI · DOCKER COMPOSE · ARM64
      </text>
      <rect x="142" y="272" width="164" height="68" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="154" y="294" className="fill-ink font-sans" fontSize="14" fontWeight="600">
        Jenkins
      </text>
      <text x="154" y="311" className="fill-muted font-mono" fontSize="9">
        configuration as code
      </text>
      <text x="154" y="327" className="fill-muted font-mono" fontSize="9">
        manager r/o · dev admin
      </text>
      {[272, 310].map((y, i) => (
        <g key={y}>
          <line x1="306" x2="324" y1={y + 15} y2={y + 15} className="stroke-ink" strokeWidth="1" />
          <rect x="324" y={y} width="80" height="30" className="fill-paper stroke-ink" strokeWidth="1" />
          <text x="364" y={y + 19} textAnchor="middle" className="fill-ink font-mono" fontSize="10">
            agent{i + 1}
          </text>
        </g>
      ))}
      <line x1="404" x2="428" y1="306" y2="306" className="stroke-ink" strokeWidth="1.25" />
      <Head x={429} y={306} dir="right" />
      <rect x="430" y="286" width="140" height="40" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="500" y="311" textAnchor="middle" className="fill-ink font-sans" fontSize="12.5" fontWeight="500">
        Download artifact
      </text>
      <line x1="570" x2="588" y1="306" y2="306" className="stroke-ink" strokeWidth="1.25" />
      <Head x={589} y={306} dir="right" />
      <rect x="590" y="286" width="158" height="40" className="fill-accent stroke-ink" strokeWidth="1.25" />
      <text x="669" y="311" textAnchor="middle" className="fill-on-accent font-sans" fontSize="12.5" fontWeight="600">
        Deploy to Azure
      </text>

      {/* artifact handed from CI to CD */}
      <path
        d={`M${trackEnd + 62} 199 C ${trackEnd + 62} 245, 500 240, 500 284`}
        className="fill-none stroke-ink"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <Head x={500} y={285} dir="down" />

      {/* RUN: function + insights */}
      <path d="M669 326 V350 H300 V371" className="fill-none stroke-ink" strokeWidth="1.25" strokeLinejoin="round" />
      <Head x={300} y={372} dir="down" />
      <rect x="130" y="374" width="330" height="102" className="fill-panel" />
      <text x="144" y="394" className="fill-on-panel font-mono" fontSize="9" fillOpacity="0.55" letterSpacing="0.6">
        AZURE FUNCTIONS · WESTEUROPE
      </text>
      <text x="144" y="418" className="fill-on-panel font-mono" fontSize="12">
        GET /api/getPokemon?name=pikachu
      </text>
      <text x="144" y="440" className="fill-accent font-mono" fontSize="12" fontWeight="700">
        200 OK
      </text>
      <text x="144" y="462" className="fill-on-panel font-mono" fontSize="11" fillOpacity="0.85">
        {'{ "name": "pikachu", "favoriteFood": "Salmon" }'}
      </text>
      <line x1="460" x2="480" y1="425" y2="425" className="stroke-ink" strokeWidth="1.25" />
      <rect x="480" y="374" width="280" height="102" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="494" y="394" className="fill-muted font-mono" fontSize="9" letterSpacing="0.6">
        APPLICATION INSIGHTS
      </text>
      <line x1="494" x2="746" y1="452" y2="452" className="stroke-rule" />
      <polyline points={spark} className="fill-none stroke-accent" strokeWidth="2" strokeLinejoin="round" />
      <text x="494" y="468" className="fill-muted font-mono" fontSize="9">
        requests / min
      </text>
      <text x="746" y="468" textAnchor="end" className="fill-muted font-mono" fontSize="9">
        logs → central
      </text>
    </g>
  );
}

/* ---------------------------------------------------------------- Kanban */

function Ticket({
  x,
  y,
  id,
  title,
  tag,
  done = false,
  fill = "fill-paper",
}: {
  x: number;
  y: number;
  id: string;
  title: string;
  tag: string;
  done?: boolean;
  fill?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="190" height="72" className={`${fill} stroke-ink`} strokeWidth="1.25" />
      <text x="12" y="20" className="fill-muted font-mono" fontSize="10">
        {id}
      </text>
      <rect x="128" y="9" width="50" height="15" className="fill-none stroke-ink" strokeWidth="1" />
      <text x="153" y="20" textAnchor="middle" className="fill-ink font-mono" fontSize="9" letterSpacing="0.5">
        {tag}
      </text>
      <text
        x="12"
        y="44"
        className={`${done ? "fill-muted" : "fill-ink"} font-sans`}
        fontSize="14"
        fontWeight="500"
        textDecoration={done ? "line-through" : undefined}
      >
        {title}
      </text>
      {done ? (
        <path d="M150 57 l6 6 l12 -12" className="fill-none stroke-ink" strokeWidth="1.75" />
      ) : (
        <>
          <circle cx="160" cy="57" r="7" className="fill-paper-3 stroke-ink" strokeWidth="1" />
          <circle cx="172" cy="57" r="7" className="fill-paper stroke-ink" strokeWidth="1" />
        </>
      )}
      <rect x="12" y="54" width="70" height="5" className="fill-paper-3" />
      <rect x="12" y="54" width={done ? 70 : 34} height="5" className="fill-ink" />
    </g>
  );
}

function Kanban() {
  const cols = [
    { x: 40, label: "TO DO", count: 3 },
    { x: 293, label: "IN PROGRESS", count: 2 },
    { x: 546, label: "DONE", count: 3 },
  ];
  const bars = [20, 32, 26, 44, 38, 54];

  return (
    <g>
      <Dots id="dots-kanban" />
      <TopBar left="ProjectFlow" right="SPRINT 14 · 8 TICKETS" />

      {cols.map((c) => (
        <g key={c.label}>
          <rect x={c.x} y="72" width="214" height="404" className="fill-paper stroke-rule" fillOpacity="0.55" />
          <text x={c.x + 14} y="96" className="fill-ink font-mono" fontSize="11" letterSpacing="0.8">
            {c.label}
          </text>
          <text x={c.x + 200} y="96" textAnchor="end" className="fill-muted font-mono" fontSize="11">
            {c.count}
          </text>
        </g>
      ))}

      <Ticket x={52} y={112} id="PF-21" title="Search API" tag="API" />
      <Ticket x={52} y={196} id="PF-22" title="Date filters" tag="UI" />
      <Ticket x={52} y={280} id="PF-24" title="Export report" tag="API" />
      <text x="66" y="384" className="fill-muted font-mono" fontSize="11">
        + add ticket
      </text>

      <Ticket x={305} y={112} id="PF-17" title="Role permissions" tag="AUTH" />
      <rect
        x="305"
        y="196"
        width="190"
        height="72"
        className="fill-none stroke-ink"
        strokeWidth="1"
        strokeDasharray="5 5"
      />

      <text x="307" y="392" className="fill-muted font-mono" fontSize="10" letterSpacing="0.8">
        VELOCITY
      </text>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={307 + i * 30}
          y={460 - h}
          width="20"
          height={h}
          className={i === bars.length - 1 ? "fill-accent stroke-ink" : "fill-ink"}
          strokeWidth="1"
        />
      ))}
      <line x1="305" x2="495" y1="460.5" y2="460.5" className="stroke-ink" strokeWidth="1" />

      <Ticket x={558} y={112} id="PF-09" title="JWT login" tag="AUTH" done />
      <Ticket x={558} y={196} id="PF-11" title="Board CRUD" tag="API" done />
      <Ticket x={558} y={280} id="PF-14" title="Project charts" tag="UI" done />

      {/* The ticket being dragged from In progress towards Done */}
      <g transform="translate(418 236)">
        <g className="ill-float">
          <rect x="7" y="7" width="190" height="72" className="fill-shadow" />
          <g>
            <rect width="190" height="72" className="fill-accent stroke-ink" strokeWidth="1.25" />
            <text x="12" y="20" className="fill-on-accent font-mono" fontSize="10">
              PF-18
            </text>
            <rect x="128" y="9" width="50" height="15" className="fill-none stroke-ink" strokeWidth="1" />
            <text x="153" y="20" textAnchor="middle" className="fill-on-accent font-mono" fontSize="9">
              UI
            </text>
            <text x="12" y="44" className="fill-on-accent font-sans" fontSize="14" fontWeight="600">
              Drag &amp; drop
            </text>
            <rect x="12" y="54" width="70" height="5" className="fill-paper" fillOpacity="0.6" />
            <rect x="12" y="54" width="52" height="5" className="fill-on-accent" />
          </g>
          <path
            d="M168 50 l0 24 l6 -6 l5 11 l5 -2 l-5 -11 l9 0 z"
            className="fill-ink stroke-paper"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ Chat */

function Avatar({ x, y, letter }: { x: number; y: number; letter: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="17" className="fill-paper-3 stroke-ink" strokeWidth="1.25" />
      <text x={x} y={y + 6} textAnchor="middle" className="fill-ink font-serif" fontSize="19">
        {letter}
      </text>
    </g>
  );
}

function Chat() {
  return (
    <g>
      <Dots id="dots-chat" />
      <TopBar left="#team-room" right="3 ONLINE · AUTO-TRANSLATE ON" />

      {/* Incoming, translated */}
      <Avatar x={62} y={118} letter="L" />
      <text x="94" y="88" className="fill-muted font-mono" fontSize="10" letterSpacing="0.6">
        LENA · 14:02
      </text>
      <rect x="94" y="96" width="384" height="84" rx="16" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="114" y="130" className="fill-ink font-sans" fontSize="17">
        Hi! Do you have a minute later?
      </text>
      <rect x="114" y="146" width="74" height="18" className="fill-accent" />
      <text x="151" y="159" textAnchor="middle" className="fill-on-accent font-mono" fontSize="10" fontWeight="600">
        DE → EN
      </text>
      <text x="198" y="159" className="fill-muted font-mono" fontSize="10">
        translated · tap for original
      </text>

      {/* The original, ghosted */}
      <path d="M128 180 v18 h14" className="fill-none stroke-ink" strokeWidth="1" />
      <rect
        x="146"
        y="188"
        width="300"
        height="40"
        rx="12"
        className="fill-none stroke-muted"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <text x="162" y="214" className="fill-muted font-serif" fontSize="17" fontStyle="italic">
        „Hallo! Hast du später kurz Zeit?“
      </text>

      {/* Outgoing */}
      <text x="760" y="252" textAnchor="end" className="fill-muted font-mono" fontSize="10" letterSpacing="0.6">
        YOU · 14:03
      </text>
      <rect x="400" y="260" width="360" height="62" rx="16" className="fill-panel" />
      <text x="420" y="297" className="fill-on-panel font-sans" fontSize="17">
        Sure, 15:00 works for me.
      </text>
      <text x="760" y="342" textAnchor="end" className="fill-muted font-mono" fontSize="10" letterSpacing="0.6">
        ✓✓ READ · DELIVERED IN GERMAN
      </text>

      {/* Typing */}
      <Avatar x={62} y={404} letter="M" />
      <text x="94" y="376" className="fill-muted font-mono" fontSize="10" letterSpacing="0.6">
        MATEO · ES
      </text>
      <rect x="94" y="384" width="92" height="40" rx="14" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <g className="ill-typing">
        <circle cx="120" cy="404" r="4" className="fill-ink" />
        <circle cx="140" cy="404" r="4" className="fill-ink" />
        <circle cx="160" cy="404" r="4" className="fill-ink" />
      </g>

      {/* Composer */}
      <rect x="40" y="446" width="720" height="38" className="fill-paper stroke-ink" strokeWidth="1.25" />
      <text x="56" y="470" className="fill-muted font-sans" fontSize="14">
        Write in any language…
      </text>
      <rect x="722" y="446" width="38" height="38" className="fill-accent stroke-ink" strokeWidth="1.25" />
      <path d="M733 465 h16 m-6 -6 l6 6 l-6 6" className="fill-none stroke-on-accent" strokeWidth="1.75" />
    </g>
  );
}

/* ----------------------------------------------------------- Real estate */

function PriceTag({ x, y, label, active = false }: { x: number; y: number; label: string; active?: boolean }) {
  const w = label.length * 8.6 + 20;
  return (
    <g>
      {active && <circle cx={x} cy={y} r="10" className="ill-ripple fill-none stroke-accent" strokeWidth="2" />}
      <circle cx={x} cy={y} r="3.5" className="fill-ink" />
      <path d={`M${x - 6} ${y - 12} L${x} ${y - 4} L${x + 6} ${y - 12} Z`} className={active ? "fill-accent stroke-ink" : "fill-paper stroke-ink"} strokeWidth="1.25" />
      <rect
        x={x - w / 2}
        y={y - 40}
        width={w}
        height="28"
        className={active ? "fill-accent stroke-ink" : "fill-paper stroke-ink"}
        strokeWidth="1.25"
      />
      <text x={x} y={y - 21} textAnchor="middle" className={`${active ? "fill-on-accent" : "fill-ink"} font-mono`} fontSize="13" fontWeight={active ? 700 : 500}>
        {label}
      </text>
    </g>
  );
}

function RealEstate() {
  const chips = [
    { label: "Rent", w: 58, active: true },
    { label: "Frankfurt", w: 92 },
    { label: "2–3 rooms", w: 98 },
    { label: "≤ €1,400", w: 88 },
    { label: "+ Filters", w: 84 },
  ];
  let cx = 40;

  return (
    <g>
      <defs>
        <pattern id="hatch-re" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" className="stroke-rule" strokeWidth="2" />
        </pattern>
      </defs>

      {/* River */}
      <path
        d="M-10 330 C 150 300, 260 380, 420 350 S 700 280, 810 318 L 810 372 C 700 336, 560 404, 420 404 S 150 354, -10 386 Z"
        className="fill-paper-3 stroke-rule"
        strokeWidth="1.5"
      />

      {/* Park */}
      <rect x="560" y="86" width="130" height="78" fill="url(#hatch-re)" className="stroke-rule" strokeWidth="1.5" />

      {/* Streets */}
      <g className="stroke-paper" strokeLinecap="square">
        <line x1="-10" y1="182" x2="810" y2="182" strokeWidth="10" />
        <line x1="250" y1="-10" x2="250" y2="510" strokeWidth="10" />
        <line x1="470" y1="-10" x2="640" y2="510" strokeWidth="10" />
        <line x1="720" y1="-10" x2="720" y2="510" strokeWidth="6" />
        <line x1="-10" y1="262" x2="470" y2="262" strokeWidth="4" />
        <line x1="90" y1="-10" x2="90" y2="510" strokeWidth="4" />
        <line x1="380" y1="182" x2="380" y2="510" strokeWidth="4" />
        <line x1="-10" y1="455" x2="810" y2="455" strokeWidth="4" />
        <line x1="530" y1="110" x2="810" y2="110" strokeWidth="4" />
      </g>

      {/* Filters */}
      {chips.map((c) => {
        const x = cx;
        cx += c.w + 8;
        return (
          <g key={c.label}>
            <rect
              x={x}
              y="26"
              width={c.w}
              height="30"
              className={c.active ? "fill-panel stroke-ink" : "fill-paper stroke-ink"}
              strokeWidth="1.25"
            />
            <text
              x={x + c.w / 2}
              y="46"
              textAnchor="middle"
              className={`${c.active ? "fill-on-panel" : "fill-ink"} font-sans`}
              fontSize="13"
              fontWeight="500"
            >
              {c.label}
            </text>
          </g>
        );
      })}
      <text x="760" y="46" textAnchor="end" className="fill-muted font-mono" fontSize="11" letterSpacing="0.6">
        128 RESULTS
      </text>

      <PriceTag x={130} y={150} label="€980" />
      <PriceTag x={345} y={140} label="€1,320" />
      <PriceTag x={300} y={318} label="€890" />
      <PriceTag x={680} y={236} label="€1,150" />
      <PriceTag x={150} y={440} label="€1,040" />

      {/* Selected listing */}
      <line x1="540" y1="246" x2="560" y2="300" className="stroke-ink" strokeWidth="1" strokeDasharray="3 3" />
      <PriceTag x={536} y={238} label="€1,250" active />

      <g transform="translate(470 300)">
        <rect x="7" y="7" width="290" height="170" className="fill-shadow" />
        <rect width="290" height="170" className="fill-paper stroke-ink" strokeWidth="1.25" />
        <rect x="12" y="12" width="110" height="146" fill="url(#hatch-re)" className="stroke-ink" strokeWidth="1" />
        <rect x="12" y="12" width="110" height="146" className="fill-paper-3" fillOpacity="0.5" />
        <g className="fill-paper stroke-ink" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M30 92 L67 58 L104 92 Z" />
          <rect x="38" y="92" width="58" height="50" />
          <rect x="60" y="112" width="14" height="30" className="fill-accent" />
          <rect x="44" y="100" width="11" height="11" />
          <rect x="80" y="100" width="11" height="11" />
        </g>
        <text x="138" y="32" className="fill-accent-ink font-mono" fontSize="10" fontWeight="700" letterSpacing="0.8">
          FOR RENT
        </text>
        <text x="138" y="64" className="fill-ink font-sans" fontSize="28" fontWeight="600" letterSpacing="-0.5">
          €1,250
        </text>
        <text x="138" y="82" className="fill-muted font-mono" fontSize="10">
          per month
        </text>
        <text x="138" y="108" className="fill-ink font-sans" fontSize="14" fontWeight="500">
          3 rooms · 78 m²
        </text>
        <text x="138" y="127" className="fill-muted font-sans" fontSize="13">
          Sachsenhausen
        </text>
        <text x="138" y="153" className="fill-muted font-mono" fontSize="10" letterSpacing="0.6">
          LISTED 2 DAYS AGO
        </text>
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------- API */

function Api() {
  const endpoints: [string, string, boolean?][] = [
    ["GET", "/api/posts"],
    ["POST", "/api/posts"],
    ["GET", "/api/posts/{id}", true],
    ["PUT", "/api/posts/{id}"],
    ["DELETE", "/api/posts/{id}"],
    ["GET", "/api/posts/{id}/comments"],
    ["POST", "/api/posts/{id}/comments"],
  ];
  const layers = ["@RestController  PostController", "@Service  PostService", "JpaRepository<Post, Long>"];

  return (
    <g>
      <Dots id="dots-api" />
      <TopBar left="Blogging API" right="SPRING BOOT 3 · MYSQL · JPA" />

      {endpoints.map(([method, path, active], i) => {
        const y = 72 + i * 33;
        return (
          <g key={method + path}>
            <rect
              x="40"
              y={y}
              width="270"
              height="27"
              className={active ? "fill-accent stroke-ink" : "fill-paper stroke-rule"}
              strokeWidth={active ? 1.25 : 1}
            />
            <text x="50" y={y + 18} className={`${active ? "fill-on-accent" : "fill-ink"} font-mono`} fontSize="11" fontWeight="700">
              {method}
            </text>
            <text x="108" y={y + 18} className={`${active ? "fill-on-accent" : "fill-ink"} font-mono`} fontSize="11">
              {path}
            </text>
          </g>
        );
      })}

      <text x="40" y="324" className="fill-muted font-mono" fontSize="10" letterSpacing="0.8">
        LAYERS
      </text>
      {layers.map((l, i) => (
        <g key={l}>
          <rect x="40" y={334 + i * 34} width="270" height="26" className="fill-paper stroke-ink" strokeWidth="1" />
          <text x="52" y={351 + i * 34} className="fill-ink font-mono" fontSize="10.5">
            {l}
          </text>
          <path d={`M175 ${360 + i * 34} v8`} className="stroke-ink" strokeWidth="1" />
        </g>
      ))}
      <rect x="40" y="436" width="270" height="34" className="fill-panel" />
      <text x="52" y="457" className="fill-on-panel font-mono" fontSize="10.5">
        MySQL · posts, comments
      </text>

      {/* Terminal */}
      <rect x="330" y="72" width="430" height="398" className="fill-panel" />
      <text x="346" y="94" className="fill-on-panel font-mono" fontSize="10" fillOpacity="0.5" letterSpacing="0.8">
        TERMINAL
      </text>
      <line x1="330" x2="760" y1="104" y2="104" className="stroke-on-panel" strokeOpacity="0.2" />
      <g className="font-mono" fontSize="12.5">
        <text x="346" y="132" className="fill-on-panel">
          <tspan className="fill-accent">$</tspan> curl -s localhost:8080/api/posts/42
        </text>
        <text x="346" y="156" className="fill-accent" fontWeight="700">
          HTTP/1.1 200 OK
        </text>
        <text x="346" y="178" className="fill-on-panel" fillOpacity="0.55">
          Content-Type: application/json
        </text>
        <text x="346" y="212" className="fill-on-panel">
          {"{"}
        </text>
        {(
          [
            ["id", "42", false],
            ["title", '"Hello, Spring Boot 3"', true],
            ["author", '"devansh"', true],
            ["comments", "3", false],
            ["createdAt", '"2024-03-12T09:41:00Z"', true],
          ] as const
        ).map(([k, v, isString], i, arr) => (
          <text key={k} x="346" y={234 + i * 22} className="fill-on-panel" xmlSpace="preserve">
            {"  "}
            <tspan fillOpacity="0.6">&quot;{k}&quot;:</tspan> <tspan className={isString ? "fill-accent" : "fill-on-panel"}>{v}</tspan>
            {i < arr.length - 1 ? "," : ""}
          </text>
        ))}
        <text x="346" y="344" className="fill-on-panel">
          {"}"}
        </text>
        <text x="346" y="378" className="fill-on-panel">
          <tspan className="fill-accent">$</tspan>
        </text>
        <rect x="360" y="367" width="8" height="15" className="ill-blink fill-on-panel" />
      </g>
      <text x="744" y="452" textAnchor="end" className="fill-on-panel font-mono" fontSize="10" fillOpacity="0.5">
        38 ms · 214 B
      </text>
    </g>
  );
}
