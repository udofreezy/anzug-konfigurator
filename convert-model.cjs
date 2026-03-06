#!/usr/bin/env node

/**
 * Converts downloaded OBJ/GLTF models to suit.glb for the Anzug Konfigurator.
 *
 * Usage:
 *   node convert-model.cjs path/to/model.obj
 *   node convert-model.cjs path/to/scene.gltf
 *   node convert-model.cjs path/to/model.glb   (just copies)
 *
 * The converted file is placed at public/suit.glb
 */

const fs = require('fs');
const path = require('path');

const input = process.argv[2];
if (!input) {
  console.log('Usage: node convert-model.cjs <model-file>');
  console.log('');
  console.log('Supported formats: .obj, .gltf, .glb');
  console.log('');
  console.log('Download the model from:');
  console.log('  Sketchfab: https://sketchfab.com/3d-models/man-black-business-suit-7a669a06fb954d459985ccaa98672177');
  console.log('  CGTrader:  https://www.cgtrader.com/free-3d-models/character/clothing/man-black-business-suit');
  process.exit(1);
}

const ext = path.extname(input).toLowerCase();
const dest = path.join(__dirname, 'public', 'suit.glb');

async function main() {
  if (ext === '.glb') {
    // Just copy
    fs.copyFileSync(input, dest);
    console.log(`Copied ${input} -> ${dest}`);
    console.log('Done! Restart the dev server or refresh the page.');
  } else if (ext === '.obj') {
    try {
      const obj2gltf = require('obj2gltf');
      console.log(`Converting ${input} to GLB...`);
      const glb = await obj2gltf(input, { binary: true });
      fs.writeFileSync(dest, Buffer.from(glb));
      console.log(`Converted! Output: ${dest} (${(fs.statSync(dest).size / 1024 / 1024).toFixed(1)} MB)`);
      console.log('Done! Restart the dev server or refresh the page.');
    } catch (e) {
      console.error('Error converting OBJ:', e.message);
      console.log('Make sure obj2gltf is installed: npm install -D obj2gltf');
    }
  } else if (ext === '.gltf') {
    // GLTF is a multi-file format. We need gltf-pipeline to convert to GLB.
    try {
      const gltfPipeline = require('gltf-pipeline');
      console.log(`Converting ${input} to GLB...`);
      const gltfData = JSON.parse(fs.readFileSync(input, 'utf8'));
      const dir = path.dirname(input);

      // Read external buffers
      if (gltfData.buffers) {
        for (const buf of gltfData.buffers) {
          if (buf.uri && !buf.uri.startsWith('data:')) {
            const bufPath = path.resolve(dir, buf.uri);
            buf.uri = 'data:application/octet-stream;base64,' + fs.readFileSync(bufPath).toString('base64');
          }
        }
      }

      // Read external images
      if (gltfData.images) {
        for (const img of gltfData.images) {
          if (img.uri && !img.uri.startsWith('data:')) {
            const imgPath = path.resolve(dir, img.uri);
            const imgExt = path.extname(img.uri).toLowerCase();
            const mime = imgExt === '.png' ? 'image/png' : 'image/jpeg';
            img.uri = `data:${mime};base64,` + fs.readFileSync(imgPath).toString('base64');
          }
        }
      }

      const result = await gltfPipeline.gltfToGlb(gltfData);
      fs.writeFileSync(dest, result.glb);
      console.log(`Converted! Output: ${dest} (${(fs.statSync(dest).size / 1024 / 1024).toFixed(1)} MB)`);
      console.log('Done! Restart the dev server or refresh the page.');
    } catch (e) {
      console.error('Error converting GLTF:', e.message);
      console.log('Install gltf-pipeline: npm install -D gltf-pipeline');
    }
  } else {
    console.error(`Unsupported format: ${ext}. Use .obj, .gltf, or .glb`);
  }
}

main().catch(console.error);
