// The React page and pre-rendered HTML use the same artwork, links and copy.
const React = require('react');
const h = React.createElement;

const options = [
  ['Idle & speaking states', 'Matching character images for when you are quiet and when you are talking. We agree on the states your chosen PNGTuber setup needs.'],
  ['Expressions & reactions', 'Add personality with expressions such as a smile, surprise or an excited reaction, depending on your character and the scope of your commission.'],
  ['Your own character style', 'Choose chibi, bust, half-body or full-body artwork. We develop the pose, outfit, colors and details around your character, not a pre-made template.']
];
const steps = [
  ['Tell us about your character', 'Share your references, lore, personality or rough idea, along with how you intend to use your avatar.'],
  ['Plan your PNGTuber states', 'Choose the art style, pose, expressions and image states you need. We confirm your software requirements, quote, usage and payment schedule.'],
  ['Sketch, color and refine', 'Follow the creation of your character artwork and give feedback as we develop the agreed states.'],
  ['Receive your artwork', 'We deliver the agreed image files, with the states organized for your intended setup.']
];
const faqs = [
  ['What is a PNGTuber?', 'A PNGTuber is a virtual avatar that uses separate character images. Compatible software can switch between an idle and a speaking image in response to your microphone, rather than tracking your full face.'],
  ['Do I need Live2D rigging for a PNGTuber?', 'No, a basic reactive PNG avatar does not need Live2D rigging. It uses image states instead of a continuously animated model.'],
  ['Can I commission a PNGTuber without an existing character design?', 'Yes. A rough concept, moodboard, references or written description is enough to start. We can discuss designing your character as part of the commission.'],
  ['Can you create artwork for my PNGTuber software?', 'Tell us which software you intend to use and which image states it supports. We will confirm the appropriate image format, dimensions and states before beginning.'],
  ['How much does a custom PNGTuber cost?', 'Your quote depends on the character design, art style, body coverage, number of states, expressions and any additional artwork. Share your budget and needs so we can discuss a suitable scope.'],
  ['Can I commission extra expressions later?', 'Yes, you can request additional expressions or states for your character. We review the existing artwork and confirm the scope and quote before starting.'],
  ['Can I use my PNGTuber on monetized streams?', 'Tell us how you plan to use your avatar, including monetized streaming and content. We confirm the applicable usage rights in your quote.'],
  ['Can I upgrade to a Live2D model later?', 'Yes, you can keep the same character concept and commission a Live2D model later. Live2D needs artwork with separated parts, so additional illustration and rigging may be required.']
];

