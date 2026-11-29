import React from "react";
import Box from "@mui/material/Box";
import TokrizeLogo from "common/assets/images/tokrize-logo.svg";
import { Follow } from "./follow";
import { Link } from "../common/LinkButton";

const footerLinks = [
  ["Accessibilité", "/accessibility"],
  ["Mentions légales", "/legal-notices/"],
  ["Sécurité", "/security-accreditation"],
  ["Configuration requise", "/compatibility"],
  ["CGU", "/legal-notices/"],
  ["Données personnelles", "/donnees-personnelles/"],
  ["Statistiques", "/stats"],
  ["Documentation API", "/legal-notices/"]
];

export function Footer({ withFollow = true }) {
  return (
    <>
      {withFollow && <Follow />}
      <Box component="footer" sx={{ px: 3, py: 3, borderTop: "1px solid #dae6ed" }}>
        <Link to="/" underline="none">
          <img src={TokrizeLogo} alt="Tokrize Temps Pro" style={{ width: 156 }} />
        </Link>
        <Box component="nav" aria-label="Informations Tokrize"
          sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 2 }}>
          {footerLinks.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
          <Link href="/source-license.txt">Licence du code</Link>
        </Box>
      </Box>
    </>
  );
}
