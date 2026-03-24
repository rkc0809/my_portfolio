const ffmpeg = require('ffmpeg-static');
const { execSync } = require('child_process');

try {
  console.log("Starting ffmpeg sequence optimization...");
  const cmd = `"${ffmpeg}" -framerate 15 -i "sequence/frame_%02d_delay-0.066s.png" -vf "scale=1280:-2" -c:v libwebp -lossless 0 -compression_level 6 -q:v 30 -loop 0 "public/sequence.webp"`;
  execSync(cmd, {stdio: 'inherit'});
  console.log("Successfully generated highly optimized sequence.webp!");
} catch (e) {
  console.error("FFmpeg error:", e.message);
}
