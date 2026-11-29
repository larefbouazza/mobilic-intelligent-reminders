import React from "react";
import { ControllerHelpCard } from "../home/ControllerHelpCard";
import Stack from "@mui/material/Stack";
import { makeStyles } from "@mui/styles";
import classNames from "classnames";
import Typography from "@mui/material/Typography";

const useStyles = makeStyles(theme => ({
  content: {
    marginTop: theme.spacing(4)
  },
  helpCard: {
    padding: theme.spacing(2)
  },
  presentTokrize: {
    marginTop: theme.spacing(4),
    padding: theme.spacing(2)
  },
  qrCode: {
    textAlign: "center"
  }
}));

export function InfoHoraireServiceController() {
  const classes = useStyles();

  return [
    <Stack key={0} spacing={2} className={classes.content}>
      <Typography>
        Vérifiez que l'horaire de service présenté est recevable :
      </Typography>
      <div className={classes.helpCard}>
        <ControllerHelpCard
          iconName="fr-icon-question-fill"
          title="FAQ"
          description="Les horaires de service sont-ils recevables ?"
          linkTo="https://tokrize.com/legal-notices"
        />
      </div>
      <p>
        Si l'horaire de service n'est pas recevable, vous pouvez constater une
        infraction directement dans votre système de contrôle habituel.
      </p>
    </Stack>,
      <Stack
        key={1}
        spacing={2}
        className={classNames(
          "fr-background-alt--blue-france",
          classes.presentTokrize
        )}
      >
        <div>
          <h6>Besoin d'aide avec Tokrize&nbsp;?</h6>
          <p>Consultez la documentation Tokrize Temps Pro ou contactez votre administrateur.</p>
        </div>
      </Stack>
  ];
}
