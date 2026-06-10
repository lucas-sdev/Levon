const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const imageDir = path.join(__dirname, "images");
const inputFilename = "profile.jpg";
const inputPath = path.join(imageDir, inputFilename);
const outputSizes = [320, 640, 1024];

if (!fs.existsSync(inputPath)) {
  console.error("Missing profile image:", inputPath);
  console.error("Please save your profile image as project/images/profile.jpg");
  process.exit(1);
}

async function generate() {
  try {
    for (const width of outputSizes) {
      const jpegOutput = path.join(imageDir, `profile-${width}.jpg`);
      const webpOutput = path.join(imageDir, `profile-${width}.webp`);

      await sharp(inputPath)
        .resize(width, width, { fit: "cover" })
        .jpeg({ quality: 80 })
        .toFile(jpegOutput);

      await sharp(inputPath)
        .resize(width, width, { fit: "cover" })
        .webp({ quality: 80 })
        .toFile(webpOutput);

      console.log(`Generated ${jpegOutput} and ${webpOutput}`);
    }

    console.log("\nResponsive profile image assets are ready.");
    console.log(
      "Use the existing <picture> markup in index.html to load the correct size.",
    );
  } catch (error) {
    console.error("Image generation failed:", error);
    process.exit(1);
  }
}

generate();
