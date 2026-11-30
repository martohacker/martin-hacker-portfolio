import {
  Bot,
  Boxes,
  Cable,
  CircuitBoard,
  Code2,
  Database,
  FlaskConical,
  type LucideIcon,
  Workflow,
} from "lucide-react";

type ServiceId =
  | "custom-software"
  | "systems-integration"
  | "applied-ai"
  | "process-automation";

type SkillId = "frontend" | "backend" | "databases" | "ai" | "testing";

const serviceIcons: Record<ServiceId, LucideIcon> = {
  "custom-software": Code2,
  "systems-integration": Cable,
  "applied-ai": Bot,
  "process-automation": Workflow,
};

const skillIcons: Record<SkillId, LucideIcon> = {
  frontend: Boxes,
  backend: CircuitBoard,
  databases: Database,
  ai: Bot,
  testing: FlaskConical,
};

export function ServiceIcon({
  id,
  className = "size-5",
}: {
  id: ServiceId;
  className?: string;
}) {
  const Icon = serviceIcons[id];
  return <Icon className={className} aria-hidden strokeWidth={1.5} />;
}

export function SkillIcon({
  id,
  className = "size-4",
}: {
  id: SkillId;
  className?: string;
}) {
  const Icon = skillIcons[id];
  return <Icon className={className} aria-hidden strokeWidth={1.5} />;
}
