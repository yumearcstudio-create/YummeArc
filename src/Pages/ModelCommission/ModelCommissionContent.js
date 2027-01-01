// Shared by the React route and build-time static HTML. Keep the copy and
// visible markup identical so the page works before the route chunk loads.
const React = require('react');
const h = React.createElement;

const options = [
  ['Model art only', 'A custom 2D character, designed and illustrated around your brief. If another rigger will work on it, tell us their PSD requirements so we can agree on layer separation.'],
  ['Model art + Live2D rigging', 'Character design, layered illustration and rigging in one commission. We agree on expressions, movement, physics, toggles and the files you need before starting.'],
  ['Rigging or model upgrades', 'Already have character artwork? Share your existing PSD or model and tell us what you want to change. We will check what is possible before quoting.']
];
const steps = [
  ['Explore your character', 'Share your lore, personality, references and the kind of stream presence you want. We can work from a rough concept or an existing design.'],
  ['Agree on your model', 'We discuss the style, scope, art and rigging, expected deliverables, usage rights, timeline and payment schedule.'],
  ['Draw, refine and rig', 'Follow the work through sketches, colors and finished artwork. If rigging is included, we also share movement previews and refine the agreed features.'],
  ['Prepare for your debut', 'We confirm the final details and deliver the agreed files after the remaining payment is complete.']
];
const faqs = [
  ['How much does a custom VTuber model cost?', 'Every model is quoted individually. Body coverage, design complexity, layer preparation, rigging, expressions and extra outfits or toggles all affect the price. Share your budget and requirements so we can recommend a suitable scope.'],
  ['Do I need a reference sheet or finished character design?', 'No. A moodboard, rough sketch, lore or written description is enough to start a conversation. We can help develop the look of your character from those ideas.'],
  ['Can I commission the artwork and rigging separately?', 'Yes. You can request model art without rigging, or ask about rigging an existing layered PSD. We will review the artwork and requirements before confirming the scope.'],
  ['Can I request a model for VTube Studio?', 'Yes. Tell us which tracking software you plan to use and discuss the required model files, expressions and setup with us before work begins.'],
  ['Can I pay in installments?', 'Flexible installments may be available. We agree on the upfront payment and the remaining payment schedule before your commission begins.'],
  ['Can I use my model for monetized streams?', 'Tell us how you intend to use your character, including monetized streaming, content, or merchandise. We confirm the applicable usage rights in the quote.'],
  ['Is the model drawn from scratch?', 'Yes. Our artists create custom artwork around your character and references, rather than using AI-generated artwork or pre-made templates.']
];

