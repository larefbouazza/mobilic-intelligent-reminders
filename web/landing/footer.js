import React from "react";
import { Footer as DSFooter } from "@codegouvfr/react-dsfr/Footer";
import { Follow } from "./follow";
import { DSFR_BRAND_TOP } from "../common/Header";

export function Footer({ withFollow = true }) {
  return (
    <>
      {withFollow && <Follow />}
      <DSFooter
        brandTop={DSFR_BRAND_TOP}
        homeLinkProps={{
          to: "/",
          title: "Accueil - Tokrize Temps Pro"
        }}
        accessibility="non compliant"
        accessibilityLinkProps={{ to: "/accessibility" }}
        contentDescription={
          <>
            Tokrize Temps Pro est une solution indépendante de suivi du temps
            de travail, des pauses et des équipes mobiles.
          </>
        }
        termsLinkProps={{
          to: "/legal-notices"
        }}
        bottomItems={[
          {
            text: "Sécurité",
            linkProps: { to: "/security-accreditation" }
          },
          {
            text: "Configuration requise",
            linkProps: { to: "/compatibility" }
          },
          {
            text: "CGU",
            linkProps: { to: "/legal-notices" }
          },
          {
            text: "Données personnelles",
            linkProps: { to: "/donnees-personnelles" }
          },
          {
            text: "Statistiques",
            linkProps: { to: "/stats" }
          },
          {
            text: "Documentation API",
            linkProps: { to: "/legal-notices" }
          }
        ]}
        domains={["tokrize.com"]}
        license={
          <>
            Sauf mention explicite de propriété intellectuelle détenue par des
            tiers, les contenus de ce site sont proposés sous{" "}
            <a
              href="https://github.com/larefbouazza/tokrize-intelligent-reminders/blob/main/LICENSE.txt"
              target="_blank"
              rel="noopener noreferrer"
            >
              licence MIT
            </a>
          </>
        }
      />
    </>
  );
}
