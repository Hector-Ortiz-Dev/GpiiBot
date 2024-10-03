const { AttachmentBuilder } = require("discord.js");
const Canvas = require("canvas");
const { registerFont } = require("canvas");

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y); // Comenzar en la esquina superior izquierda, pero desplazado por el radio
  ctx.lineTo(x + width - radius, y); // Línea hacia la esquina superior derecha, menos el radio
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius); // Arco hacia abajo a la derecha
  ctx.lineTo(x + width, y + height - radius); // Línea hacia la esquina inferior derecha
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height); // Arco hacia la izquierda abajo
  ctx.lineTo(x + radius, y + height); // Línea hacia la esquina inferior izquierda
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius); // Arco hacia arriba a la izquierda
  ctx.lineTo(x, y + radius); // Línea hacia arriba
  ctx.quadraticCurveTo(x, y, x + radius, y); // Arco hacia la derecha arriba
  ctx.closePath();
  ctx.clip(); // Clip el rectángulo con bordes redondeados
}

module.exports = async (message, interaction) => {
  try {

    registerFont("src/fonts/MarkoOne.ttf", { family: "MarkoOne" }); // Register the font
    registerFont("src/fonts/genshin.ttf", { family: "Genshin Impact DRIP FONT" }); // Register the font
    registerFont("src/fonts/Khaenriah.ttf", { family: "Khaenriah" }); // Register the font

    // Function to apply text to the canvas
    const applyText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 40;

      do {
        ctx.font = `${(fontSize -= 10)}px MarkoOne`;
      } while (ctx.measureText(text).width > canvas.width - 500);

      return ctx.font;
    };

    // Function to apply big text to the canvas
    const bigText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 60;

      do {
        ctx.font = `${(fontSize -= 1)}px Genshin Impact DRIP FONT`;
      } while (ctx.measureText(text).width > 360); // Mientras el texto sea mayor al ancho del canvas

      return ctx.font;
    };

    // Function to apply abyss text to the canvas
    const abyssText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 40;

      do {
        ctx.font = `${(fontSize -= 1)}px Khaenriah`;
      } while (ctx.measureText(text).width > canvas.width - 50);

      return ctx.font;
    };

    const canvas = Canvas.createCanvas(1028, 468); // Create the canvas
    const ctx = canvas.getContext("2d"); // Create the context

    const background = await Canvas.loadImage(`src/images/welcomegpii.png`); // Load the background image

    const user = message.author; // Get the user

    ctx.drawImage(background, 0, 0, canvas.width, canvas.height); // Draw the background

    // Draw the text 'New Gpii Unlocked'
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = applyText(canvas, `New Gpii Unlocked`);
    ctx.fillText(`New Gpii Unlocked`, 204, 197);

    // Draw the user's name
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = bigText(canvas, `${user.username}`);
    ctx.fillText(`${user.username}`, 204, 248);

    // Draw the user's number 'Member no.##'
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = applyText(canvas, `Gpii no.${message.guild.memberCount}`);
    ctx.fillText(`Gpii no.${message.guild.memberCount}`, 204, 320);

    // Draw the Abyss user's name'
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = abyssText(canvas, `${user.username}`);
    ctx.fillText(`${user.username}`, 30, 40);

    // Draw the guild's name
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'right';
    ctx.font = applyText(canvas, `${message.guild.name}`);
    ctx.fillText(`${message.guild.name}`, 998, 438);

    // Draw stars
    const star = await Canvas.loadImage(`src/images/star.png`); // Load the star image

    const starX = 220.5 - 18.5; // Posición x de la estrella
    const starY = 272 - 18; // Posición y de la estrella

    ctx.drawImage(star, starX, starY, 37, 36); // Draw the star

    // Draw the user's avatar
    const imgX = 690 - 125; // Posición x del avatar
    const imgY = 234 - 125; // Posición y del avatar

    // Llamar la función para crear una máscara con bordes redondeados
    console.log("Dibujando cuadro redondeado para avatar");
    drawRoundedRect(ctx, imgX, imgY, 250, 250, 50); // posición (x, y), ancho, alto, radio de las esquinas

    // Load the user's avatar
    console.log("Obteniendo avatar de " + user.username);
    const avatar = await Canvas.loadImage(
      user.displayAvatarURL({ size: 1024, extension: "png" })
    ); 

    console.log("Dibujando avatar");
    ctx.drawImage(avatar, imgX, imgY, 250, 250); // Draw the avatar

    console.log("Enviando imagen"); // Log the message
    const attachment = new AttachmentBuilder(
      await canvas.toBuffer("image/png"),
      {
        // Create the attachment
        name: `welcome-${user.id}.png`,
      }
    );

    console.log("Enviando mensaje");
    message.channel.send({
      content: `El nuevo gpii <@${user.id}> se ha unido al servidor!`,
      files: [attachment],
    });
  } catch (error) {
    message.channel.send(
      "Error al ejectuar el comando >>> gpiwelcome\n" + error.message
    );
    console.log(error);
  }
};
