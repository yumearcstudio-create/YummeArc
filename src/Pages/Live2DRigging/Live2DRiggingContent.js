// Shared between the React route and the crawlable build-time HTML.
const React = require('react');
const h = React.createElement;

const features = [
  ['Face & expressions', 'Eye tracking, blinking, brows, mouth movement and expressive face angles. We discuss the expressions you need for your stream.'],
  ['Head & body motion', 'Head and body turns, natural tilts and movement designed around your model art and intended face-tracking setup.'],
  ['Physics & toggles', 'Hair, clothing and accessories that respond to motion, plus optional expressions, props or outfit toggles when the artwork supports them.']
];
const process = [
  ['Review your artwork', 'Share your layered PSD, a preview image and the tracking software you intend to use. We check the separations and any parts that might need adjustment.'],
  ['Agree on the rig', 'Tell us the movement, expressions, toggles and other features you want. We confirm the scope, quote, timeline and delivery format before starting.'],
  ['Rig and refine', 'We build the model in Live2D, share movement previews and refine the agreed features with your feedback.'],
  ['Test and deliver', 'We check the agreed rigging features and deliver the model files for the agreed setup, with guidance on importing them.']
];
const faqs = [
  ['Can you rig artwork made by another artist?', 'Yes. Share the layered PSD and confirm that you have permission to have the artwork rigged. We review the files before accepting the commission.'],
  ['Can you work with a flattened PNG or JPEG?', 'A flattened image normally needs its moving parts separated before it can be rigged. We can review your artwork and discuss what preparation is needed; this may be a separate part of your quote.'],
  ['Can you rig my model for VTube Studio?', 'Yes. Tell us that you plan to use VTube Studio when you request your quote, including your tracking device and any expressions or toggles you need. We agree on the appropriate model files and setup.'],
  ['Can you add expressions or toggles to my existing model?', 'You can ask us to review an existing rig. Depending on the available editable files, the artwork and the changes you want, we will confirm which upgrades are possible.'],
  ['How much does Live2D rigging cost?', 'Rigging is quoted individually based on the artwork, body coverage, layer preparation, movement complexity, physics, expressions and toggles. Share your PSD preview and requirements for a tailored quote.'],
  ['Can I pay in installments?', 'Flexible installments may be available. We agree on the payment schedule before starting work.'],
  ['What if I still need the model artwork?', 'We also create custom 2D VTuber artwork and full model-and-rig commissions. Tell us about your character, or explore our custom model commission page.']
];

