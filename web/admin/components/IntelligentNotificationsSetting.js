import React from "react";
import { Box, Stack } from "@mui/material";
import { Input } from "../../common/forms/Input";
import { SimpleToggleSetting } from "./Setting";

const DEFAULT_CONFIG = {
  timezone: "Europe/Paris",
  startTime: "08:00",
  endTime: "17:00",
  breakReminderTime: "12:00",
  breakDurationMinutes: 60,
  reminderIntervalsMinutes: [5, 10],
  managerEscalationDelayMinutes: 30,
  workDays: [0, 1, 2, 3, 4]
};

function normalizeConfig(config) {
  const source = config || {};
  return {
    ...DEFAULT_CONFIG,
    startTime: source.startTime || source.start_time || DEFAULT_CONFIG.startTime,
    endTime: source.endTime || source.end_time || DEFAULT_CONFIG.endTime,
    breakReminderTime:
      source.breakReminderTime ||
      source.break_reminder_time ||
      DEFAULT_CONFIG.breakReminderTime,
    breakDurationMinutes:
      source.breakDurationMinutes ||
      source.break_duration_minutes ||
      DEFAULT_CONFIG.breakDurationMinutes,
    reminderIntervalsMinutes:
      source.reminderIntervalsMinutes ||
      source.reminder_intervals_minutes ||
      DEFAULT_CONFIG.reminderIntervalsMinutes,
    managerEscalationDelayMinutes:
      source.managerEscalationDelayMinutes ||
      source.manager_escalation_delay_minutes ||
      DEFAULT_CONFIG.managerEscalationDelayMinutes,
    workDays: source.workDays || source.work_days || DEFAULT_CONFIG.workDays
  };
}
function serializeConfig(config) {
  return {
    timezone: "Europe/Paris",
    start_time: config.startTime,
    end_time: config.endTime,
    break_reminder_time: config.breakReminderTime,
    break_duration_minutes: Number(config.breakDurationMinutes),
    reminder_intervals_minutes: config.reminderIntervalsMinutes,
    manager_escalation_delay_minutes: Number(
      config.managerEscalationDelayMinutes
    ),
    work_days: config.workDays
  };
}

export default function IntelligentNotificationsSetting({
  enabled,
  config,
  submitSettingChange
}) {
  const [localConfig, setLocalConfig] = React.useState(() =>
    normalizeConfig(config)
  );

  React.useEffect(() => {
    setLocalConfig(normalizeConfig(config));
  }, [config]);

  async function updateConfig(name, value) {
    const next = { ...localConfig, [name]: value };
    setLocalConfig(next);
    await submitSettingChange(
      "intelligentNotificationsConfig",
      serializeConfig(next)
    );
  }

  return (
    <Stack spacing={2} sx={{ width: "100%" }}>
      <SimpleToggleSetting
        name="intelligentNotificationsEnabled"
        label="Notifications et rappels intelligents"
        value={Boolean(enabled)}
        description="Prototype désactivé par défaut : les rappels proposent une action et n'enregistrent jamais une activité à la place du salarié. Les seuils réglementaires restent ceux de Mobilic."
        submitSettingChange={submitSettingChange}
      />
      {enabled && (
        <Box sx={{ maxWidth: 480, pl: 1 }}>
          <p className="fr-text--sm">
            Horaires indicatifs pour les salariés de cette entreprise. Les
            absences, jours non travaillés, activités réelles et règles
            applicables restent prioritaires.
          </p>
          <Stack spacing={1}>
            <Input
              label="Début de service indicatif"
              nativeInputProps={{
                type: "time",
                value: localConfig.startTime,
                onChange: event =>
                  setLocalConfig({
                    ...localConfig,
                    startTime: event.target.value
                  }),
                onBlur: () => updateConfig("startTime", localConfig.startTime)
              }}
            />
            <Input
              label="Fin de service indicative"
              nativeInputProps={{
                type: "time",
                value: localConfig.endTime,
                onChange: event =>
                  setLocalConfig({
                    ...localConfig,
                    endTime: event.target.value
                  }),
                onBlur: () => updateConfig("endTime", localConfig.endTime)
              }}
            />
            <Input
              label="Premier rappel de pause"
              nativeInputProps={{
                type: "time",
                value: localConfig.breakReminderTime,
                onChange: event =>
                  setLocalConfig({
                    ...localConfig,
                    breakReminderTime: event.target.value
                  }),
                onBlur: () =>
                  updateConfig("breakReminderTime", localConfig.breakReminderTime)
              }}
            />
            <Input
              label="Durée de pause attendue (minutes)"
              nativeInputProps={{
                type: "number",
                min: 1,
                max: 240,
                value: localConfig.breakDurationMinutes,
                onChange: event =>
                  setLocalConfig({
                    ...localConfig,
                    breakDurationMinutes: Number(event.target.value)
                  }),
                onBlur: () =>
                  updateConfig(
                    "breakDurationMinutes",
                    localConfig.breakDurationMinutes
                  )
              }}
            />
          </Stack>
        </Box>
      )}
    </Stack>
  );
}