function ModelCommissionContent({ LinkComponent, onRequest } = {}) {
  const link = (to, className, label, props = {}) => LinkComponent
    ? h(LinkComponent, { to, className, ...props }, label)
    : h('a', { href: to, className, ...props }, label);
  const request = (label = 'Request a model quote ↗') => onRequest
    ? h('button', { type: 'button', className: 'ya-button', onClick: onRequest }, label)
    : h('a', { href: 'mailto:studio@yumearc.com?subject=VTuber%20model%20commission', className: 'ya-button' }, label);
  const modelArt = (file, title, alt, width, priority) => h('figure', { className: 'ya-model-example' },
    h('div', { className: 'ya-model-art' }, h('img', { src: '/artwork/' + file, alt, width, height: 2048, ...(priority ? { fetchpriority: 'high' } : {}) })),
    h('figcaption', null, h('strong', null, title), h('span', null, 'Custom 2D model'))
  );
  return h('main', { className: 'ya-wrap' },
    h('nav', { className: 'ya-model-breadcrumb', 'aria-label': 'Breadcrumb' },
      link('/', '', 'Home'), h('span', { 'aria-hidden': true }, '/'), link('/service', '', 'Services'),
      h('span', { 'aria-hidden': true }, '/'), h('span', { 'aria-current': 'page' }, 'VTuber models')),
    h('section', { className: 'ya-model-hero' },
      h('div', { className: 'ya-model-intro' },
        h('h1', null, 'Custom VTuber ', h('em', null, 'model commissions.')),
        h('p', { className: 'ya-lead' }, 'A character that belongs to your world. Commission custom 2D VTuber model art and Live2D rigging, made around your lore, personality and the way you want to connect with your audience.'),
        h('p', { className: 'ya-human' }, h('span', { 'aria-hidden': true }, '✦'), 'Hand-drawn artwork. No AI-generated art or pre-made templates.'),
        h('div', { className: 'ya-actions' }, request(), link('/portfolio#characters', 'ya-outline', 'Explore model portfolio')),
        h('div', { className: 'ya-hero-trust' }, h('a', { href: 'https://www.trustpilot.com/review/yumearc.com', className: 'ya-trust', target: '_blank', rel: 'noopener noreferrer' }, 'Read our Trustpilot reviews ↗'), link('/about#verified-artists', 'ya-text-link', 'Verify our artists ↗'))),
      h('div', { className: 'ya-model-art-pair' },
        modelArt('starlight-encore.webp', 'Starlight Encore', 'Custom full-body 2D VTuber model with purple and cyan star-themed character design', 1185, true),
        modelArt('velvet-stray.webp', 'The Velvet Stray', 'Custom full-body 2D VTuber model with black hair, cat ears and red vest', 1184, false))),
    h('section', { className: 'ya-section ya-model-rig', 'aria-labelledby': 'model-rig-title' },
      h('figure', { className: 'ya-model-demo' },
        h('video', { controls: true, muted: true, playsInline: true, preload: 'none', poster: '/artwork/velvet-stray-rig-poster.webp', width: 960, height: 488, 'aria-label': 'The Velvet Stray Live2D rigging preview' },
          h('source', { src: '/artwork/velvet-stray-rig.mp4', type: 'video/mp4' }), 'Your browser does not support video playback.'),
        h('figcaption', null, 'The Velvet Stray · Live2D rigging preview')),
      h('div', null, h('h2', { id: 'model-rig-title' }, 'See your character ', h('em', null, 'come to life.')),
        h('p', null, 'Live2D rigging gives your illustrated character movement. Head and body angles, facial expressions, blinking, hair and accessory physics, and optional toggles can be discussed for your model.'),
        h('p', null, 'The exact features depend on the artwork, tracking setup and agreed scope. We will talk through what is possible for your character.'),
        link('/portfolio#characters', 'ya-text-link', 'See more character models ↗'))),
    h('section', { className: 'ya-section ya-model-options', 'aria-labelledby': 'model-options-title' },
      h('div', { className: 'ya-section-head' }, h('div', null, h('h2', { id: 'model-options-title' }, 'Build the model ', h('em', null, 'you need.')), h('p', null, 'Choose a complete Live2D commission or commission only the parts you need.'))),
      h('div', { className: 'ya-model-options-grid' }, options.map(([title, description]) => h('article', { key: title }, h('h3', null, title), h('p', null, description)))),
      h('div', { className: 'ya-actions' }, request('Discuss your model ↗'), link('/live2d-rigging', 'ya-text-link', 'Already have art? Explore rigging ↗'), link('/pngtuber-commission', 'ya-text-link', 'Prefer a PNGTuber? ↗'), link('/service', 'ya-text-link', 'Explore all services ↗'))),
    h('section', { className: 'ya-section ya-commission-steps', 'aria-labelledby': 'model-steps-title' },
      h('div', null, h('h2', { id: 'model-steps-title' }, 'From your lore ', h('em', null, 'to Live2D.')), h('p', null, 'Your character develops with you, with progress shared throughout the agreed stages.'), link('/commission', 'ya-text-link', 'Full commission process and terms ↗')),
      h('ol', null, steps.map(([title, description], index) => h('li', { key: title }, h('span', { 'aria-hidden': true }, String(index + 1).padStart(2, '0')), h('div', null, h('h3', null, title), h('p', null, description)))))),
    h('section', { className: 'ya-section ya-model-price', 'aria-labelledby': 'model-price-title' },
      h('div', null, h('h2', { id: 'model-price-title' }, 'What affects your quote?'), h('p', null, 'A custom VTuber model is priced around the work your character needs. We discuss your budget and confirm the quote, deliverables and payment schedule before you commit.'), h('div', { className: 'ya-actions' }, request())),
      h('ul', null, ['Bust, half-body or full-body illustration', 'Character design and outfit detail', 'Live2D layer preparation and rigging', 'Expressions, toggles and additional assets', 'Usage rights and intended tracking setup'].map(item => h('li', { key: item }, item)))),
    h('section', { className: 'ya-section ya-faq', 'aria-labelledby': 'model-faq-title' },
      h('h2', { id: 'model-faq-title' }, 'Before you commission.'), faqs.map(([question, answer]) => h('details', { key: question }, h('summary', null, question), h('p', null, answer)))),
    h('section', { className: 'ya-section ya-portfolio-cta' },
      h('h2', null, 'Tell us about your character.'), h('p', null, 'A rough idea is enough. Let’s find a direction that feels like you.'), h('div', { className: 'ya-actions ya-centered' }, request('Start a model commission ↗'), link('/portfolio#characters', 'ya-outline', 'View the portfolio')))
  );
}

module.exports = ModelCommissionContent;
