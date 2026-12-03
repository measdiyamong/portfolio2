export const profile = {
  name: 'Meas Diyamong',
  role: 'Junior UX/UI Designer',
  email: 'diyamong2005@gmail.com',
  location: 'Cambodia',
  github: 'https://github.com/Rocki2z',
  instagram: 'https://www.instagram.com/mdm.rocki_/',
  tiktok: 'https://www.tiktok.com/@rocki29mdm',
}

export const projects = [
  {
    number: '01',
    slug: 'pos-dashboard',
    title: 'POS Dashboard',
    category: 'DESKTOP · UX/UI CONCEPT',
    year: '2026',
    type: 'Self-initiated concept',
    platform: 'Desktop web',
    preview: 'pos',
    tags: ['Information hierarchy', 'Dashboard', 'Responsive UI'],
    summary: 'A point-of-sale dashboard concept for making everyday store tasks easier to scan and act on.',
    context: 'This independent design exercise explores how a small retail team might review sales, find products, and move between common store tasks in one place. It is a concept, not a redesign of a shipped POS product.',
    opportunity: 'A busy point-of-sale workspace can contain many competing tasks. The design opportunity is to make the most common actions and useful daily information easier to find.',
    hypothesis: 'Starting assumption to validate: retail staff benefit from a clear separation between sales overview, checkout, and inventory tasks, with key actions visible near the top level.',
    goal: 'Explore a dashboard structure that prioritizes checkout and product management while keeping a quick read on the day’s activity.',
    decisions: [
      { title: 'Make the next action obvious', detail: 'Keep checkout and product actions distinct from supporting sales information so the primary tasks are easy to spot.' },
      { title: 'Group information by task', detail: 'Use a compact left navigation for major areas and keep related sales figures together in the overview.' },
      { title: 'Design for quick scanning', detail: 'Use consistent labels, spacing, and restrained color to distinguish summaries from actionable lists.' },
    ],
    flow: ['Open dashboard', 'Review sales overview', 'Find a product or start checkout', 'Review the selected action'],
    screens: ['Daily overview', 'Product list', 'Checkout'],
    validation: 'The next step would be to test the navigation and checkout flow with retail staff, then revise the hierarchy based on what they find difficult.',
    note: 'Self-initiated concept. No formal user research or usability testing has been conducted; user needs and design decisions are hypotheses for future validation.',
  },
  {
    number: '02',
    slug: 'hotel-booking',
    title: 'Hotel Booking Experience',
    category: 'RESPONSIVE WEB · UX/UI CONCEPT',
    year: '2026',
    type: 'Self-initiated concept',
    platform: 'Responsive web',
    preview: 'figma',
    previewImage: '/images/hotel-booking-figma-thumbnail.png',
    designUrl: 'https://www.figma.com/design/l3i8qpoSIEaUDlYz91Bek2/Hotel-Booking-%E2%80%93-UI-Design?t=VcauZhGradGvgney-1',
    designEmbedUrl: 'https://embed.figma.com/design/l3i8qpoSIEaUDlYz91Bek2/Hotel-Booking-%E2%80%93-UI-Design?embed-host=portfolio2&page-selector=1&theme=light',
    referenceOnly: false,
    tags: ['Search & discovery', 'Booking flow', 'Responsive design'],
    summary: 'A hotel search and booking concept focused on helping travelers compare options and understand their next step.',
    context: 'This design exploration builds on my experience developing a hotel-booking application. The interface shown here is a design concept and should not be mistaken for a tested or shipped product interface.',
    opportunity: 'Travelers need to compare hotels and room options while keeping dates, prices, and booking details in view. This concept explores a more legible path from search to room selection.',
    hypothesis: 'Starting assumption to validate: travelers can compare options more confidently when dates, total price, and key room details are visible together.',
    goal: 'Explore a responsive search experience that keeps the search context visible while people compare accommodation options.',
    decisions: [
      { title: 'Keep search context close', detail: 'Place destination and date controls above results so travelers can refine the search without losing their place.' },
      { title: 'Support side-by-side scanning', detail: 'Give each result a consistent structure for image, name, key details, and price.' },
      { title: 'Make booking steps explicit', detail: 'Show a clear progression from choosing a hotel to selecting a room and reviewing booking details.' },
    ],
    flow: ['Enter destination and dates', 'Compare hotel results', 'Choose a room', 'Review booking details'],
    screens: ['Search results', 'Hotel details', 'Room selection'],
    validation: 'The next step would be to test whether people can compare total cost and room conditions, then improve the flow based on observed friction.',
    note: 'Self-initiated interface concept based on a hotel-booking development project. The visual screens are explorations, not validated product outcomes.',
  },
  {
    number: '03',
    slug: 'rocki-studio-frontend',
    title: 'Rocki Studio Frontend',
    category: 'WEB · UI DESIGN',
    year: '2026',
    type: 'Figma design reference',
    platform: 'Web frontend',
    preview: 'figma',
    previewImage: '/images/rocki-studio-figma-thumbnail.png',
    referenceOnly: true,
    designUrl: 'https://www.figma.com/design/5k7e4TRE7tuQwtPBSz29ds/Rocki-Studio-Frontend?node-id=0-1&p=f&t=JNYMkIempf8fUiPs-0',
    designEmbedUrl: 'https://embed.figma.com/design/5k7e4TRE7tuQwtPBSz29ds/Rocki-Studio-Frontend?node-id=0-1&embed-host=portfolio2&theme=light',
    tags: ['Frontend UI', 'Figma', 'Web design'],
    summary: 'A frontend UI design for Rocki Studio, shared as an interactive Figma reference.',
  },
]

export const skills = [
  { title: 'UX design', items: ['User flows', 'Information architecture', 'Wireframing', 'Interaction design'] },
  { title: 'UI design', items: ['Visual hierarchy', 'Typography & layout', 'Color & composition', 'Responsive interfaces'] },
  { title: 'Tools & technology', items: ['Figma', 'HTML / CSS / JavaScript', 'React & Angular', 'C# / ASP.NET Core'] },
]

export const experience = [
  {
    date: '2026',
    title: 'Content Creator',
    company: 'ZANDO',
    detail: 'Created fashion and lifestyle content and explored brand-focused visual storytelling. This experience strengthened my interest in visual communication and audience needs.',
  },
]

export const education = [
  { date: '2023 — 2026', title: 'Management Information Systems', place: 'SETEC Institute' },
]
