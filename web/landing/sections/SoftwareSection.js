import React from "react";
import { OuterContainer } from "../components/OuterContainer";
import { InnerContainer } from "../components/InnerContainer";
import { makeStyles } from "@mui/styles";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import { LinkButton } from "../../common/LinkButton";
import { TOKRIZE_BLUE } from "common/utils/theme";

const useStyles = makeStyles((theme) => ({
  highlightedText: {
    color: TOKRIZE_BLUE,
  },
}));

export function SoftwareSection() {
  const classes = useStyles();

  return (
    <OuterContainer grayBackground>
      <InnerContainer>
        <Stack direction="column" rowGap={4}>
          <Typography variant="h3" component="h2">
            Je suis{" "}
            <span className={classes.highlightedText}>
              éditeur de logiciels
            </span>
            , comment intégrer Tokrize Temps Pro à mon organisation ?
          </Typography>
          <Box>
            <ul>
              <li>
                Une mise en conformité réglementaire de votre logiciel métier
              </li>
              <li>
                L’utilisation d’un seul logiciel par les entreprises : le vôtre
              </li>
              <li>Moins de gestion administrative pour vos clients</li>
            </ul>
          </Box>
          <LinkButton
            priority="primary"
            size="medium"
            to="/resources/home"
            target="_blank"
            rel="noopener noreferrer"
          >
            Découvrir les fonctions
          </LinkButton>
        </Stack>
      </InnerContainer>
    </OuterContainer>
  );
}
