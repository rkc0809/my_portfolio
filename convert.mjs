import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function convertSequence() {
  const sequenceDir = path.join(process.cwd(), 'sequence');
  if (!fs.existsSync(sequenceDir)) {
    console.log("No sequence dir");
    return;
  }
  const files = fs.readdirSync(sequenceDir)
    .filter(f => f.endsWith('.png'))
    .sort()
    .map(f => path.join(sequenceDir, f));
    
  if (files.length === 0) return;

  console.log(`Found ${files.length} frames.`);

  try {
    // Sharp animated WebP uses pages
    await sharp(files[0], { animated: true })
      .webp({ quality: 80, effort: 4 })
      .composite(
        files.slice(1).map(file => ({
           input: file,
           blend: 'over'
        }))
      )
      .toFile('public/sequence.webp', { loop: 0, delay: 66 }); // loop 0 for infinite, delay roughly 66ms (15fps)
      
    // Note: Actually, sharp's composite doesn't create animated WebP properly this way from multiple images unless they are already animated frames, but let me use proper buffer array if needed, or better yet, I should use `gifencoder` or just CSS animation.
  } catch (e) {
    console.error(e);
  }
}

// Actually, since Sharp's support for CREATING animated webp from separate files is limited (it better supports reading a gif/webp and outputting), it might be better to serve the frames as CSS keyframes. I will test this.
convertSequence();
