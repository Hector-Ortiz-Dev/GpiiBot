const path = require("node:path");
const { AttachmentBuilder } = require("discord.js");
const Canvas = require("canvas");
const { registerFont } = require("canvas");

const FONTS_DIR = path.join(__dirname, "../../shared/assets/fonts");
const IMAGES_DIR = path.join(__dirname, "../../shared/assets/images");

// Registrar fuentes una sola vez
try {
  registerFont(path.join(FONTS_DIR, "MarkoOne.ttf"), { family: "MarkoOne" });
  registerFont(path.join(FONTS_DIR, "genshin.ttf"), {
    family: "Genshin Impact DRIP FONT",
  });
  registerFont(path.join(FONTS_DIR, "Khaenriah.ttf"), { family: "Khaenriah" });
  console.log("Fuentes cargadas correctamente para Canvas.");
} catch (error) {
  console.error("Error al registrar las fuentes:", error);
}

// --- Funciones de utilidad de Canvas ---

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.clip();
}

const applyText = (canvas, text, family, initialSize, maxWidth) => {
  const ctx = canvas.getContext("2d");
  let fontSize = initialSize;
  do {
    ctx.font = `${(fontSize -= 1)}px ${family}`;
  } while (ctx.measureText(text).width > maxWidth);
  return ctx.font;
};

// --- Generadores de Imágenes ---

async function createWelcomeImage(member) {
  const canvas = Canvas.createCanvas(1028, 468);
  const ctx = canvas.getContext("2d");

  const background = await Canvas.loadImage(
    path.join(IMAGES_DIR, "welcomegpii.png")
  );
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

  // Draw 'New Character'
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "left";
  ctx.font = applyText(
    canvas,
    `New Character`,
    "MarkoOne",
    30,
    canvas.width - 500
  );
  ctx.fillText(`New Character`, 204, 197);

  // Draw user's name
  ctx.font = applyText(
    canvas,
    member.user.username,
    "Genshin Impact DRIP FONT",
    60,
    360
  );
  ctx.fillText(member.user.username, 204, 248);

  // Draw 'Abyss' user's name
  ctx.font = applyText(
    canvas,
    member.user.username,
    "Khaenriah",
    40,
    canvas.width - 50
  );
  ctx.fillText(member.user.username, 30, 40);

  // Draw guild name
  ctx.textAlign = "right";
  ctx.font = applyText(
    canvas,
    member.guild.name,
    "MarkoOne",
    40,
    canvas.width - 500
  );
  ctx.fillText(member.guild.name, 998, 438);

  // Draw star
  const star = await Canvas.loadImage(path.join(IMAGES_DIR, "star.png"));
  ctx.drawImage(star, 220.5 - 18.5, 282 - 18, 37, 36);

  // Draw user's avatar
  const avatar = await Canvas.loadImage(
    member.displayAvatarURL({ size: 1024, extension: "png" })
  );
  const imgX = 690 - 125;
  const imgY = 234 - 125;
  drawRoundedRect(ctx, imgX, imgY, 250, 250, 50);
  ctx.drawImage(avatar, imgX, imgY, 250, 250);

  return new AttachmentBuilder(await canvas.toBuffer("image/png"), {
    name: `welcome-${member.id}.png`,
  });
}

async function createLeaveImage(member) {
  const canvas = Canvas.createCanvas(1028, 468);
  const ctx = canvas.getContext("2d");

  const background = await Canvas.loadImage(
    path.join(IMAGES_DIR, "leavegpii.png")
  );
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

  // Draw 'User is dead'
  ctx.fillStyle = "#f5563c";
  ctx.textAlign = "center";
  ctx.font = applyText(
    canvas,
    `${member.user.username} is dead`,
    "Khaenriah",
    70,
    canvas.width - 50
  );
  ctx.fillText(`${member.user.username} is dead`, 514, 100);

  // Draw 'se ha perdido en el abismo'
  ctx.fillStyle = "#ffffff";
  ctx.font = applyText(
    canvas,
    `${member.user.username} se ha perdido en el abismo`,
    "Genshin Impact DRIP FONT",
    40,
    canvas.width - 50
  );
  ctx.fillText(`${member.user.username} se ha perdido en el abismo`, 514, 420);

  // Draw user's avatar
  const avatar = await Canvas.loadImage(
    member.displayAvatarURL({ size: 1024, extension: "png" })
  );
  const x = 519;
  const y = 239;
  const imgX = x - 100;
  const imgY = y - 100;

  ctx.beginPath();
  ctx.arc(x, y, 100, 0, Math.PI * 2, true);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(avatar, imgX, imgY, 200, 200);

  return new AttachmentBuilder(await canvas.toBuffer("image/png"), {
    name: `byebye-${member.id}.png`,
  });
}

module.exports = { createWelcomeImage, createLeaveImage };
