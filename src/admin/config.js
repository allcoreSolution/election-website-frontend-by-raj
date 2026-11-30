// Describes every managed resource. The generic ResourcePage builds tables and forms from this.
const pub = { name: 'published', label: 'Published on website', type: 'checkbox', default: true };
const order = { name: 'order', label: 'Display order', type: 'number' };
export const RESUME = { name: 'resume', label: 'Resume', type: 'link', readOnly: true };

export const RESOURCES = {
  services: {
    title: 'Services', endpoint: '/services', canCreate: true,
    columns: [{ key: 'title', label: 'Title' }, { key: 'order', label: 'Order' }, { key: 'published', label: 'Status', type: 'bool' }],
    fields: [
      { name: 'title', label: 'Title', required: true }, { name: 'slug', label: 'URL slug (auto if empty)' },
      { name: 'icon', label: 'Icon name (e.g. Search, Target, Users)' },
      { name: 'short', label: 'Short description', type: 'textarea' }, { name: 'overview', label: 'Overview', type: 'textarea', rows: 5 },
      { name: 'image', label: 'Image', type: 'image' }, { name: 'banner', label: 'Banner image', type: 'image' },
      { name: 'whatWeDo', label: 'What we do (one per line)', type: 'list' }, { name: 'deliverables', label: 'Key deliverables (one per line)', type: 'list' },
      { name: 'benefits', label: 'Benefits (one per line)', type: 'list' }, { name: 'related', label: 'Related service slugs (one per line)', type: 'list' },
      order, pub,
    ],
  },
  projects: {
    title: 'Projects', endpoint: '/projects', canCreate: true,
    columns: [{ key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'published', label: 'Status', type: 'bool' }],
    fields: [
      { name: 'title', label: 'Title', required: true }, { name: 'slug', label: 'URL slug (auto if empty)' },
      { name: 'category', label: 'Category', required: true }, { name: 'client', label: 'Client' }, { name: 'year', label: 'Year' },
      { name: 'summary', label: 'Summary', type: 'textarea' }, { name: 'description', label: 'Description', type: 'textarea', rows: 6 },
      { name: 'cover', label: 'Cover image', type: 'image' }, { name: 'images', label: 'Gallery image URLs (one per line; upload in Media Library)', type: 'list' },
      { name: 'published', label: 'Authorised for public display', type: 'checkbox', default: false },
    ],
  },
  team: {
    title: 'Team', endpoint: '/team', canCreate: true,
    columns: [{ key: 'name', label: 'Name' }, { key: 'role', label: 'Designation' }, { key: 'published', label: 'Status', type: 'bool' }],
    fields: [
      { name: 'name', label: 'Name', required: true }, { name: 'role', label: 'Designation', required: true },
      { name: 'bio', label: 'Biography', type: 'textarea' }, { name: 'photo', label: 'Photo', type: 'image' },
      { name: 'leadership', label: 'Show as leadership', type: 'checkbox' }, order, pub,
    ],
  },
  jobs: {
    title: 'Careers', endpoint: '/jobs', canCreate: true,
    columns: [{ key: 'title', label: 'Title' }, { key: 'type', label: 'Type' }, { key: 'published', label: 'Status', type: 'bool' }],
    fields: [
      { name: 'title', label: 'Job title', required: true },
      { name: 'type', label: 'Employment type', type: 'select', options: ['Full time', 'Part time', 'Contract', 'Internship'] },
      { name: 'location', label: 'Location' }, { name: 'description', label: 'Description', type: 'textarea', rows: 5 },
      { name: 'requirements', label: 'Requirements (one per line)', type: 'list' }, pub,
    ],
  },
  applications: {
    title: 'Job Applications', endpoint: '/applications', statuses: ['New', 'Reviewing', 'Shortlisted', 'Rejected', 'Hired'],
    columns: [{ key: 'name', label: 'Applicant' }, { key: 'job.title', label: 'Job' }, { key: 'createdAt', label: 'Date', type: 'date' }, { key: 'status', label: 'Status', type: 'status' }],
    fields: [
      { name: 'name', label: 'Name', readOnly: true }, { name: 'email', label: 'Email', readOnly: true }, { name: 'phone', label: 'Phone', readOnly: true },
      { name: 'job.title', label: 'Applied for', readOnly: true }, { name: 'coverNote', label: 'Cover note', readOnly: true }, RESUME,
      { name: 'status', label: 'Status', type: 'select', options: ['New', 'Reviewing', 'Shortlisted', 'Rejected', 'Hired'] },
    ],
  },
  contacts: {
    title: 'Contact Inquiries', endpoint: '/contacts', statuses: ['New', 'In progress', 'Resolved'],
    columns: [{ key: 'name', label: 'Name' }, { key: 'subject', label: 'Subject' }, { key: 'createdAt', label: 'Date', type: 'date' }, { key: 'status', label: 'Status', type: 'status' }],
    fields: [
      { name: 'name', label: 'Name', readOnly: true }, { name: 'email', label: 'Email', readOnly: true }, { name: 'phone', label: 'Phone', readOnly: true },
      { name: 'organization', label: 'Organization', readOnly: true }, { name: 'subject', label: 'Subject', readOnly: true }, { name: 'message', label: 'Message', readOnly: true },
      { name: 'status', label: 'Status', type: 'select', options: ['New', 'In progress', 'Resolved'] },
    ],
  },
  consultations: {
    title: 'Consultation Bookings', endpoint: '/consultations', statuses: ['New', 'Confirmed', 'Completed', 'Cancelled'],
    columns: [{ key: 'name', label: 'Name' }, { key: 'service', label: 'Service' }, { key: 'date', label: 'Preferred date' }, { key: 'status', label: 'Status', type: 'status' }],
    fields: [
      { name: 'name', label: 'Name', readOnly: true }, { name: 'email', label: 'Email', readOnly: true }, { name: 'phone', label: 'Phone', readOnly: true },
      { name: 'organization', label: 'Organization', readOnly: true }, { name: 'service', label: 'Service', readOnly: true },
      { name: 'date', label: 'Preferred date', readOnly: true }, { name: 'time', label: 'Preferred time', readOnly: true }, { name: 'requirements', label: 'Requirements', readOnly: true },
      { name: 'status', label: 'Status', type: 'select', options: ['New', 'Confirmed', 'Completed', 'Cancelled'] },
    ],
  },
  testimonials: {
    title: 'Testimonials', endpoint: '/testimonials', canCreate: true,
    columns: [{ key: 'name', label: 'Name' }, { key: 'sample', label: 'Sample', type: 'bool' }, { key: 'published', label: 'Status', type: 'bool' }],
    fields: [
      { name: 'name', label: 'Name', required: true }, { name: 'designation', label: 'Designation' },
      { name: 'quote', label: 'Testimonial', type: 'textarea', required: true },
      { name: 'sample', label: 'This is a sample (will be labelled on the site)', type: 'checkbox' },
      { name: 'published', label: 'Published on website', type: 'checkbox', default: false },
    ],
  },
};

