export interface ProjectItem {
  title: string;
  tag: string;
  summary: string;
  stack: string[];
  link?: string;
}

export const projects: ProjectItem[] = [
  {
    title: "Carrier Backbone & NNI Planning",
    tag: "Work · Core Network",
    summary:
      "Core network design, MPLS backbone upgrades across multiple regional PoPs, overseas PoP deployment, NNI interconnects, and direct peering with major CDN and content platforms.",
    stack: ["MPLS", "BGP", "NNI", "Direct Peering", "Transit/DIA"],
  },
  {
    title: "Multi-Vendor Lab Testing & Ops Guides",
    tag: "Work · Validation & SOP",
    summary:
      "Conducted internal lab testing and firmware/hardware certification across multiple routing and security vendors, turning test results into clear operation and provisioning guides for ops teams.",
    stack: ["Juniper", "Cisco", "Huawei", "Fortinet", "SonicWall"],
  },
  {
    title: "Cloud, SD-WAN & SASE Connectivity",
    tag: "Work · Hybrid Cloud & SASE",
    summary:
      "Designed hybrid cloud NNI connectivity between local IDCs and Volcano Engine (cloud MaaS) including ingress/egress traffic routing, alongside Google Cloud interconnect/virtual CPE POCs, Alibaba Cloud exposure, and SASE / IPsec VPN validation.",
    stack: ["Volcano Engine", "Google Cloud (GCP)", "AliCloud", "NNI", "SASE / IPsec"],
  },
  {
    title: "Personal GitOps Homelab",
    tag: "Side Project · Hobby",
    summary:
      "A personal hobby project to explore DevOps and self-hosting: 3-node Proxmox VE cluster running a 7-node k3s HA cluster with OPNsense CARP HA VLANs, Cilium eBPF, ArgoCD (25+ workloads), Authentik SSO, and automated Longhorn S3 backups.",
    stack: ["Proxmox VE", "k3s HA", "OPNsense HA", "Cilium", "ArgoCD", "Ansible"],
    link: "https://github.com/khkwok-ag/homelab-showcase",
  },
];
