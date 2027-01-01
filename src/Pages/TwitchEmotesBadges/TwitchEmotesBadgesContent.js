// Shared by the React route and crawlable build-time HTML.
const React = require('react');
const h = React.createElement;

const options = [
  ['Custom static emotes', 'Laughs, hype, panic, greetings, inside jokes and other expressions drawn around your character. We design each reaction to be clear at small chat sizes.'],
  ['Animated emotes', 'Discuss moving expressions, looping reactions and other animation ideas for your channel. We agree on the motion, format and scope before starting.'],
  ['Subscriber & loyalty badges', 'Create a coordinated badge collection with a visual progression that fits your community, from a simple first badge to more detailed milestone designs.']
];
const steps = [
  ['Choose your reactions', 'Share your character references, chat memes, favorite expressions, channel theme and the number of emotes or badges you have in mind.'],
  ['Agree on the collection', 'We discuss the style, reactions, badge progression, required formats, quote and usage rights. You can start with a single asset or plan a complete set.'],
  ['Sketch, color and refine', 'Review the artwork as we develop the expressions and details. We refine the agreed designs with your feedback.'],
  ['Receive your files', 'We deliver the agreed individual artwork files for your intended platform and confirm the file organization before delivery.']
];
const faqs = [
  ['Can I commission just one Twitch emote?', 'Yes. You can start with one reaction or request a coordinated set. Tell us which expressions or community moments you want to capture.'],
  ['Do you make animated Twitch emotes?', 'Yes, you can request animated emotes. Describe the expression or motion you want and tell us where you plan to use it so we can confirm the animation and export requirements.'],
  ['Can you make matching subscriber badges?', 'Yes. We can design a set of badges with a consistent visual theme and a progression that reflects your character, story or channel milestones.'],
  ['Do I need a VTuber model to commission emotes?', 'No. We can work from existing character artwork, a mascot, a profile image, reference images or a written concept.'],
  ['Can I use the artwork on Discord or YouTube as well?', 'Tell us which platforms you want to use, and whether you plan to monetize the content. We confirm the applicable usage rights and file requirements as part of your quote.'],
  ['How much do custom Twitch emotes and badges cost?', 'We quote individually based on the number of designs, character complexity, animation, badge variations and the deliverables you need. Share your ideas and budget so we can discuss the right scope.'],
  ['What files will I receive?', 'We agree on the image dimensions, file formats, transparent backgrounds and any animation exports for your intended platform before starting your commission.'],
  ['Can I add more emotes to my set later?', 'Yes. We can discuss additional reactions or badge designs that match your existing collection, based on the available references and agreed scope.']
];