const PAGES = ['home', 'about', 'services', 'work', 'team', 'careers', 'contact', 'consultation'];
export const SETTINGS = {
  settings: { title: 'Website Settings', groups: [{ key: 'site', title: 'Branding, Contact & Social Links', fields: [
    { name: 'name', label: 'Website Name' },
    { name: 'subname', label: 'Website Subtitle' },
    { name: 'logo', label: 'Website Logo', type: 'image' },
    { name: 'favicon', label: 'Favicon Icon', type: 'image' },
    { name: 'phone', label: 'Hotline Phone' },
    { name: 'whatsapp', label: 'WhatsApp Number' },
    { name: 'email', label: 'Official Email' },
    { name: 'altEmail', label: 'Secondary Email' },
    { name: 'address', label: 'Headquarters Address' },
    { name: 'hours', label: 'War Room Timing / Readiness' },
    { name: 'mapsUrl', label: 'Google Maps Link' },
    { name: 'tagline', label: 'Brand Tagline', type: 'textarea' },
    { name: 'facebook', label: 'Facebook URL' },
    { name: 'instagram', label: 'Instagram URL' },
    { name: 'youtube', label: 'YouTube URL' },
    { name: 'x', label: 'X (Twitter) URL' },
    { name: 'linkedin', label: 'LinkedIn URL' },
  ] }] },
  content: { title: 'Website Content', groups: [
    { key: 'home', title: 'Home page', fields: [
      { name: 'heroTitle', label: 'Hero headline' }, { name: 'heroText', label: 'Hero text', type: 'textarea' }, { name: 'heroImage', label: 'Hero background image', type: 'image' },
      { name: 'introTitle', label: 'Introduction title' }, { name: 'introText', label: 'Introduction text', type: 'textarea' }, { name: 'introImage', label: 'Introduction image', type: 'image' },
      { name: 'stats', label: 'Statistics: one per line as Label|Value. Use verified figures only. Leave empty to hide.', type: 'textarea' },
    ] },
    { key: 'about', title: 'About page', fields: [
      { name: 'intro', label: 'Introduction', type: 'textarea' }, { name: 'vision', label: 'Vision', type: 'textarea' }, { name: 'mission', label: 'Mission', type: 'textarea' },
      { name: 'values', label: 'Core values: one per line as Title|Description', type: 'textarea' }, { name: 'approach', label: 'Approach', type: 'textarea' },
    ] },
  ] },
  seo: { title: 'SEO Management', groups: [{ key: 'seo', title: 'Meta titles and descriptions', fields: [
    { name: 'defaultTitle', label: 'Default title' }, { name: 'defaultDescription', label: 'Default description', type: 'textarea' }, { name: 'ogImage', label: 'Default share image', type: 'image' },
    ...PAGES.flatMap((p) => [{ name: `${p}_title`, label: `${p} page title` }, { name: `${p}_desc`, label: `${p} page description`, type: 'textarea' }]),
  ] }] },
};
