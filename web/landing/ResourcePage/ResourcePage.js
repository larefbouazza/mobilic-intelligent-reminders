import React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { TokrizeHeader } from "../../common/Header";
import { Footer } from "../footer";
import { PaperContainerTitle } from "../../common/PaperContainer";
import { FaqCard } from "./FaqCard";
import {
  ControllerImage,
  ManagerImage,
  WorkerImage,
  SoftwareImage
} from "common/utils/icons";
import { IconCard } from "./IconCard";
import { resourcePagesClasses } from "./styles/ResourcePagesStyle";
import { LinkButton } from "../../common/LinkButton";
import { RegulationCard } from "./RegulationCard";
import { REGULATION_RULES } from "./RegulationRules";
import { usePageTitle } from "../../common/UsePageTitle";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { Main } from "../../common/semantics/Main";


export function ResourcePage() {
  usePageTitle("Documentation - Tokrize");
  const classes = resourcePagesClasses();

  return (
    <>
      <TokrizeHeader />
      <Main maxWidth={false} sx={{ marginBottom: 4 }}>
        <Container
          className={`${classes.container} ${classes.whiteSection}`}
          maxWidth={false}
        >
          <Container maxWidth="xl" className={classes.inner}>
            <PaperContainerTitle variant="h1" className={classes.title}>
              Bienvenue sur la page documentation
            </PaperContainerTitle>
            <Typography
              variant={"h3"}
              component="h2"
              className={classes.resourceSubtitle}
            >
              Je découvre Tokrize
            </Typography>
            <Grid container direction="row" alignItems="stretch" spacing={10}>
              <Grid item xs={12} sm={4}>
                <FaqCard
                  titleProps={{ component: "h3" }}
                  question="Qu'est ce que Tokrize ?"
                  answer="Tokrize est un outil numérique de saisie et de suivi du temps de travail."
                  link="https://tokrize.com/comprendre-ce-quest-tokrize/vos-questions-recurrentes"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <FaqCard
                  titleProps={{ component: "h3" }}
                  question="Qui est concerné par Tokrize ?"
                  answer="Toutes les entreprises de transport léger et de déménagement."
                  link="https://tokrize.com/comprendre-ce-quest-tokrize/vos-questions-recurrentes"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <FaqCard
                  titleProps={{ component: "h3" }}
                  question="Est-il possible de remplacer le livret individuel de contrôle par Tokrize ?"
                  answer="Oui, si vous utilisez Tokrize, vous n'avez pas besoin de continuer à remplir le LIC."
                  link="https://tokrize.com/comprendre-ce-quest-tokrize/securite-et-confidentialite-des-donnees"
                />
              </Grid>
            </Grid>
            <Button
              priority="secondary"
              size="small"
              className={classes.viewAllButton}
              linkProps={{
                href: "https://tokrize.com/",
                target: "_blank"
              }}
            >
              Accéder à la FAQ
            </Button>
          </Container>
        </Container>
        <Container
          className={`${classes.container} ${classes.whiteSection}`}
          maxWidth={false}
        >
          <Container maxWidth="xl" className={classes.inner}>
            <Typography
              variant={"h3"}
              component="h2"
              className={classes.resourceSubtitle}
            >
              Je cherche de la documentation pour m'aider à utiliser Tokrize
            </Typography>
            <Grid container direction="row" alignItems="stretch" spacing={10}>
              <Grid item xs={12} sm={3}>
                <IconCard
                  link="/resources/admin"
                  description="Documentation gestionnaire"
                  IconComponent={ManagerImage}
                  titleProps={{ component: "h3" }}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <IconCard
                  link="/resources/driver"
                  description="Documentation travailleur mobile"
                  IconComponent={WorkerImage}
                  titleProps={{ component: "h3" }}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <IconCard
                  link="/resources/controller"
                  description="Documentation contrôleur"
                  IconComponent={ControllerImage}
                  titleProps={{ component: "h3" }}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <IconCard
                  href="https://tokrize.com"
                  description="Documentation API"
                  IconComponent={SoftwareImage}
                  titleProps={{ component: "h3" }}
                />
              </Grid>
            </Grid>
          </Container>
        </Container>
        <Container
          className={`${classes.container} ${classes.whiteSection}`}
          maxWidth={false}
        >
          <Container maxWidth="xl" className={classes.inner}>
            <Typography
              variant={"h3"}
              component="h2"
              className={classes.resourceSubtitle}
            >
              Je cherche des informations sur la réglementation en vigueur dans
              le transport léger
            </Typography>
            <Grid container direction="row" alignItems="stretch" spacing={10}>
              {Object.values(REGULATION_RULES)
                .slice(0, 3)
                .map((rule, index) => (
                  <Grid item xs={12} sm={4} key={index}>
                    <RegulationCard
                      rule={rule}
                      titleProps={{ component: "h3" }}
                    />
                  </Grid>
                ))}
            </Grid>
            <LinkButton
              size="small"
              className={classes.viewAllButton}
              to="/resources/regulations"
            >
              Voir tous les seuils réglementaires
            </LinkButton>
          </Container>
        </Container>
      </Main>
      <Footer />
    </>
  );
}
