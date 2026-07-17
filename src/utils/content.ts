export function readingTime(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export const categoryMeta: Record<
  string,
  { label: string; description: string; accent: string }
> = {
  'active-directory': {
    label: 'Active Directory',
    description: 'ACLs, Kerberos abuse, ADCS, lateral movement, and domain escalation paths.',
    accent: 'from-accent-blue/20 to-transparent',
  },
  'cloud-security': {
    label: 'Cloud Security',
    description: 'AWS, GCP, Azure, and Alibaba Cloud misconfigurations and attack paths.',
    accent: 'from-accent-green/20 to-transparent',
  },
  kubernetes: {
    label: 'Kubernetes & AKS',
    description: 'Cluster architecture, RBAC, network policy, and container breakout mechanics.',
    accent: 'from-signal-tip/20 to-transparent',
  },
  'network-security': {
    label: 'Network Security',
    description: 'Protocol internals, relay attacks, segmentation, and firewall review notes.',
    accent: 'from-accent-blue/20 to-transparent',
  },
  'web-security': {
    label: 'Web & API Security',
    description: 'Authentication logic, session handling, and API abuse patterns.',
    accent: 'from-signal-warn/20 to-transparent',
  },
  'red-team-tradecraft': {
    label: 'Red Team Tradecraft',
    description: 'Tooling, evasion concepts, and operational notes from CRTO study.',
    accent: 'from-accent-green/20 to-transparent',
  },
};

export const difficultyMeta: Record<string, { label: string; color: string }> = {
  beginner: { label: 'Beginner', color: 'text-signal-tip border-signal-tip/40' },
  intermediate: { label: 'Intermediate', color: 'text-signal-warn border-signal-warn/40' },
  advanced: { label: 'Advanced', color: 'text-signal-danger border-signal-danger/40' },
};
