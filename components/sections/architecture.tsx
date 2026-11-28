import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";

type NodeKind = "gateway" | "service" | "data" | "platform" | "client" | "broker";

type Node = {
  id: string;
  label: string;
  sub?: string;
  kind: NodeKind;
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
};

const W = 96;
const H = 44;

// StackNotes: Next.js web -> API Gateway (rate limit + JWT) -> Spring Boot
// services, each owning its own PostgreSQL; Kafka carries events between
// services; Jenkins builds, Argo CD syncs, Prometheus/Grafana observe.
const nodes: Node[] = [
  { id: "client", label: "Next.js Web", sub: "browser / SSR", kind: "client", x: 24, y: 218, title: "Next.js frontend: server-rendered pages calling the gateway" },
  { id: "gateway", label: "API Gateway", sub: "rate limit · JWT · routes", kind: "gateway", x: 176, y: 218, w: 140, title: "Spring Cloud Gateway: per-client rate limiting, JWT validation, routing" },
  { id: "keycloak", label: "Keycloak", sub: "OIDC / SSO", kind: "platform", x: 198, y: 96, title: "Keycloak issues tokens; the gateway and services validate them" },
  { id: "redis", label: "Redis", sub: "rate-limit buckets", kind: "data", x: 198, y: 340, title: "Redis backs the gateway's token-bucket rate limiter and short-lived caches" },
  { id: "svc1", label: "workspace-svc", sub: "Spring Boot", kind: "service", x: 384, y: 128, w: 112, title: "Workspaces and membership" },
  { id: "svc2", label: "question-svc", sub: "Spring Boot", kind: "service", x: 384, y: 218, w: 112, title: "Questions, answers and accepted solutions; publishes events to Kafka" },
  { id: "svc3", label: "notify-svc", sub: "Spring Boot", kind: "service", x: 384, y: 308, w: 112, title: "Consumes Kafka events and pushes notifications" },
  { id: "kafka", label: "Kafka", sub: "question.* topics", kind: "broker", x: 392, y: 400, title: "Apache Kafka: asynchronous events between services" },
  { id: "pg1", label: "PostgreSQL", sub: "workspace-db", kind: "data", x: 584, y: 128, title: "Database per service: workspace-svc owns workspace-db" },
  { id: "pg2", label: "PostgreSQL", sub: "question-db", kind: "data", x: 584, y: 218, title: "Database per service: question-svc owns question-db" },
  { id: "pg3", label: "PostgreSQL", sub: "notify-db", kind: "data", x: 584, y: 308, title: "Database per service: notify-svc owns notify-db" },
  { id: "jenkins", label: "Jenkins", sub: "build · scan · push", kind: "platform", x: 778, y: 96, title: "Jenkins builds each service image, runs Gitleaks/SonarQube/Trivy, pushes to registry" },
  { id: "argocd", label: "Argo CD", sub: "GitOps sync", kind: "platform", x: 778, y: 196, title: "Argo CD syncs every service's manifests into the cluster" },
  { id: "observe", label: "Prometheus", sub: "+ Grafana", kind: "platform", x: 778, y: 296, title: "Prometheus scrapes /actuator/prometheus; Grafana dashboards" },
];

type Edge = { from: string; to: string; dashed?: boolean };