function PNGTuberCommissionContent({LinkComponent, onRequest} = {}) {
  const link = (to, className, label, props = {}) => LinkComponent
    ? h(LinkComponent, {to, className, ...props}, label)
    : h('a', {href: to, className, ...props}, label);
  const quote = (label = 'Request a PNGTuber quote ↗') => onRequest
    ? h('button', {type: 'button', className: 'ya-button', onClick: onRequest}, label)
    : h('a', {href: 'mailto:studio@yumearc.com?subject=PNGTuber%20commission', className: 'ya-button'}, label);
  const artwork = (file, title, alt, width, height, label, priority) =>
    h('figure', {className: 'ya-model-example'},
      h('div', {className: 'ya-model-art'}, h('img', {src: '/artwork/' + file, width, height, alt, ...(priority ? {fetchpriority: 'high'} : {})})),
      h('figcaption', null, h('strong', null, title), h('span', null, label)));

  return h('main', {className: 'ya-wrap'},
    h('nav', {className: 'ya-model-breadcrumb', 'aria-label': 'Breadcrumb'},
      link('/', '', 'Home'), h('span', {'aria-hidden': true}, '/'), link('/service', '', 'Services'),
      h('span', {'aria-hidden': true}, '/'), h('span', {'aria-current': 'page'}, 'PNGTuber commissions')),
    h('section', {className: 'ya-model-hero'},
      h('div', {className: 'ya-model-intro'},
        h('h1', null, 'Custom PNGTuber ', h('em', null, 'commissions.')),
        h('p', {className: 'ya-lead'}, 'Bring your character to your stream with original PNGTuber artwork. From your first avatar to a new look, we design expressive character images around your personality, lore and streaming setup.'),
        h('p', {className: 'ya-human'}, h('span', {'aria-hidden': true}, '✦'), 'Hand-drawn artwork, built around your character.'),
        h('div', {className: 'ya-actions'}, quote(), link('/portfolio#characters', 'ya-outline', 'Explore our portfolio')),
        h('div', {className: 'ya-hero-trust'}, h('a', {href: 'https://www.trustpilot.com/review/yumearc.com', className: 'ya-trust', target: '_blank', rel: 'noopener noreferrer'}, 'Read our Trustpilot reviews ↗'), link('/about#verified-artists', 'ya-text-link', 'Verify our artists ↗'))),
      h('div', {className: 'ya-model-art-pair'},
        artwork('lunari-blue-pngtuber.webp', 'Lunari Blue', 'Full-body PNGTuber avatar with blue hair, cat ears, star-themed hoodie and white trousers', 809, 1600, 'Full-body PNGTuber', true),
        artwork('riven-redtail-pngtuber-mouth-open.png', 'Riven Redtail', 'Chibi PNGTuber with red hair, pointed ears, a wink and a raised hand', 408, 612, 'Chibi PNGTuber', false))),
    h('section', {className: 'ya-section ya-model-options', 'aria-labelledby': 'pngtuber-options-title'},
      h('div', {className: 'ya-section-head'}, h('div', null, h('h2', {id: 'pngtuber-options-title'}, 'Make it ', h('em', null, 'feel like you.')), h('p', null, 'Start with the core reactive images or commission a wider set of expressions and poses. We agree on the deliverables for your software before work starts.'))),
      h('div', {className: 'ya-model-options-grid'}, options.map(([title, description]) => h('article', {key: title}, h('h3', null, title), h('p', null, description))))),
    h('section', {className: 'ya-section ya-model-price', 'aria-labelledby': 'pngtuber-vs-live2d-title'},
      h('div', null, h('h2', {id: 'pngtuber-vs-live2d-title'}, 'PNGTuber or ', h('em', null, 'Live2D?')), h('p', null, 'A PNGTuber is a great starting point if you want a custom virtual identity without a full rig. Instead of continuous face tracking, a basic reactive avatar switches between illustrated image states.'), h('p', null, 'If you want detailed face tracking, body motion and physics, a Live2D model may be a better fit. You can keep the same character concept when you decide to upgrade.'), link('/vtuber-model-commission', 'ya-text-link', 'Explore custom Live2D model commissions ↗')),
      h('div', {className: 'ya-png-comparison'}, h('h3', null, 'Which fits your stream?'),
        h('dl', null,
          h('div', null, h('dt', null, 'PNGTuber'), h('dd', null, 'Separate illustrated states, such as idle and talking. A basic setup does not require a Live2D rig.')),
          h('div', null, h('dt', null, 'Live2D'), h('dd', null, 'Layered model art and rigging for continuous movement, tracking and optional physics.'))))),
    h('section', {className: 'ya-section ya-commission-steps', 'aria-labelledby': 'pngtuber-process-title'},
      h('div', null, h('h2', {id: 'pngtuber-process-title'}, 'From idea ', h('em', null, 'to avatar.')), h('p', null, 'We work with you from the first reference through the finished character states.'), link('/commission', 'ya-text-link', 'Full commission process and terms ↗')),
      h('ol', null, steps.map(([title, description], index) => h('li', {key: title}, h('span', {'aria-hidden': true}, String(index + 1).padStart(2, '0')), h('div', null, h('h3', null, title), h('p', null, description)))))),
    h('section', {className: 'ya-section ya-model-price', 'aria-labelledby': 'pngtuber-price-title'},
      h('div', null, h('h2', {id: 'pngtuber-price-title'}, 'What affects your quote?'), h('p', null, 'Every custom avatar is priced around your design and requested states. Tell us your budget and we will discuss the scope and payment options before you commit.'), h('div', {className: 'ya-actions'}, quote())),
      h('ul', null, ['New character design or existing references', 'Chibi, bust, half-body or full-body artwork', 'Outfit, accessories and illustration detail', 'Number of image states and extra expressions', 'Intended use and required file formats'].map(item => h('li', {key: item}, item)))),
    h('section', {className: 'ya-section ya-faq', 'aria-labelledby': 'pngtuber-faq-title'},
      h('h2', {id: 'pngtuber-faq-title'}, 'PNGTuber commission questions.'),
      faqs.map(([q, a]) => h('details', {key: q}, h('summary', null, q), h('p', null, a)))),
    h('section', {className: 'ya-section ya-portfolio-cta'},
      h('h2', null, 'Ready for your own avatar?'), h('p', null, 'Tell us what your character looks like, how you stream and what expressions you would love to have.'), h('div', {className: 'ya-actions ya-centered'}, quote('Start a PNGTuber commission ↗'), link('/portfolio#characters', 'ya-outline', 'View the portfolio')))
  );
}

module.exports = PNGTuberCommissionContent;
