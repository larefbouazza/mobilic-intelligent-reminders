self.addEventListener("push", function (event) {
  var payload = {};
  if (event.data) {
    try {
      payload = event.data.json();
    } catch (e) {
      payload = { title: "Tokrize Temps Pro", body: event.data.text() };
    }
  }

  var title = payload.title || "Tokrize Temps Pro";
  var safetyNotice =
    payload.data && payload.data.driver_safety
      ? "\n\n" + payload.data.driver_safety
      : "";
  var options = {
    body: (payload.body || "") + safetyNotice,
    icon: "/logos/logo192.png",
    badge: "/logos/logo48-maskable.png",
    data: payload.data || {},
    tag: payload.tag || "mobilic-notification",
    renotify: true,
    silent: false,
    requireInteraction: true,
    // Android may use this pattern when vibration is allowed for the browser
    // notification channel. iOS decides vibration from its own notification
    // and Focus settings.
    vibrate: payload.vibrate || [180, 90, 180, 90, 360]
  };

  // Intelligent reminders may provide OS-level actions. Existing campaign
  // payloads remain unchanged because actions are optional.
  var pushActions = payload.actions || (payload.data && payload.data.actions);
  if (Array.isArray(pushActions)) {
    options.actions = pushActions;
    // Keep the action map in notification.data so notificationclick can
    // resolve the pressed icon to its safe Mobilic deep link.
    options.data.actions = pushActions;
  }
  if (payload.data && payload.data.url) options.data.url = payload.data.url;

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();

  var data = event.notification.data || {};
  var action = (data.actions || []).find(function (item) {
    return item.action === event.action;
  });
  if (data.campaignId && data.clickToken) {
    fetch(
      "/api/campaign-click?c=" + data.campaignId + "&t=" + data.clickToken,
      { keepalive: true }
    ).catch(function () {});
  }

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clientList) {
      for (var client of clientList) {
        if (client.url.includes(self.location.origin) && "focus" in client) {
          return client.focus();
        }
      }
      return clients.openWindow(
        (action && action.url) || data.url || "/app"
      );
    })
  );
});
