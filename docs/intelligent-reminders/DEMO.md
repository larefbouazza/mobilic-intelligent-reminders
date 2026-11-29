# Frontend demo checklist

Use a local API and synthetic account only.

1. Start the local API and set `REACT_APP_API_HOST` to its loopback URL.
2. Sign in as a synthetic company administrator.
3. Open company settings and confirm that **Alertes préventives** is off.
4. Enable it, configure start/end/break display times, and save.
5. Open the preventive-alert panel and verify that audit rows are visible.
6. Click a test reminder action and verify that it opens the original Tokrize
   flow without changing activity state by itself.

Do not test with production credentials or real worker records.
