import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";

type NodeKind = "gateway" | "service" | "data" | "platform" | "client";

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

const nodes: Node[] = [
  { id: "client", label: "Client", sub: "web / mobile", kind: "client", x: 24, y: 218, title: "Web and mobile clients calling the public API" },
  { id: "gateway", label: "API Gateway", sub: "Spring Cloud Gateway", kind: "gateway", x: 176, y: 218, w: 132, title: "Spring Cloud Gateway: routing, rate limiting, JWT validation" },
  { id: "keycloak", label: "Keycloak", sub: "OIDC / SSO", kind: "platform", x: 194, y: 96, title: "Keycloak issues tokens; services validate them with Spring Security" },
  { id: "svc1", label: "account-svc", sub: "Spring Boot", kind: "service", x: 384, y: 128, w: 112, title: "Spring Boot service: accounts domain, REST + JPA" },
  { id: "svc2", label: "exam-svc", sub: "Spring Boot", kind: "service", x: 384, y: 218, w: 112, title: "Spring Boot service: exams domain, Redis sessions" },
  { id: "svc3", label: "notify-svc", sub: "Spring Boot", kind: "service", x: 384, y: 308, w: 112, title: "Spring Boot service: notifications, consumes events" },
  { id: "broker", label: "Events", sub: "message queue", kind: "platform", x: 392, y: 400, title: "Async events between services (queue / topic)" },
  { id: "pg", label: "PostgreSQL", sub: "primary store", kind: "data", x: 584, y: 128, title: "PostgreSQL via Spring Data JPA" },
  { id: "redis", label: "Redis", sub: "cache / session", kind: "data", x: 584, y: 218, title: "Redis for caching and session management" },
  { id: "minio", label: "MinIO", sub: "object storage", kind: "data", x: 584, y: 308, title: "MinIO S3-compatible object storage for files" },
  { id: "jenkins", label: "Jenkins", sub: "build · scan · push", kind: "platform", x: 778, y: 96, title: "Jenkins builds the image, runs SonarQube/Trivy, pushes to registry" },
  { id: "argocd", label: "Argo CD", sub: "GitOps sync", kind: "platform", x: 778, y: 196, title: "Argo CD syncs the Helm chart into the cluster" },
  { id: "observe", label: "Prometheus", sub: "+ Grafana", kind: "platform", x: 778, y: 296, title: "Prometheus scrapes /actuator/prometheus; Grafana dashboards" },
];

type Edge = { from: string; to: string; dashed?: boolean; bidi?: boolean };

const edges: Edge[] = [
  { from: "client", to: "gateway" },
  { from: "gateway", to: "keycloak", dashed: true },
  { from: "gateway", to: "svc1" },
  { from: "gateway", to: "svc2" },
  { from: "gateway", to: "svc3" },
  { from: "svc1", to: "pg" },
  { from: "svc2", to: "pg" },
  { from: "svc2", to: "redis" },
  { from: "svc3", to: "minio" },
  { from: "svc1", to: "broker", dashed: true },
  { from: "svc3", to: "broker", dashed: true },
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
  platform: "fill-card stroke-border",
};

const legend: { kind: NodeKind; label: string; swatch: string }[] = [
  { kind: "gateway", label: "Gateway", swatch: "bg-primary/10 border-primary" },
  { kind: "service", label: "Spring Boot service", swatch: "bg-card border-primary/70" },
  { kind: "data", label: "Data store", swatch: "bg-accent border-accent-foreground/40" },
  { kind: "platform", label: "Platform / GitOps", swatch: "bg-card border-border" },
];

export function Architecture() {
  return (
    <Section
      id="architecture"
      title="cat ./architecture"
      subtitle="how I build and ship a service"
      bgVariant="sides"
    >
      <div className="rounded-xl border border-border/60 bg-card/60 p-3 sm:p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 920 470"
            role="img"
            aria-label="Microservices architecture: clients call a Spring Cloud Gateway that authenticates with Keycloak and routes to Spring Boot services backed by PostgreSQL, Redis and MinIO, running on Kubernetes with Istio, deployed by Jenkins and Argo CD, observed with Prometheus and Grafana."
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
              istio mesh · mTLS · cert-manager
            </text>

            {/* CI/CD rail label */}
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
            # request flow left → right · dashed = async / control plane
          </span>
        </div>
      </div>
    </Section>
  );
}
