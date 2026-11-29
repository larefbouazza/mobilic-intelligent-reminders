import React from "react";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { usePageTitle } from "../common/UsePageTitle";
import { FullPageComponent } from "./components/FullPageComponent";

export default function PrivacyPolicy() {
  return (
    <FullPageComponent>
      <PrivacyPolicyContent />
    </FullPageComponent>
  );
}

function PrivacyPolicyContent() {
  usePageTitle("Données personnelles - Tokrize Temps Pro");

  return (
    <>
      <h1>Protection des données personnelles</h1>
      <Stack direction="column" spacing={4}>
        <Box>
          <h2>Responsable du traitement</h2>
          <p>
            Tokrize Temps Pro est une solution indépendante éditée par Bouazza
            Laref. Tokrize n'est pas un service public et ne doit pas être
            présenté comme un produit officiel d'une administration.
          </p>
          <p>
            Pour toute demande relative à vos données, contactez-nous à{" "}
            <Link href="mailto:bouazzalaref@gmail.com">
              bouazzalaref@gmail.com
            </Link>.
          </p>
        </Box>
        <Box>
          <h2>Données traitées</h2>
          <ul>
            <li>identité, coordonnées et informations de connexion&nbsp;;</li>
            <li>informations d'entreprise et d'équipe&nbsp;;</li>
            <li>missions, horaires, pauses, indisponibilités et validations&nbsp;;</li>
            <li>informations techniques nécessaires à la sécurité et au support&nbsp;;</li>
            <li>localisation ou photographie uniquement lorsque la fonction est activée et autorisée.</li>
          </ul>
        </Box>
        <Box>
          <h2>Finalités et bases</h2>
          <p>
            Ces données servent à fournir le suivi du temps de travail,
            envoyer les rappels demandés, sécuriser les comptes, traiter les
            demandes d'assistance et améliorer la fiabilité du service. Les
            traitements reposent selon le cas sur l'exécution du service, le
            consentement, une obligation légale ou l'intérêt légitime de
            sécurité.
          </p>
        </Box>
        <Box>
          <h2>Notifications, localisation et appareil</h2>
          <p>
            Les notifications, le son, le vibreur, la localisation, la caméra
            et les fichiers ne sont utilisés que pour les fonctions demandées
            par l'utilisateur ou l'administrateur autorisé. Vous pouvez retirer
            les autorisations depuis les réglages de votre appareil, avec un
            impact possible sur certaines fonctions.
          </p>
        </Box>
        <Box>
          <h2>Durées de conservation</h2>
          <p>
            Les données sont conservées pendant la durée nécessaire à la
            fourniture du service, à la sécurité, au support et aux obligations
            légales applicables. Les durées exactes doivent être précisées dans
            le contrat ou le paramétrage de l'organisation avant un déploiement
            commercial.
          </p>
        </Box>
        <Box>
          <h2>Sous-traitants et transferts</h2>
          <p>
            Tokrize peut recourir à des prestataires d'hébergement, de
            messagerie, de notifications et de mesure d'erreurs. Leur liste,
            leur rôle, leur pays et les garanties applicables doivent être
            communiqués dans la documentation de la version effectivement
            déployée.
          </p>
        </Box>
        <Box>
          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander l'accès, la rectification, l'effacement, la
            limitation ou la portabilité de vos données, et vous opposer à
            certains traitements. Écrivez à{" "}
            <Link href="mailto:bouazzalaref@gmail.com">
              bouazzalaref@gmail.com
            </Link>{" "}
            en précisant votre demande et le compte concerné. Vous pouvez aussi
            saisir la CNIL si nécessaire.
          </p>
        </Box>
        <Box>
          <h2>Cookies et mesures d'audience</h2>
          <p>
            Les cookies strictement nécessaires au fonctionnement peuvent être
            utilisés sans consentement lorsque la loi le permet. Tout traceur
            non nécessaire doit être désactivé par défaut et soumis au
            consentement requis.
          </p>
        </Box>
      </Stack>
    </>
  );
}
