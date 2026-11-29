import React from "react";
import { OuterContainer } from "../components/OuterContainer";
import { InnerContainer } from "../components/InnerContainer";
import { makeStyles } from "@mui/styles";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { Card } from "@codegouvfr/react-dsfr/Card";
import AdminSvg from "common/assets/images/landing/self-training.svg";
import SoftwareSvg from "common/assets/images/landing/flow-settings.svg";
import { Box } from "@mui/material";
import { LinkButton } from "../../common/LinkButton";
import { TOKRIZE_BLUE } from "common/utils/theme";

const useStyles = makeStyles((theme) => ({
  highlightedText: {
    color: TOKRIZE_BLUE,
  },
  imageContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    height: "150px",
    width: "150px",
  }
}));

const ImageContainer = (url) => {
  const classes = useStyles();

  return (
    <Box position="relative" margin="auto" height="100%" width="100%">
      <img src={url} alt="" className={classes.imageContainer} />
    </Box>
  );
};

export function AdminSection() {
  const classes = useStyles();

  return (
    <OuterContainer>
      <InnerContainer>
        <Typography variant="h3" component="h2" mb={{ xs: 4, sm: 6 }}>
          Je suis <span className={classes.highlightedText}>gestionnaire</span>,
          comment démarrer avec Tokrize ?
        </Typography>
        <Stack
          direction={{ xs: "column", lg: "row" }}
          gap={2}
          justifyContent="space-between"
          alignItems="center"
          columnGap={4}
        >
          <Card
            background
            desc={
              <ul>
                <li>Je crée mon compte Tokrize</li>
                <li>
                  J’invite mes salariés et ils saisissent leur temps de travail
                </li>
                <li>
                  Je suis les temps de travail de mes salariés depuis mon espace
                  Tokrize et je les valide
                </li>
              </ul>
            }
            imageAlt="J’utilise Tokrize directement"
            imageComponent={ImageContainer(AdminSvg)}
            size="medium"
            title="J’utilise Tokrize directement"
            titleAs="h3"
            footer={
              <LinkButton
                priority="primary"
                size="medium"
                to="/signup/role_selection"
                target="_blank"
                rel="noopener noreferrer"
              >
                Créer mon espace Tokrize
              </LinkButton>
            }
            className="blue"
            style={{ maxWidth: "565px" }}
          />
          <Typography
            color="#161616"
            variant="h4"
            component="div"
            fontSize="1.5rem"
          >
            ou
          </Typography>
          <Card
            background
            desc={
              <ul>
                <li>Je crée mon compte Tokrize</li>
                <li>J'interconnecte mon logiciel métier avec Tokrize</li>
                <li>
                  Les saisies sur mon logiciel métier sont automatiquement
                  synchronisées (pas de double saisie)
                </li>
              </ul>
            }
            imageAlt="J’utilise un logiciel métier interconnecté"
            imageComponent={ImageContainer(SoftwareSvg)}
            footer={
              <LinkButton
                priority="primary"
                size="medium"
                to="/legal-notices"
                target="_blank"
                rel="noopener noreferrer"
              >
                Me renseigner
              </LinkButton>
            }
            size="medium"
            title="J’utilise un logiciel métier interconnecté"
            titleAs="h3"
            className="green"
            style={{ maxWidth: "565px" }}
          />
        </Stack>
      </InnerContainer>
    </OuterContainer>
  );
}
