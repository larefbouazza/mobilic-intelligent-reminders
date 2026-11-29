import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ButtonBase from "@mui/material/ButtonBase";
import { makeStyles } from "@mui/styles";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ExploreIcon from "@mui/icons-material/Explore";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import PauseCircleFilledIcon from "@mui/icons-material/PauseCircleFilled";

const useStyles = makeStyles(theme => ({
  page: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #2f80ed 0%, #2766c4 100%)",
    color: "white",
    display: "flex",
    flexDirection: "column"
  },
  header: {
    padding: theme.spacing(3, 2, 1),
    textAlign: "center"
  },
  content: {
    maxWidth: 620,
    width: "100%",
    margin: "0 auto",
    padding: theme.spacing(2, 2, 5),
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  action: {
    borderRadius: 22,
    background: "white",
    color: "#172b4d",
    padding: theme.spacing(2),
    minHeight: 128,
    textAlign: "center",
    transition: "transform .15s ease, box-shadow .15s ease",
    "&:hover, &:focus-visible": {
      transform: "translateY(-2px)",
      boxShadow: "0 12px 24px rgba(0,0,0,.22)"
    }
  },
  icon: {
    color: "#2f80ed",
    fontSize: "2.5rem"
  },
  secondaryAction: {
    color: "white",
    border: "1px solid rgba(255,255,255,.8)",
    borderRadius: 18,
    padding: theme.spacing(1.5),
    minHeight: 66,
    textAlign: "center"
  },
  safety: {
    marginTop: theme.spacing(3),
    color: "#172b4d",
    backgroundColor: "#fff7db"
  }
}));

function ActionCard({ icon: Icon, label, onClick }) {
  const classes = useStyles();
  return (
    <ButtonBase className={classes.action} onClick={onClick} focusRipple>
      <Stack spacing={0.5} alignItems="center" sx={{ width: "100%" }}>
        <Icon className={classes.icon} />
        <Typography fontWeight={700}>{label}</Typography>
      </Stack>
    </ButtonBase>
  );
}

export default function IntelligentReminderGate({
  open,
  kind,
  onClose,
  onStartMission,
  onNotWorkingToday,
  selectedAction
}) {
  const classes = useStyles();
  const isStart = kind === "service-start";
  const isEnd = kind === "service-end";
  const title = isStart
    ? "Il est temps de commencer votre service."
    : isEnd
    ? "Avez-vous terminé votre service ?"
    : kind === "break-resume"
    ? "Votre pause prévue est terminée."
    : "Il est temps de prendre votre pause.";

  const choose = action => {
    if (action === "start" && onStartMission) onStartMission();
    if (action === "not-working" && onNotWorkingToday) onNotWorkingToday();
    if (onClose) onClose(action);
  };

  return (
    <Dialog
      fullScreen
      open={Boolean(open)}
      onClose={() => {}}
      disableEscapeKeyDown
      PaperProps={{ style: { background: "transparent" } }}
    >
      <Box className={classes.page} role="dialog" aria-modal="true">
        <Box className={classes.header}>
          <Typography variant="overline">MOBILIC · RAPPEL IMPORTANT</Typography>
          <Typography variant="h4" fontWeight={700}>
            {title}
          </Typography>
          {selectedAction && (
            <Typography variant="body2" sx={{ mt: 1 }}>
              Action sélectionnée depuis la notification : {selectedAction}
            </Typography>
          )}
        </Box>
        <DialogContent className={classes.content}>
          {isStart ? (
            <Stack spacing={2}>
              <Typography align="center">
                Choisissez l’action qui correspond à votre situation réelle.
                Cette fenêtre reste affichée jusqu’à votre choix.
              </Typography>
              <ActionCard
                icon={PlayArrowIcon}
                label="Commencer une mission"
                onClick={() => choose("start")}
              />
              <ActionCard
                icon={ExploreIcon}
                label="Démarrer une tournée"
                onClick={() => choose("start")}
              />
              <ButtonBase
                className={classes.secondaryAction}
                onClick={() => choose("not-working")}
                focusRipple
              >
                <Stack direction="row" spacing={1} justifyContent="center" alignItems="center" sx={{ width: "100%" }}>
                  <EventBusyIcon />
                  <Typography>Je ne travaille pas aujourd’hui</Typography>
                </Stack>
              </ButtonBase>
            </Stack>
          ) : (
            <Stack spacing={2}>
              <Typography align="center">
                Sélectionnez une seule action. Le rappel disparaîtra après
                votre choix et Mobilic vérifiera l’état avant d’ouvrir le flux
                original.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <ActionCard
                  icon={isEnd ? CheckCircleIcon : PauseCircleFilledIcon}
                  label={isEnd ? "Terminer mon service" : "Commencer ma pause"}
                  onClick={() => choose("confirm")}
                />
                <ActionCard
                  icon={AccessTimeIcon}
                  label={isEnd ? "Je travaille encore" : "Me rappeler plus tard"}
                  onClick={() => choose("later")}
                />
                <ActionCard
                  icon={CheckCircleIcon}
                  label={isEnd ? "Me rappeler dans 10 min" : "J’ai déjà pris ma pause"}
                  onClick={() => choose("done")}
                />
              </Stack>
            </Stack>
          )}
          <Alert severity="warning" className={classes.safety}>
            Ne manipulez pas votre téléphone en conduisant. Arrêtez-vous dans
            un endroit sûr avant de répondre.
          </Alert>
        </DialogContent>
      </Box>
    </Dialog>
  );
}
