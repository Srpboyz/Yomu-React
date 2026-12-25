# Yomu-React

**Yomu-React** is the web client included with the Yomu-Server extension.

## Install into Yomu-Server
A prebuilt copy is in `dist/`. Copy the dist folder to `yomuserver/routes/web/`
and rename it to `static`. Then go to `http://localhost:port`, `http://local-ip:port`,
`http://public-ip:port` (if port forwarded on your router)

## Develop
    npm install
    npm run dev      # /api is proxied to http://localhost:6969 (override with YOMU_SERVER)
    npm run build