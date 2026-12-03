self.addEventListener("push", (event) => {
  if (!event.data) return;
  let data = { title: "Sfera", body: "Новое событие", url: "./" };
  try {
    data = Object.assign(data, event.data.json());
  } catch (e) {
    data.body = event.data.text();
  }

  const options = {
    body: data.body,
    icon: "./logo.svg",
    badge: "./logo.svg",
    data: { url: data.url || "./" },
    vibrate: [120, 60, 120]
  };

  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