function Live2DRiggingContent({ LinkComponent, onRequest } = {}) {
  const link = (to, className, label, props = {}) => LinkComponent
    ? h(LinkComponent, {to, className, ...props}, label)
    : h('a', {href: to, className, ...props}, label);
  const quote = (label = 'Request a rigging quote ↗') => onRequest
    ? h('button', {type: 'button', className: 'ya-button', onClick: onRequest}, label)
    : h('a', {href: 'mailto:studio@yumearc.com?subject=Live2D%20rigging%20commission', className: 'ya-button'}, label);

  return h('main', {className: 'ya-wrap'},
    h('nav', {className: 'ya-model-breadcrumb', 'aria-label': 'Breadcrumb'},
      link('/', '', 'Home'), h('span', {'aria-hidden': true}, '/'), link('/service', '', 'Services'),
      h('span', {'aria-hidden': true}, '/'), h('span', {'aria-current': 'page'}, 'Live2D rigging')),
    h('section', {className: 'ya-rig-hero'},
      h('div', {className: 'ya-rig-intro'},
        h('h1', null, 'Live2D rigging ', h('em', null, 'commissions.')),
        h('p', {className: 'ya-lead'}, 'Already have your VTuber artwork? Bring it to life with custom Live2D rigging, tailored to your character, expressions and tracking setup.'),
        h('div', {className: 'ya-actions'}, quote(), link('/portfolio#characters', 'ya-outline', 'Explore our models')),
        h('div', {className: 'ya-hero-trust'}, h('a', {href: 'https://www.trustpilot.com/review/yumearc.com', className: 'ya-trust', target: '_blank', rel: 'noopener noreferrer'}, 'Read our Trustpilot reviews ↗'), link('/about#verified-artists', 'ya-text-link', 'Verify our artists ↗'))),
      h('figure', {className: 'ya-model-demo ya-rig-hero-demo'},
        h('video', {controls: true, muted: true, playsInline: true, preload: 'none', poster: '/artwork/velvet-stray-rig-poster.webp', width: 960, height: 488, 'aria-label': 'Live2D rigging demonstration of The Velvet Stray model'},
          h('source', {src: '/artwork/velvet-stray-rig.mp4', type: 'video/mp4'}), 'Your browser does not support video playback.'),
        h('figcaption', null, h('strong', null, 'The Velvet Stray'), h('span', null, 'Live2D rigging preview')))),
    h('section', {className: 'ya-section ya-model-options', 'aria-labelledby': 'rig-features-title'},
      h('div', {className: 'ya-section-head'}, h('div', null, h('h2', {id: 'rig-features-title'}, 'Movement with ', h('em', null, 'personality.')), h('p', null, 'Choose the rigging features that fit the way you stream. Exact features depend on your artwork, tracking setup and agreed scope.'))),
      h('div', {className: 'ya-model-options-grid'}, features.map(([title, description]) => h('article', {key: title}, h('h3', null, title), h('p', null, description))))),
    h('section', {className: 'ya-section ya-rig-ready', 'aria-labelledby': 'rig-ready-title'},
      h('div', null,
        h('h2', {id: 'rig-ready-title'}, 'Is your model ', h('em', null, 'ready to rig?')),
        h('p', null, 'A layered PSD is the best starting point. Separate moving parts, such as the eyes, mouth, hair and accessories, make it possible to build the movement you want.'),
        h('p', null, 'If your art is flattened, missing layers or already rigged, share what you have. We will review whether preparation or editable source files are needed.'),
        link('/vtuber-model-commission', 'ya-text-link', 'Need artwork too? Explore full VTuber model commissions ↗')),
      h('div', {className: 'ya-rig-checklist'},
        h('h3', null, 'What to share for your quote'),
        h('ul', null, [
          'A preview of your model and the layered PSD, if available',
          'Your intended tracking software and device',
          'Expressions, movement, toggles or upgrades you want',
          'Your budget, debut plans and any reference videos'
        ].map(item => h('li', {key: item}, item))),
        quote('Discuss your existing model ↗'))),
    h('section', {className: 'ya-section ya-commission-steps', 'aria-labelledby': 'rig-process-title'},
      h('div', null, h('h2', {id: 'rig-process-title'}, 'From PSD ', h('em', null, 'to performance.')), h('p', null, 'We review your artwork first, then agree on the rigging scope and share previews as your model comes to life.'), link('/commission', 'ya-text-link', 'Full commission process and terms ↗')),
      h('ol', null, process.map(([title, description], index) => h('li', {key: title}, h('span', {'aria-hidden': true}, String(index + 1).padStart(2, '0')), h('div', null, h('h3', null, title), h('p', null, description)))))),
    h('section', {className: 'ya-section ya-model-price', 'aria-labelledby': 'rig-price-title'},
      h('div', null, h('h2', {id: 'rig-price-title'}, 'What affects your rigging quote?'), h('p', null, 'A simple rig and a detailed full-body model with additional expressions and toggles need different amounts of work. We quote for your specific rig and discuss payment options before you commit.'), h('div', {className: 'ya-actions'}, quote())),
      h('ul', null, ['Bust, half-body or full-body model', 'Complexity and readiness of the PSD layers', 'Head and body movement, tracking and physics', 'Expressions, toggles and special movements', 'Existing rig upgrades or additional preparation'].map(item => h('li', {key: item}, item)))),
    h('section', {className: 'ya-section ya-faq', 'aria-labelledby': 'rig-faq-title'},
      h('h2', {id: 'rig-faq-title'}, 'Live2D rigging questions.'),
      faqs.map(([q, a]) => h('details', {key: q}, h('summary', null, q), h('p', null, a, q === 'What if I still need the model artwork?' ? h(React.Fragment, null, ' ', link('/vtuber-model-commission', 'ya-text-link', 'View model commissions ↗')) : null)))),
    h('section', {className: 'ya-section ya-portfolio-cta'},
      h('h2', null, 'Ready to bring your model to life?'), h('p', null, 'Share your artwork and what you want your character to do on stream.'), h('div', {className: 'ya-actions ya-centered'}, quote(), link('/vtuber-model-commission', 'ya-outline', 'Need art and rigging?')))
  );
}

module.exports = Live2DRiggingContent;
