// Two mascots are approved, with their Blender and web models: Rosepetal and Cubit (the guide's Mascots page). Only their
// folders under downloads/mascots are served; the other proposals in marketing/assets/brand-proposals stay held back.
export const APPROVED_MASCOTS = Object.freeze(['rosepetal', 'cubit']);
const APPROVED_FILE = new RegExp(`(?:^|/)downloads/mascots(?:/(?:${APPROVED_MASCOTS.join('|')})(?:/(?!(?:.*/)?\\.\\.(?:/|$)).*)?|/${APPROVED_MASCOTS.join('-and-')}\\.webp)?$`);
export const MODEL_FILE = /\.(?:glb|gltf|blend|fbx|obj|stl|step|stp|iges|igs|3dm|3ds|dae|ply|usd[acz]?|sldprt|sldasm|x_t|x_b|dwg|dxf)(?:$|[?#])/i;
export const pending = Object.freeze({ mascots: 'Only Rosepetal and Cubit are approved. Other mascot proposals are held back.', illustrations: 'Held back. No illustration assets or proposals are published.', '3d-model': 'Pending a brand decision. Machine CAD and model files are not distributed. Use approved exterior renders with all guards closed.' });
export function allowedDownload(file) {
  if (APPROVED_FILE.test(file)) return true;
  return !MODEL_FILE.test(file) && !/(?:^|\/)(?:brand-proposals|mascots?|illustrations?)(?:\/|[._-])/i.test(file);
}
