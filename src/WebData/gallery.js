import rowanWolfhart from '../Assets/Images/portfolio/2d & 3D Models/rowan-wolfhart-2d-model.webp';
import lunaraBloomstaff from '../Assets/Images/portfolio/2d & 3D Models/lunara-bloomstaff-3d-model.webp';
import elowenPetalweave from '../Assets/Images/portfolio/2d & 3D Models/elowen-petalweave-2d-chibi-model.webp';
import kairoPawsley from '../Assets/Images/portfolio/2d & 3D Models/kairo-pawsley-2d-model.webp';
import nerissaTidefang from '../Assets/Images/portfolio/2d & 3D Models/nerissa-tidefang-2d-model.webp';
import rivenRedtail from '../Assets/Images/portfolio/2d & 3D Models/riven-redtail-pngtuber-mouth-open.png';
import lunariBlue from '../Assets/Images/portfolio/2d & 3D Models/lunari-blue-pngtuber.webp';
import heroAstro from '../Assets/Images/HomeImages/hero-astro.webp';
import angelModel from '../Assets/Images/HomeImages/angel-model.webp';
import title1 from '../Assets/Images/portfolio/stream-identity/title-1.jpeg';
import title2 from '../Assets/Images/portfolio/stream-identity/title-2.webp';
import title3 from '../Assets/Images/portfolio/stream-identity/title-3.webp';
import title4 from '../Assets/Images/portfolio/stream-identity/title-4.jpeg';
import title5 from '../Assets/Images/portfolio/stream-identity/title-5.jpeg';
import title6 from '../Assets/Images/portfolio/stream-identity/title-6.jpeg';
import lumiDragonChibiPanels from '../Assets/Images/portfolio/stream-identity/lumi-dragon-chibi-panels.webp';
import sakurielLorekeeperChibiPfp from '../Assets/Images/portfolio/stream-identity/sakuriel-lorekeeper-chibi-pfp.jpeg';
import errorToEntity10BadgeSet from '../Assets/Images/portfolio/stream-identity/error-to-entity-10-badge-set.webp';
import furry13PieceEmoteSet from '../Assets/Images/portfolio/stream-identity/furry-13-piece-emote-set.webp';
import cinematicVideo from '../Assets/Videos/cinematic-stream-intro.mp4';
const art = '/artwork/';
export const models = [
  { title: 'Starlight Encore', type: '2D model', src: art+'starlight-encore.webp' },
  { title: 'The Velvet Stray', type: '2D model', src: art+'velvet-stray.webp', extra: [{title: 'Rigging preview', src: art+'velvet-stray-rig.mp4'}] },
  { title: "Lunari Blue", type: "PNGTuber", src: lunariBlue },
  { title: "Aureon Halo", type: "2D model", src: angelModel },
  { title: "Solarius Sage", type: "2D model", src: heroAstro },
  { title: "Infernia", type: "Chibi model", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754745969/F1_zdxgvb.png' },
  { title: "Woodland Wolf", type: "2D model", src: rowanWolfhart },
  { title: "Bloomstaff Wanderer", type: "3D model", src: lunaraBloomstaff },
  { title: "Aurelius Guard", type: "2D model", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754746124/F2_o3gcmr.png' },
  { title: "Shadowtail", type: "3D model", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754746058/F5_tokal0.png' },
  { title: "Elowen Petalweave", type: "Chibi model", src: elowenPetalweave },
  { title: "Pawsley Wanderer", type: "2D model", src: kairoPawsley },
  { title: "Tidefang", type: "2D model", src: nerissaTidefang },
  { title: "Riven Redtail", type: "PNGTuber", src: rivenRedtail },
];
export const identity = [
  { title: 'The Crimson Lily’s Familiar', type: 'PFP', src: art+'crimson-lily-familiar.webp' },
  { title: 'Crescent Mischief', type: 'PFP', src: art+'crescent-mischief.webp' },
  { title: "Error to Entity: 10 Badge Set", type: "Badges", src: errorToEntity10BadgeSet },
  { title: "Furry 13 piece emote set", type: "Emotes", src: furry13PieceEmoteSet },
  { title: "Lorekeeper Chibi PFP", type: "PFP", src: sakurielLorekeeperChibiPfp },
  { title: "Dragon Chibi Panels", type: "Panels", src: lumiDragonChibiPanels },
  { title: "Gearlight 2D Chibi Panel Set", type: "Panels", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1763280984/13_fffmyv.jpg' },
  { title: "Inferno Fox Chibi Panels", type: "Panels", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1763280985/14_ztxfd0.jpg' },
  { title: "Starry Catboy Twitch Panels", type: "Panels", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1763280985/15_njyxj7.jpg' },
  { title: "ChibiFox Twitch Panels", type: "Panels", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754747083/1_be1m7v.jpg' },
  { title: "Neon Green Chibi WolfBoy Panels", type: "Panels", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754747076/2_l5v74w.jpg' },
  { title: "Retro Pixel Gamer Chibi Panels", type: "Panels", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754747082/3_wqvtub.jpg' },
  { title: "Moonveil Shrine Chibi PFP Set", type: "PFP", src: title1 },
  { title: "Starlily Neko Chibi PFP", type: "PFP", src: title2 },
  { title: "Shadowbyte Neko PFP", type: "PFP", src: title3 },
  { title: "Mintscribe Schedule Panel", type: "Panels", src: title6 },
  { title: "Aether Codex Rules Panel", type: "Panels", src: title5 },
  { title: "Aetherlink Social Panel", type: "Panels", src: title4 },
  { title: "Genshin-Inspired Chibi Panels Hu Tao Theme", type: "Panels", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754747083/8_vdappe.jpg' },
  { title: "Kawaii Catgirl Stream Panel Pack", type: "Panels", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754747086/9_dvjkst.png' },
];
export const worlds = [
  { title: 'Stay Tuned!', type: 'Stream screen collection', src: art+'stay-tuned-ch02.webp', label: 'Prize Showcase', extra: [
    {title: 'House Rules', src: art+'stay-tuned-ch01.webp'}, {title: 'Tips', src: art+'stay-tuned-ch03.webp'}, {title: 'YouTube', src: art+'stay-tuned-ch04.webp'}, {title: 'Special Thanks', src: art+'stay-tuned-ch05.webp'}, {title: 'Viewer Control', src: art+'stay-tuned-ch06.webp'}] },
  { title: 'A Hearth Beyond the Storm', type: 'Environment illustration', src: art+'hearth-beyond-storm.webp' },
  { title: 'Breach Protocol', type: 'Fan-inspired stream screens', src: art+'breach-protocol-start.webp', label: 'Starting Soon', extra: [{title: 'Be Right Back', src: art+'breach-protocol-brb.webp'}] },
  { title: "Campfire Farewell", type: "Stream screen", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754805718/1_i14xj5.jpg' },
  { title: "Be Right Back Campfire Cooking Scene", type: "Stream screen", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754805718/2_besgj2.jpg' },
  { title: "The Knight Gears Up Castle Gate Scene", type: "Stream screen", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754805718/3_vjt2yi.jpg' },
  { title: "The Knight Gears Up Be right back screen", type: "Stream screen", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754805719/4_grxf6u.jpg' },
  { title: "Fox Spirit Encounter screen", type: "Stream screen", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754805740/5_ksolbk.jpg' },
  { title: "Spiderverse Gamer's Den", type: "Stream screen", src: 'https://res.cloudinary.com/dqflexfdy/image/upload/v1754805750/6_l08lir.jpg' },
  { title: "Fully Animated 3D Scene Golden Flame Guardian Entrance", type: "Animation", src: 'https://res.cloudinary.com/dqflexfdy/video/upload/v1754805760/7_gnsmmq.mp4' },
  { title: "Black-Hat Character Animation", type: "Animation", src: 'https://res.cloudinary.com/dqflexfdy/video/upload/v1754805774/8_onxfso.mp4' },
  { title: "Cyber Lab Entrance", type: "Animation", src: 'https://res.cloudinary.com/dqflexfdy/video/upload/v1754805759/9_khcdt4.mp4' },
  { title: "Birthday Gaming Setup Animation", type: "Animation", src: 'https://res.cloudinary.com/dqflexfdy/video/upload/v1754805767/10_xbxgys.mp4' },
  { title: "Cinematic Studio Intro", type: "Animation", src: cinematicVideo },
];
