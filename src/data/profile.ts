export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ContactLinks {
  email: string;
  github: string;
  linkedin: string;
  location: string;
}

export const profile = {
  name: "Simon Kwok",
  role: "Network Engineer · Service Provider",
  tagline: "Engineering reliable MPLS & hybrid cloud networks.",
  intro:
    "Service provider Network Engineer with 3+ years of experience focused on MPLS backbone, core network design and planning, NNIs, and backbone upgrades. I bridge lab validation and live operations by testing multi-vendor platforms internally and writing clear operation and provisioning guides for ops teams.",
  about:
    "I am a Network Engineer at a telecom service provider with 3+ years of experience and a Computer Engineering degree from The Hong Kong University of Science and Technology (HKUST). My work centers on carrier-grade network architecture — including MPLS backbone design and upgrades, NNI and direct peering planning, and Transit/DIA carrier evaluation. I regularly run multi-vendor lab validations to de-risk production changes, translate findings into clear operation and provisioning guides for ops teams, and act as a Tier 3 escalation point alongside vendor TAC. Outside of work, I maintain a personal Proxmox and Kubernetes homelab to explore Linux, automation, and self-hosted infrastructure as a technical hobby.",
  focus: [
    "MPLS Backbone",
    "Core Network Design",
    "NNI & Peering",
    "Lab Validation & SOPs",
  ],
  currentStack: [
    "MPLS / BGP",
    "Juniper MX",
    "Cisco",
    "Huawei",
    "Fortinet",
    "SD-WAN / SASE",
  ],
  interests: [
    "Carrier architecture",
    "Network reliability",
    "Homelab & DevOps (hobby)",
  ],
  skillGroups: [
    {
      category: "Core Networking (Primary)",
      items: [
        "MPLS (L2VPN / L3VPN)",
        "BGP & OSPF / IS-IS",
        "VRF, VLAN & QoS",
        "NNI & Direct Peering",
        "Transit / DIA Planning",
        "Backbone Upgrades",
        "Routing & Switching",
        "Tier 3 TAC Escalation",
      ],
    },
    {
      category: "Security, Cloud & Vendors",
      items: [
        "SD-WAN & SASE",
        "IPsec VPN / IKEv2",
        "AAA / SSL/TLS / Proxy",
        "Google Cloud (GCP)",
        "Volcano Engine & AliCloud",
        "Hybrid Cloud / NNI",
        "Juniper, Cisco & Huawei",
        "Fortinet & SonicWall",
      ],
    },
    {
      category: "Homelab & DevOps (Hobby)",
      items: [
        "Proxmox VE",
        "Kubernetes (k3s HA)",
        "Cilium (eBPF / Hubble)",
        "ArgoCD (GitOps)",
        "Ansible & Linux",
        "OPNsense CARP HA",
        "Cloudflare Tunnel",
        "Longhorn & S3 Backup",
      ],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      role: "Network Engineer",
      company: "CITIC Telecom CPC",
      period: "Sep 2026 – Present",
      location: "Hong Kong",
      highlights: [
        "Lead MPLS backbone design, core network planning, and regional backbone upgrades across multiple PoPs, including overseas PoP deployment.",
        "Own NNI interconnect planning, Transit/DIA carrier evaluation, and direct peering coordination with major CDN and content platforms to improve latency and resilience.",
        "Design hybrid cloud NNI connectivity between local IDCs and mainland/global public clouds (Volcano Engine for cloud MaaS, Alibaba Cloud, and Google Cloud), covering end-to-end ingress/egress traffic design.",
        "Drive multi-vendor lab certifications across carrier and enterprise routing/security platforms (Juniper, Huawei, Cisco, Fortinet, SonicWall) and cloud/SASE POCs.",
        "Serve as Tier 3 escalation point for provisioning and GNOC teams, coordinating with vendor TAC to resolve complex MPLS, SD-WAN, and internet platform incidents.",
      ],
    },
    {
      role: "Assistant Network Engineer",
      company: "CITIC Telecom CPC",
      period: "2024 – Aug 2026",
      location: "Hong Kong",
      highlights: [
        "Same core network engineering scope across MPLS backbone planning, multi-vendor lab validation, provisioning guide authorship, and Tier 3 support — promoted to Network Engineer with expanded ownership and technical leadership.",
      ],
    },
    {
      role: "Management Trainee",
      company: "CITIC Telecom CPC",
      period: "2023 – 2024",
      location: "Hong Kong",
      highlights: [
        "Joined immediately after graduating from HKUST, completing a structured 1-year rotation across the network, cloud, and development teams.",
        "Built foundational hands-on experience in carrier routing, switching, VPN/IPsec, AAA, SSL/TLS, and service provisioning workflows.",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      degree: "Bachelor of Engineering in Computer Engineering",
      institution: "The Hong Kong University of Science and Technology (HKUST)",
      period: "2020 – 2023",
    },
  ] satisfies EducationItem[],
  certifications: [
    "Cisco Certified Network Associate (CCNA)",
  ],
  contact: {
    email: "khkwokag@gmail.com",
    github: "https://github.com/khkwok-ag",
    linkedin: "",
    location: "Hong Kong",
  } satisfies ContactLinks,
};