const edges: Edge[] = [
  { from: "client", to: "gateway" },
  { from: "gateway", to: "keycloak", dashed: true },
  { from: "gateway", to: "redis", dashed: true },
  { from: "gateway", to: "svc1" },
  { from: "gateway", to: "svc2" },
  { from: "gateway", to: "svc3" },
  { from: "svc1", to: "pg1" },
  { from: "svc2", to: "pg2" },
  { from: "svc3", to: "pg3" },
  { from: "svc2", to: "kafka" },
  { from: "kafka", to: "svc3" },
  { from: "jenkins", to: "argocd" },
  { from: "argocd", to: "svc1", dashed: true },
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

function box(n: Node) {
  const w = n.w ?? W;
  const h = n.h ?? H;
  return { x: n.x, y: n.y, w, h, cx: n.x + w / 2, cy: n.y + h / 2 };
}

function edgePath(e: Edge) {
  const a = box(byId[e.from]);
  const b = box(byId[e.to]);
  const horizontal = Math.abs(a.cy - b.cy) < Math.abs(a.cx - b.cx);
  if (horizontal) {
    const x1 = a.cx < b.cx ? a.x + a.w : a.x;
    const x2 = a.cx < b.cx ? b.x : b.x + b.w;
    const mx = (x1 + x2) / 2;
    return `M ${x1} ${a.cy} C ${mx} ${a.cy}, ${mx} ${b.cy}, ${x2} ${b.cy}`;
  }
  const y1 = a.cy < b.cy ? a.y + a.h : a.y;
  const y2 = a.cy < b.cy ? b.y : b.y + b.h;
  const my = (y1 + y2) / 2;
  return `M ${a.cx} ${y1} C ${a.cx} ${my}, ${b.cx} ${my}, ${b.cx} ${y2}`;
}

const kindStyles: Record<NodeKind, string> = {
  client: "fill-muted stroke-border",
  gateway: "fill-primary/10 stroke-primary",
  service: "fill-card stroke-primary/70",
  data: "fill-accent stroke-accent-foreground/40",
  broker: "fill-warning/15 stroke-warning",
  platform: "fill-card stroke-border",
};

const legend: { kind: NodeKind; label: string; swatch: string }[] = [
  { kind: "gateway", label: "Gateway (rate limit + auth)", swatch: "bg-primary/10 border-primary" },
  { kind: "service", label: "Spring Boot service", swatch: "bg-card border-primary/70" },
  { kind: "broker", label: "Kafka", swatch: "bg-warning/15 border-warning" },
  { kind: "data", label: "Data store", swatch: "bg-accent border-accent-foreground/40" },
  { kind: "platform", label: "Platform / GitOps", swatch: "bg-card border-border" },
];

export function Architecture() {
  return (
    <Section
      id="architecture"
      title="cat ./architecture"
      subtitle="StackNotes — how I build and ship microservices"
      bgVariant="sides"
    >
      <div className="rounded-xl border border-border/60 bg-card/60 p-3 sm:p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 920 470"
            role="img"
            aria-label="StackNotes microservices architecture: a Next.js web app calls an API Gateway that enforces rate limiting and JWT validation with Keycloak and Redis, then routes to Spring Boot services (workspace, question, notify), each with its own PostgreSQL database. The question service publishes events to Kafka which the notify service consumes. Everything runs on Kubernetes, built by Jenkins, deployed by Argo CD, observed with Prometheus and Grafana."
            className="min-w-[720px] text-xs"
            width="100%"
          >
            <defs>
              <marker
                id="arch-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" className="fill-primary" />
              </marker>
            </defs>

            {/* Kubernetes cluster boundary */}
            <rect
              x="160"
              y="56"
              width="580"
              height="396"
              rx="14"
              className="fill-primary/[0.03] stroke-primary/40"
              strokeDasharray="6 6"
            />
            <text x="176" y="78" className="fill-primary font-mono font-semibold">
              kubernetes cluster
            </text>
            <text x="724" y="78" textAnchor="end" className="fill-muted-foreground font-mono">
              database per service · async via kafka
            </text>
            <text x="826" y="78" textAnchor="middle" className="fill-muted-foreground font-mono">
              ci/cd · observability
            </text>

            {/* edges */}
            {edges.map((e) => (
              <path
                key={`${e.from}-${e.to}`}
                d={edgePath(e)}
                fill="none"
                markerEnd="url(#arch-arrow)"
                strokeWidth={1.5}
                strokeDasharray={e.dashed ? "4 6" : "8 8"}
                className={`stroke-primary/60 animate-arch-flow motion-reduce:animate-none ${
                  e.dashed ? "opacity-70" : ""
                }`}
              />
            ))}

            {/* nodes */}
            {nodes.map((n) => {
              const b = box(n);
              return (
                <g key={n.id}>
                  <title>{n.title}</title>
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx="8"
                    strokeWidth={1.25}
                    className={kindStyles[n.kind]}
                  />
                  {n.kind === "service" ? (
                    <circle cx={b.x + b.w - 10} cy={b.y + 10} r="3" className="fill-success" />
                  ) : null}
                  <text
                    x={b.cx}
                    y={n.sub ? b.cy - 3 : b.cy + 4}
                    textAnchor="middle"
                    className="fill-foreground font-mono font-semibold"
                  >
                    {n.label}
                  </text>
                  {n.sub ? (
                    <text
                      x={b.cx}
                      y={b.cy + 12}
                      textAnchor="middle"
                      className="fill-muted-foreground"
                      fontSize="10"
                    >
                      {n.sub}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
          {legend.map((item) => (
            <Badge key={item.kind} variant="outline" className="gap-1.5">
              <span className={`inline-block size-2.5 rounded-sm border ${item.swatch}`} />
              {item.label}
            </Badge>
          ))}
          <span className="ml-auto text-muted-foreground">
            # solid = sync request · dashed = auth / cache / control plane
          </span>
        </div>
      </div>
    </Section>
  );
}
