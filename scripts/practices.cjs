// Practice order also determines the service directory and contact choices.
module.exports = [
  {
    name: 'Business Consulting', slug: 'business-consulting', icon: 'compass', art: 'plan',
    summary: 'Choose a market, define your offer and decide where your team should invest its time and budget.',
    question: 'Which opportunity should you pursue first?',
    body: 'You might be weighing a new market against a better offer for existing customers. We compare both options using customer feedback, recent sales and the time your team can spare. You get a recommendation, the reasons behind it and a plan to test it.',
    items: ['A comparison of your options and the risks behind each one', 'A shortlist of priorities with owners and deadlines', 'A way to measure progress before committing more budget'],
    tags: ['Market research', 'Positioning', 'Sales planning'],
    action: 'Talk to a consultant',
    example: ['Entering a new market', 'A software company is considering two industries. We review recent deals, compare buying cycles and speak with the sales team. The first test is a small outreach campaign in one industry. The team tracks qualified meetings before deciding whether to expand.'],
    related: ['b2b-services', 'brand-identity', 'digital-marketing']
  },
  {
    name: 'B2B Services', slug: 'b2b-services', icon: 'people', art: 'target',
    summary: 'Find the companies that fit your offer and start conversations with the people who make buying decisions.',
    question: 'What makes a lead worth following up?',
    body: 'Your sales team knows what a promising enquiry sounds like. We use those signals to select accounts, choose useful content and agree when a contact is ready for a call. Each handover explains what caught the buyer’s attention.',
    items: ['Target industries, company sizes, roles and exclusions', 'Campaign materials and a distribution plan', 'Lead qualification rules and a handover format for sales'],
    tags: ['Account research', 'Lead generation', 'Syndication'],
    action: 'Plan a B2B campaign',
    example: ['Reaching a buying group', 'For a software vendor targeting banks, a security lead may need a technical guide while a finance director wants a cost comparison. We plan separate messages and record which resource each person requested so sales can follow up with a relevant question.'],
    related: ['business-consulting', 'digital-marketing', 'web-development']
  },
  {
    name: 'SEO', slug: 'seo', icon: 'search', art: 'search',
    summary: 'Help people find your business in search and land on a page that answers their question.',
    question: 'Can buyers find your best pages?',
    body: 'We compare the queries your site appears for with the services you want to sell. Then we check whether search engines can reach the right pages, where visitors get stuck and which changes are most likely to help.',
    items: ['A technical audit with fixes ranked by impact and effort', 'A map of search terms to existing and proposed pages', 'A reporting plan for search clicks and relevant enquiries'],
    tags: ['Technical SEO', 'Search intent', 'Content'],
    action: 'Discuss your website',
    example: ['Turning searches into enquiries', 'A supplier ranks for a broad product term, but buyers need a specific material and size. We check the search results, improve the matching product page, add specification links and measure how often visitors request a quote.'],
    related: ['web-development', 'digital-marketing', 'business-consulting']
  },
  {
    name: 'Digital Marketing', slug: 'digital-marketing', icon: 'spark', art: 'growth',
    summary: 'Reach customers through paid ads, social media, email and content, with a clear role for each channel.',
    question: 'Which channels deserve your budget?',
    body: 'We review where enquiries come from and what happens after the first click. That helps us choose which channels to test, what to say and how to tell if an ad, newsletter or post is bringing in the right customers.',
    items: ['A channel plan with budget priorities and a publishing calendar', 'Campaign copy, creative and landing page recommendations', 'Reports that connect spend and engagement to enquiries'],
    tags: ['Paid media', 'Social media', 'Email'],
    action: 'Plan a campaign',
    example: ['Promoting a webinar', 'We might use LinkedIn to introduce a speaker, a landing page to explain the session and email reminders for registered guests. Comparing registrations with attendance helps us decide what to change for the next event.'],
    related: ['seo', 'b2b-services', 'brand-identity']
  },
  {
    name: 'Web Development', slug: 'web-development', icon: 'code', art: 'web',
    summary: 'Build a website, online store or application that makes it easy to enquire, buy or get work done.',
    question: 'What should a visitor be able to do?',
    body: 'We start with a task, such as requesting a demo or checking out on a phone. We map the steps, design the screens and build a responsive site your team can update. Before launch we test the complete journey, including forms and integrations.',
    items: ['A sitemap and page layouts built around visitor tasks', 'Responsive development with editable content', 'Launch checks and a maintenance plan'],
    tags: ['Websites', 'E-commerce', 'Apps'],
    action: 'Discuss a build',
    example: ['Making a demo easier to book', 'When a product page sends visitors to a generic contact form, sales has to ask which product they meant. A dedicated demo form can carry that detail through and show visitors what to expect next.'],
    related: ['brand-identity', 'seo', 'digital-marketing']
  },
  {
    name: 'Brand Identity', slug: 'brand-identity', icon: 'pen', art: 'brand',
    summary: 'Create a brand people recognise, from your positioning and logo to your website and sales materials.',
    question: 'What should customers remember?',
    body: 'We ask what people value about your business and how you want to sound. Together we turn those answers into a message, a visual identity and practical guidelines your team can use across a proposal, an advert or an entire website.',
    items: ['A positioning statement and key messages', 'Logo variations, colour palette and typography', 'Reusable templates and guidelines for your team'],
    tags: ['Positioning', 'Logo design', 'Brand kits'],
    action: 'Discuss your brand',
    example: ['Launching a new service', 'A consultancy introducing a new offer may need a headline, a one-page brochure and a matching website section. We develop the message once, then adapt the layout and copy to the way each piece will be used.'],
    related: ['business-consulting', 'web-development', 'digital-marketing']
  }
];
