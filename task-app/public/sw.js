const myfiles = [ 

        "/", 

        "/index.html", 

        "/manifest.json" ,
        "icon-192x192.png",

      ]
self.addEventListener("install", (event) => { 

  event.waitUntil( 

    caches.open("task-cache-v1").then((cache) => { 

      return cache.addAll(myfiles); 

    }) 

  ); 

}); 

  

self.addEventListener("fetch", (event) => { 

  event.respondWith( 

    caches.match(event.request).then((response) => { 

      return response || fetch(event.request); 

    }) 

  ); 

}); 