function TwitchEmotesBadgesContent({LinkComponent, onRequest} = {}) {
  const link = (to, className, label, props = {}) => LinkComponent
    ? h(LinkComponent, {to, className, ...props}, label)
    : h('a', {href: to, className, ...props}, label);
  const quote = (label = 'Request an emote or badge quote ↗') => onRequest
    ? h('button', {type: 'button', className: 'ya-button', onClick: onRequest}, label)
    : h('a', {href: 'mailto:studio@yumearc.com?subject=Emotes%20and%20badges%20commission', className: 'ya-button'}, label);
  const artwork = (file, title, alt, width, height, label, priority) =>
    h('figure', {className: 'ya-emote-art'},
      h('img', {src: '/artwork/' + file, width, height, alt, ...(priority ? {fetchpriority: 'high'} : {loading: 'lazy'})}),
      h('figcaption', null, h('strong', null, title), h('span', null, label)));

  return h('main', {className: 'ya-wrap'},
    h('nav', {className: 'ya-model-breadcrumb', 'aria-label': 'Breadcrumb'},
      link('/', '', 'Home'), h('span', {'aria-hidden': true}, '/'), link('/service', '', 'Services'),
      h('span', {'aria-hidden': true}, '/'), h('span', {'aria-current': 'page'}, 'Twitch emotes & badges')),
    h('section', {className: 'ya-model-hero'},
      h('div', {className: 'ya-model-intro'},
        h('h1', null, 'Custom Twitch ', h('em', null, 'emotes & badges.')),
        h('p', {className: 'ya-lead'}, 'Give your community something only your channel could have. Commission original emotes, animated reactions and subscriber badges designed around your character, personality and favorite stream moments.'),
        h('p', {className: 'ya-human'}, h('span', {'aria-hidden': true}, '✦'), 'Hand-drawn artwork, designed for your community.'),
        h('div', {className: 'ya-actions'}, quote(), link('/portfolio#identity', 'ya-outline', 'Explore our artwork')),
        h('div', {className: 'ya-hero-trust'}, h('a', {href: 'https://www.trustpilot.com/review/yumearc.com', className: 'ya-trust', target: '_blank', rel: 'noopener noreferrer'}, 'Read our Trustpilot reviews ↗'), link('/about#verified-artists', 'ya-text-link', 'Verify our artists ↗'))),
      artwork('furry-13-piece-emote-set.webp', 'Furry 13-piece emote set', 'Thirteen custom illustrated streamer emotes showing a black-haired character with sleeping, laughing, happy, confused and other reactions', 1600, 900, 'Custom emote collection', true)),
    h('section', {className: 'ya-section ya-model-options', 'aria-labelledby': 'emote-options-title'},
      h('div', {className: 'ya-section-head'}, h('div', null, h('h2', {id: 'emote-options-title'}, 'Make every reaction ', h('em', null, 'your own.')), h('p', null, 'From your first emote to a full community collection, choose the designs your viewers will actually want to use.'))),
      h('div', {className: 'ya-model-options-grid'}, options.map(([title, description]) => h('article', {key: title}, h('h3', null, title), h('p', null, description))))),
    h('section', {className: 'ya-section ya-model-rig ya-emote-badges', 'aria-labelledby': 'badge-title'},
      artwork('error-to-entity-10-badge-set.webp', 'Error to Entity: 10 Badge Set', 'Ten coordinated badges that progress from a document icon through glitch effects to an illustrated character reveal', 1000, 1000, 'Subscriber badge collection', false),
      h('div', null, h('h2', {id: 'badge-title'}, 'Let your badges ', h('em', null, 'tell a story.')),
        h('p', null, 'A badge set can grow with your community. Instead of unrelated icons, we can plan a collection that evolves through colors, details, symbols or elements of your character lore.'),
        h('p', null, 'This portfolio example uses a gradual glitch-inspired transformation across ten distinct badge designs. Your own collection can reflect your channel theme and the milestones you want to recognize.'),
        h('div', {className: 'ya-actions'}, quote('Discuss your badge ideas ↗'), link('/portfolio#identity', 'ya-text-link', 'See more stream assets ↗')))),
    h('section', {className: 'ya-section ya-commission-steps', 'aria-labelledby': 'emote-process-title'},
      h('div', null, h('h2', {id: 'emote-process-title'}, 'From chat ideas ', h('em', null, 'to artwork.')), h('p', null, 'Share the moments that make your stream special. We will work with you to turn them into an expressive, consistent collection.'), link('/commission', 'ya-text-link', 'Full commission process and terms ↗')),
      h('ol', null, steps.map(([title, description], index) => h('li', {key: title}, h('span', {'aria-hidden': true}, String(index + 1).padStart(2, '0')), h('div', null, h('h3', null, title), h('p', null, description)))))),
    h('section', {className: 'ya-section ya-model-price', 'aria-labelledby': 'emote-price-title'},
      h('div', null, h('h2', {id: 'emote-price-title'}, 'What affects your quote?'), h('p', null, 'Every collection is different. We discuss your budget, the designs you need and payment options before you commit.'), h('div', {className: 'ya-actions'}, quote())),
      h('ul', null, ['Number of emotes and badge variations', 'Character design, outfit and illustration detail', 'Static artwork or requested animation', 'Matching style across the collection', 'Intended platforms, file formats and usage rights'].map(item => h('li', {key: item}, item)))),
    h('section', {className: 'ya-section ya-faq', 'aria-labelledby': 'emote-faq-title'},
      h('h2', {id: 'emote-faq-title'}, 'Emote and badge commission questions.'),
      faqs.map(([q, a]) => h('details', {key: q}, h('summary', null, q), h('p', null, a)))),
    h('section', {className: 'ya-section ya-portfolio-cta'},
      h('h2', null, 'What would your chat spam?'), h('p', null, 'Bring your character, favorite expressions and community ideas. We will help you find the right collection.'), h('div', {className: 'ya-actions ya-centered'}, quote('Start an emote or badge commission ↗'), link('/service#stream-identity', 'ya-outline', 'Explore more stream services')))
  );
}

module.exports = TwitchEmotesBadgesContent;
