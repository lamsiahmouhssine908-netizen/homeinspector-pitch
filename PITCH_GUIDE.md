# HomeInspector — Présentation Interactive 3D (`/pitch`)

## Démarrage rapide (Mac — 100% Offline)
```bash
npm install
npm run dev
```
Ouvrez `http://localhost:3000/pitch` puis appuyez sur **`F`** pour le plein écran.

## Contrôles Live Présentateur (Clavier & Clicker)
- `→` / `Espace` / `PageDown` : Camera Stop suivant
- `←` / `PageUp` / `Backspace` : Camera Stop précédent
- `Shift + →` / `Shift + ←` : Sauter directement à la slide suivante / précédente
- `G` : Grille rapide des 14 scènes (Intro 3D + Slides 1 à 13)
- `F` : Plein écran
- `D` : Basculer thème (Auto scène / Clair / Sombre)
- `?` : Aide raccourcis

## Intégration Vidéo Drone Blender (`FSBM-V6`)
Depuis le dossier contenant `FSBM-V6.blend` :
```bash
# Aperçu rapide (720p EEVEE Next)
/Applications/Blender.app/Contents/MacOS/Blender --disable-autoexec -b FSBM-V6.blend --python-exit-code 1 -P scripts/fsbm_drone_pitch.py -- --preview

# Rendu final 1080p Cycles + Metal + OpenImageDenoise (Intro + Outro)
/Applications/Blender.app/Contents/MacOS/Blender --disable-autoexec -b FSBM-V6.blend --python-exit-code 1 -P scripts/fsbm_drone_pitch.py -- --samples 40 --outro
```
Copiez ensuite `fsbm-drone.mp4` et `fsbm-drone-outro.mp4` dans `public/pitch/fsbm/`.
Sans MP4, `/pitch` bascule automatiquement sur les séquences 2.5D haute qualité basées sur les rendus Cycles déjà embarqués.
