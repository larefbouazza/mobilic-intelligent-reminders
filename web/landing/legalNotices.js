import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { usePageTitle } from "../common/UsePageTitle";
import { FullPageComponent } from "./components/FullPageComponent";

export default function LegalNotices() {
  return (
    <FullPageComponent>
      <Notices />
    </FullPageComponent>
  );
}

function Notices() {
  usePageTitle("Mentions légales - Tokrize Temps Pro");

  return (
    <>
      <h1>Mentions légales</h1>
      <Stack direction="column" spacing={4}>
        <Box>
          <h2>Éditeur</h2>
          <Typography>
            Tokrize Temps Pro est une solution éditée par Bouazza Laref.
            Pour toute question concernant le service, écrivez à{" "}
            <a href="mailto:bouazzalaref@gmail.com">bouazzalaref@gmail.com</a>.
          </Typography>
        </Box>
        <Box>
          <h2>Objet du service</h2>
          <Typography>
            Tokrize Temps Pro aide les entreprises à organiser le suivi du
            temps de travail, des pauses, des missions et des équipes mobiles.
            Les informations affichées doivent être vérifiées par l'employeur
            et adaptées à son activité et à ses obligations légales.
          </Typography>
        </Box>
        <Box>
          <h2>Hébergement</h2>
          <Typography>
            La version web est distribuée via l'infrastructure de publication
            associée à <b>tokrize.com</b>. Les services de données et de
            notifications utilisés par Tokrize doivent être indiqués dans la
            politique de confidentialité applicable à chaque version.
          </Typography>
        </Box>
        <Box>
          <h2>Propriété intellectuelle</h2>
          <Typography>
            Le code et les dépendances restent soumis à leurs licences
            respectives. Les avis de licence et de copyright obligatoires sont
            conservés dans le dépôt public du projet.
          </Typography>
        </Box>
      </Stack>
    </>
  );
}
