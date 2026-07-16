self.addEventListener('notificationclick', function(event) {
  if (!event.action) return; // clicked body
  if(event.action === 'stop'){
    event.waitUntil(
      self.clients.matchAll().then(clients=>{
        clients.forEach(client => client.postMessage({command:'stopReminder'}));
      })
    );
    event.notification.close();
  }
});

self.addEventListener('push', function(event){
  // for future push notifications
});
