const fs = require('fs');

const buf = fs.readFileSync('public/suit.glb');
const jsonLen = buf.readUInt32LE(12);
const json = JSON.parse(buf.slice(20, 20 + jsonLen).toString('utf8'));

// Show root node matrix
const root = json.nodes[0];
console.log('Root node:', root.name);
if (root.matrix) {
  console.log('Matrix (column-major):', root.matrix);
  // Convert to row-major for readability
  const m = root.matrix;
  console.log('Row-major:');
  console.log(`  [${m[0].toFixed(6)}, ${m[4].toFixed(6)}, ${m[8].toFixed(6)}, ${m[12].toFixed(6)}]`);
  console.log(`  [${m[1].toFixed(6)}, ${m[5].toFixed(6)}, ${m[9].toFixed(6)}, ${m[13].toFixed(6)}]`);
  console.log(`  [${m[2].toFixed(6)}, ${m[6].toFixed(6)}, ${m[10].toFixed(6)}, ${m[14].toFixed(6)}]`);
  console.log(`  [${m[3].toFixed(6)}, ${m[7].toFixed(6)}, ${m[11].toFixed(6)}, ${m[15].toFixed(6)}]`);
}
if (root.scale) console.log('Scale:', root.scale);
if (root.translation) console.log('Translation:', root.translation);

// Node 1
const n1 = json.nodes[1];
console.log('\nNode 1:', n1.name);
if (n1.matrix) console.log('Matrix:', n1.matrix);
if (n1.scale) console.log('Scale:', n1.scale);
if (n1.translation) console.log('Translation:', n1.translation);
if (n1.rotation) console.log('Rotation:', n1.rotation);

// Overall model bounds (compute from all meshes)
let minX = Infinity, maxX = -Infinity;
let minY = Infinity, maxY = -Infinity;
let minZ = Infinity, maxZ = -Infinity;

json.meshes.forEach((m) => {
  const acc = json.accessors[m.primitives[0].attributes.POSITION];
  if (acc.min && acc.max) {
    minX = Math.min(minX, acc.min[0]); maxX = Math.max(maxX, acc.max[0]);
    minY = Math.min(minY, acc.min[1]); maxY = Math.max(maxY, acc.max[1]);
    minZ = Math.min(minZ, acc.min[2]); maxZ = Math.max(maxZ, acc.max[2]);
  }
});

console.log('\nOVERALL BOUNDS (local mesh coords):');
console.log(`  X: ${minX.toFixed(1)} to ${maxX.toFixed(1)} (width: ${(maxX-minX).toFixed(1)})`);
console.log(`  Y: ${minY.toFixed(1)} to ${maxY.toFixed(1)} (depth: ${(maxY-minY).toFixed(1)})`);
console.log(`  Z: ${minZ.toFixed(1)} to ${maxZ.toFixed(1)} (height: ${(maxZ-minZ).toFixed(1)})`);
console.log(`\nCenter: [${((minX+maxX)/2).toFixed(1)}, ${((minY+maxY)/2).toFixed(1)}, ${((minZ+maxZ)/2).toFixed(1)}]`);

// Materials summary
console.log('\nMATERIALS:');
json.materials.forEach((m, i) => {
  const meshCount = json.meshes.filter((mesh) => mesh.primitives[0].material === i).length;
  const totalVerts = json.meshes.filter((mesh) => mesh.primitives[0].material === i)
    .reduce((sum, mesh) => sum + json.accessors[mesh.primitives[0].attributes.POSITION].count, 0);
  console.log(`  ${i}: "${m.name}" → ${meshCount} meshes, ${totalVerts} verts`);
});
