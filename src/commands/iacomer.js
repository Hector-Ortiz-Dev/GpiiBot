const { EmbedBuilder } = require("discord.js");
const color = require("../../colors.json");

console.log(color);

module.exports = async (message, client) => {
  try {
    const user = message.mentions.users.first() || message.author;
    const images = [
      "https://safebooru.org//samples/4619/sample_632925187d0eb7aeb52803c17806372de74dfc9d.jpg?4828544",
      "https://safebooru.org//images/4358/2e447a8af569251251e7cfc492fddcd6d4218a32.jpg?4547630",
      "https://safebooru.org//samples/4342/sample_f06b34667bb39251e0a4611002c2cf1e474572fd.jpg?4530871",
      "https://safebooru.org//images/4311/a10353f82333d758c568bef558a59a42b3c96a5a.jpg?4500375",
      "https://safebooru.org//samples/4231/sample_0aa499873fbc1483c666fb96714fe5c9718cea7c.jpg?4418761",
      "https://safebooru.org//samples/4100/sample_71c37feb91836686a92b606646bc19962e9a9ba6.jpg?4284862",
      "https://safebooru.org//images/4090/91d56341aad2f5f2cb68c3ed9427572a2418100e.png?4275653",
      "https://safebooru.org//images/4062/a6bd9f6491f8b3f80bf98e235daaa911ebef472a.jpg?4245195",
      "https://safebooru.org//samples/4037/sample_cd4e6fb9d0d0cd16c522fa6c69c5c6e150ca36c4.jpg?4218550",
      "https://safebooru.org//images/3994/3f27a6f1f51ec6f82e67626be4888e6be5949f56.jpg?4173880",
      "https://safebooru.org//images/3949/e5cece83785716105084d7810a558af62faf32df.jpg?4126047",
      "https://safebooru.org//images/3885/e3118f01a68487f083b3c0a7c40bac298e898700.jpg",
      "https://safebooru.org//images/3880/14be49aaa6705ad48cf6c20ecf1c62115993a6f0.jpg?4055896",
      "https://safebooru.org//images/3858/640c74079125afb337f3a31623c000b3da8cac91.png?4033010",
      "https://safebooru.org//images/3806/5364b75313e42ee0add8dd6eaba7a3f3953121d5.png",
      "https://safebooru.org//images/3805/143f1e7d100c13131ac763bc9c734feb3fb15309.jpg",
      "https://safebooru.org//images/3753/16a38f2a9419fc35a4676a5f686277ea536aafe0.jpg?3919985",
      "https://safebooru.org//images/2815/ca1fb7fcce83b94e704575454d0220988104c0f7.jpg",
      "https://safebooru.org//images/3684/6c34508080eb2cbc80ad6622ac98624fbaf624de.png",
      "https://safebooru.org//images/3583/fd341f84454a0cd88e239afeca3d082cac9af2d0.jpg?3731288",
      "https://safebooru.org//images/3502/e98934c05df42cf0ee051dea9b29f4f2e0c6fead.jpg",
      "https://safebooru.org//images/3534/9384a36ac87e37f579f9f9d16cb9a251aa33c42e.png",
      "https://safebooru.org//images/3404/7a6194acb8e442ffb6b87556a4d07d85ffbadde1.jpg",
      "https://safebooru.org//images/3490/6bbdd596f8b588d07771e46d6fca742497efe2f2.png",
      "https://safebooru.org//images/3455/647c25e3957f27e774748eedd3c103f270eaa52d.png?3594178",
      "https://safebooru.org//images/3406/ae3b4a0886cbe370f2d414f50c49a4b813aa4c68.jpg?3543264",
      "https://safebooru.org//images/2941/37e5683d05239c020f176e4077a8799942d8f5e3.png",
      "https://safebooru.org//images/3034/4f6f60463b9be45c411433466c48c7d70719594a.jpg",
      "https://safebooru.org//images/3104/68eabc7598e5940764f698b01b989145376fe680.jpg?3230835",
      "https://safebooru.org//images/3195/7c6e0674a86f7beb9c64817188719ea8317c9129.jpg",
      "https://safebooru.org//images/3372/f51076ba617e0a057e843b75db2ca44bec513dcb.png",
      "https://safebooru.org//images/2459/92733b8aa5252cd3aebf197b33d49cb09a9549af.png?2560756",
      "https://safebooru.org//images/2401/c6bcfd51d44c1cebaeff9e1834a541a31ec0e74d.png?2501638",
      "https://safebooru.org//images/2350/bd952a45b3a9174e98b519c81e53ec7a8dbf54c1.jpg?2458190",
      "https://safebooru.org//images/1988/edd02827ee1761df95d37c431c46e51168ba3d98.jpg?2073746",
      "https://safebooru.org//images/1935/e95a9037329c184086255f53ace1e1586043a1b9.gif?2017634",
      "https://safebooru.org//images/1902/dee962b3bf5432c26c910c4507ecb35b3ca5de72.jpg",
      "https://safebooru.org//images/1801/b993feb06a535d5afabf13bcd355f1092d84ce33.jpg?1883762",
      "https://safebooru.org//images/1845/abd11c53dd6ce3e1f66a4ba9c8479e353cb35242.jpg",
      "https://safebooru.org//images/1779/8448f00d98a4f59cd4343af022d969b451ae968a.jpg?1861689",
      "https://safebooru.org//images/1594/ff7d73a9df15e30d4feaa91c84f58498f2f0b879.png?1669355",
      "https://safebooru.org//images/1559/3d28d1cae1af67ec128e75c0abbcf95392bc7400.png?1633522",
      "https://safebooru.org//images/1515/5c1d01962b3b4ce78ed72b13088aea20b1e91c40.jpg?1587216",
      "https://safebooru.org//images/1492/d6b2a054cb5f73665a2a13f439fb8bf347dec736.jpg?1562251",
      "https://safebooru.org//images/1467/070e03f0efb0fe7ae3ccb2ed32f86f8bdbaa1f9f.jpg?1536232",
      "https://safebooru.org//images/1403/82b1a7379eed95304ab80ba4037bacfcda9cfd04.png?1470183",
      "https://safebooru.org//images/1375/6d337caba64f011b0938cf5e70c7a0d6f76b88ee.jpg?1441209",
      "https://safebooru.org//images/1343/844a9b62c399da0bfe40c885d22844849f1d86a5.png?1396988",
      "https://safebooru.org//images/1344/ba6fa297fb8b166ef0e9abd271e65c906ace414b.jpg?1397540",
      "https://safebooru.org//images/1264/c12b4aedd9559a9b96c7f1e52de232e5f8665f21.jpg?1316846",
      "https://safebooru.org//images/1163/9d5a122635fa049d9cde4f447df71b70608d6127.png?1211952",
      "https://safebooru.org//images/1211/70c848f8ecf352a59c6649327e33a1518b88e2d4.png?1262511",
      "https://safebooru.org//images/1120/b8b7a749d3689c8cfe69a9b1d99719e0090d35a0.jpg?1163631",
      "https://safebooru.org//images/1158/b842b88b463dbd5b05e54ebc6d10a7e22198d982.jpg",
      "https://safebooru.org//images/1113/22976efd6ba08314c911a0eb050de44c97ed6cd4.jpg",
      "https://safebooru.org//images/1103/5f28d081a8e8bf9bad1e1f35baee18398154b827.jpg?1145714",
      "https://safebooru.org//images/1072/b70ef1dc3817ff26da226bab32727f917288f131.jpg?1112512",
      "https://safebooru.org//images/1090/5b6a83ebf53ce0195cb9c325023100d35d4993ff.jpg",
      "https://safebooru.org//images/1056/9ffdc83130152885288b205923eae5cbbbce41a0.jpg?1094998",
      "https://safebooru.org//images/1020/6dd17127e3d27a47828225e493f8c3d212f2f8a9.jpg?1056647",
      "https://safebooru.org//images/931/b9cd57750f648857c4aca4160d79fd050583ffc3.png?936436",
      "https://safebooru.org//images/926/76c3bafebab791247b444bbafb8ee23d1f9d2641.jpg?931580",
      "https://safebooru.org//images/900/33f4027c692268f179c8021a0e01aad1c88b76bd.png?905809",
      "https://safebooru.org//images/131/f1f608c9700f8adaebc87b17ca2decf796dfdc26.jpg?130773",
      "https://safebooru.org//images/99/4cc936a6d059182d129f93075d30c099aae8edaf.jpg?98895",
      "https://safebooru.org//images/68/3302d3b5365779a6234eeed9fbd471755cd12d51.jpg?67505",
      "https://safebooru.org//images/784/fd81ba8b65ea70de346a6e86abe91a76822d2a43.jpg",
      "https://safebooru.org//images/775/13289b32c672237f861c611ef6ba5e8e6ae8617b.jpg?780466",
      "https://safebooru.org//images/758/138128595a8f1af946459e14b8551903a64aeb0b.png?763936",
      "https://safebooru.org//images/734/e6301eca7fb8368e0c49f610f718837a9b333564.png?739276",
      "https://safebooru.org//images/701/322a46c162092daf15ef9962634b4a69f7bf20cd.jpg?706773",
      "https://safebooru.org//images/688/20e42644bdb4f4894c535110f7685d93335ea627.jpg?693509",
      "https://safebooru.org//images/625/0fd2baf929cf1fc8d0a51a75623c220d4199873c.jpg?630608",
      "https://safebooru.org//images/563/1f1d76d460f9915c14a33878c4a8a1a0adb072b3.jpg",
      "https://safebooru.org//images/459/97913842edcc53581e7025d501bcc7e0df9b786d.jpg?460000",
      "https://safebooru.org//images/526/0f189b08dc62ff611e38a4594eaa56f4b3e34a81.jpg?529101",
      "https://safebooru.org//images/399/dff9d3180892cbb66ac98f4e96bd7e04a3984fcf.jpg?398813",
      "https://safebooru.org//images/443/d7e8c199c1b274d120975a87cce463c55baca723.jpg?443631",
      "https://safebooru.org//images/361/42b0974e2403c2ad264d06739ed9ea60602f5fc7.jpg?361239",
      "https://safebooru.org//images/359/56402171f3fc6529c6743705631594b2b2712653.jpg?359017",
      "https://safebooru.org//images/344/c0286d17ccef1b7bed3a63c6fe7700194acc24f3.jpg?344084",
      "https://safebooru.org//images/359/ec83411358cd3fe6ca1beb3c368538007fcbbf46.jpg?358774",
      "https://safebooru.org//images/255/bd457d92faa484ff6b44d4b1b227b2a72c391322.jpg?254450",
      "https://safebooru.org//images/228/1d9c29cab7a5e9a22bc7307d2e3d057c93f2cec0.jpg?227676",
      "https://safebooru.org//images/214/f184de6bb213031e83812da0c1e71b707ceea95b.jpg?214171",
      "https://safebooru.org//images/201/284f02a569fbd8beb3898dbc370b213ab33531f6.png",
      "https://safebooru.org//images/209/df39b8d79571750be68aa2ee8dc477ad246bc673.jpg?208809",
      "https://safebooru.org//images/193/611d740c2116878148d51521e08ed8df5144e590.jpg",
      "https://safebooru.org//images/162/fb560e25d6dc4f53e51dd68d9d0325141f100c82.jpg",
      "https://safebooru.org//images/153/f7cdea3eedd3b06d20491ad7c9d0dc64955c182c.png?153210",
      "https://safebooru.org//images/154/2f39672008de007ec29cde1d10601cecd7b359d3.jpg?153341",
      "https://safebooru.org//images/186/c92110d4d19eb47e69b14afb4326be573d84d44a.jpg?185374",
      "https://safebooru.org//images/162/b1cff67ba50af7b07e7367bb00c07d40e212b682.png?161690",
      "https://safebooru.org//images/3878/0d0c139eef50def2b89e569a6f81c04f524270dc.jpg?4053978",
      "https://safebooru.org//images/3111/fd798f1ec3b291c7912d38bfd9031edca1acc901.png",
      "https://safebooru.org//images/3526/4c824745d5e0626abcc1802c856c7681aa10aba0.png",
      "https://cdn.donmai.us/original/5e/b3/__konpaku_youmu_and_saigyouji_yuyuko_touhou_drawn_by_tapiko__5eb3301661192091a8e03ec4dc9a5cf6.gif"
    ];
    const image = images[Math.floor(Math.random() * images.length)];

    const embed = new EmbedBuilder()
      .setTitle("Gpii a comer")
      .setDescription(user.username + " se fue a comer")
      .setColor(color.main)
      .setImage(image)
      .setTimestamp(Date.now())
      .setFooter({
        text: user.username + " se fue a comer",
        iconURL: message.author.displayAvatarURL(),
      });

    message.channel.send({
      embeds: [embed],
    });
  } catch (error) {
    message.channel.send(
      "Error al ejectuar el comando >gpiacomer<\n" + error.message
    );
    console.log(error);
  }
};
