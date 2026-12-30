cd C:\Users\iprec\Downloads\ecotrack-enhanced
@'
# EcoTrack
Log sustainability projects, track their progress and estimate your carbon footprint.

Built with React, Express and MongoDB. Runs locally.

## Run it
Needs Node.js 20.19 or newer and MongoDB.

1. In `ecotrack-backend-main`: `npm install`, then `npm start`
2. In a second terminal, in `ecotrack-frontend-main`: `npm install`, then `npm start`
3. Open http://localhost:3000
'@ | Set-Content README.md -Encoding ascii
git add README.md
git commit -m "Add project README"
git push
