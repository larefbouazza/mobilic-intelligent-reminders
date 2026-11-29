import React from "react";
import { usePageTitle } from "../common/UsePageTitle";

import { FullPageComponent } from "./components/FullPageComponent";

export const SecurityAccreditation = () => (
  <FullPageComponent>
    <InnerSecurityAccreditation />
  </FullPageComponent>
);

const InnerSecurityAccreditation = () => {
  usePageTitle("Homologation sécurité - Tokrize");
  return (
    <>
      <h1>Sécurité</h1>
      <p>
        Tokrize ne revendique actuellement aucune homologation ou
        certification officielle. Les contrôles de sécurité, l'hébergement et
        les sous-traitants de la version publiée doivent être vérifiés avant
        toute utilisation en production.
      </p>
      <p>
        Les informations d'hébergement et les garanties de sécurité seront
        publiées dans les mentions légales et la politique de confidentialité
        de la version effectivement déployée.
      </p>
    </>
  );
};
