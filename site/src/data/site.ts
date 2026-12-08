// Everything on the front page except projects lives here.

export const intro =
  "Final-year Computer Science and Engineering student at Linköping University, specializing in computer systems. I run virtualization and storage infrastructure at Trafikverket's innovation lab, and I build web apps on the side.";

export const links = [
  { label: "About me", href: "/about" },
  // Stored reversed so the address never appears in the HTML; a script flips it back on click.
  { label: "Email", href: "#", obfuscated: "moc.liamg@ruenimello" },
  { label: "GitHub", href: "https://github.com/Olle-Mineur" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/olle-mineur/" },
  { label: "CV (English)", href: "/cv.pdf" },
  { label: "CV (svenska)", href: "/cv-sv.pdf" },
];

export const now = [
  "Running a 3-node Proxmox cluster with QNAP storage at Trafikverket.",
  "Finishing my M.Sc., graduating in December 2027.",
  "Senior Webmaster at VilleValla Pub.",
];

export const experience = [
  { role: "Student Assistant, infrastructure", org: "Trafikverket", when: "2025 - now" },
  { role: "Summer Intern, Nix & SBOM", org: "Ericsson", when: "2026" },
  { role: "Summer Intern, AI support PoC", org: "Opera", when: "2025" },
  { role: "Senior Webmaster", org: "VilleValla Pub", when: "2025 - now" },
  { role: "Technician & team leader", org: "Linköping University", when: "2023 - 2025" },
  { role: "Webmaster & Web Committee Chair", org: "Datateknologsektionen", when: "2023 - 2025" },
];
