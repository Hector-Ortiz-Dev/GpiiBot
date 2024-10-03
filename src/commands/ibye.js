const { AttachmentBuilder } = require("discord.js");
const Canvas = require("canvas");
const { registerFont } = require("canvas");

module.exports = async (message, interaction) => {
  try {
    registerFont("src/fonts/MarkoOne.ttf", { family: "MarkoOne" }); // Register the font
    registerFont("src/fonts/Khaenriah.ttf", { family: "Khaenriah" }); // Register the font
    registerFont("src/fonts/genshin.ttf", { family: "Genshin Impact DRIP FONT" }); // Register the font

    // Function to apply text to the canvas
    const applyText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 40;

      do {
        ctx.font = `${(fontSize -= 10)}px Genshin Impact DRIP FONT`;
      } while (ctx.measureText(text).width > canvas.width - 50);

      return ctx.font;
    };

    // Function to apply abyss text to the canvas
    const abyssText = (canvas, text) => {
      // Function to apply text to the canvas
      const ctx = canvas.getContext("2d");
      let fontSize = 70;

      do {
        ctx.font = `${(fontSize -= 1)}px Khaenriah`;
      } while (ctx.measureText(text).width > canvas.width - 50);

      return ctx.font;
    };

    const canvas = Canvas.createCanvas(1028, 468); // Create the canvas
    const ctx = canvas.getContext("2d"); // Create the context

    const background = await Canvas.loadImage(`src/images/leavegpii.png`); // Load the background image

    const user = message.author; // Get the user

    ctx.drawImage(background, 0, 0, canvas.width, canvas.height); // Draw the background
    
    // Draw the text 'User has left the server'
    ctx.fillStyle = '#f5563c';
    ctx.textAlign = 'center';
    ctx.font = abyssText(canvas, `${user.username} is dead`);
    ctx.fillText(`${user.username} is dead`, 514, 100);

    // Draw the text 'se ha perdido en el abismo'
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = applyText(canvas, `${user.username} se ha perdido en el abismo`);
    ctx.fillText(`${user.username} se ha perdido en el abismo`, 514, 420);

    const x = 519;
    const y = 239;

    // Draw the user's avatar
    const imgX = x - 100; // Posición x del avatar
    const imgY = y - 100; // Posición y del avatar

    // Draw the rounded avatar
    console.log("Dibujando avatar redondeado");
    ctx.beginPath();
    ctx.arc(x, y, 100, 0, Math.PI * 2, true);
    ctx.closePath();
    ctx.clip();

    // Load the user's avatar
    console.log("Obteniendo avatar de " + user.username);
    const avatar = await Canvas.loadImage(
      user.displayAvatarURL({ size: 1024, extension: "png" })
    ); 

    console.log("Dibujando avatar");
    ctx.drawImage(avatar, imgX, imgY, 200, 200); // Draw the avatar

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
      content: `<@${user.id}> se ha perdido en el abismo y dejó de ser un gpii.`,
      files: [attachment],
    });
  } catch (error) {
    message.channel.send(
      "Error al ejectuar el comando >> gpibye\n" + error.message
    );
    console.log(error);
  }
};
