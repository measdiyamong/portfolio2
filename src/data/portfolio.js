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
    slug: 'fashion-shopping',
    title: 'Fashion Shopping Flow',
    category: 'MOBILE · UX/UI CONCEPT',
    year: '2026',
    type: 'Self-initiated concept',
    platform: 'Mobile app',
    preview: 'fashion',
    tags: ['Product discovery', 'Mobile UI', 'Shopping flow'],
    summary: 'A mobile shopping concept that explores a calmer path from browsing a collection to reviewing a bag.',
    context: 'This independent concept draws on my experience creating fashion and lifestyle content at ZANDO. It is not commissioned by, affiliated with, or a digital product for ZANDO.',
    opportunity: 'Fashion shoppers move between visual discovery and practical details such as size, color, and price. This concept explores presenting those details without losing the visual appeal of the collection.',
    hypothesis: 'Starting assumption to validate: shoppers want product imagery and essential selection details to stay easy to compare as they browse on a small screen.',
    goal: 'Explore a mobile flow that supports collection discovery, product comparison, and a clear next step into the shopping bag.',
    decisions: [
      { title: 'Let imagery lead discovery', detail: 'Use a consistent product grid so the collection feels browsable while keeping names and prices close to each item.' },
      { title: 'Keep product choices together', detail: 'Present size, color, and bag actions in a focused product view rather than spreading them across the browsing flow.' },
      { title: 'Make progress easy to follow', detail: 'Use clear transitions between collection, product details, and bag review to orient the shopper.' },
    ],
    flow: ['Browse a collection', 'Open a product', 'Choose size and color', 'Review the shopping bag'],
    screens: ['Collection', 'Product details', 'Shopping bag'],
    validation: 'The next step would be to observe shoppers comparing products on mobile and test whether the selection and bag steps feel clear.',
    note: 'Self-initiated concept inspired by my content-creation experience. It is not ZANDO work. No formal user research or usability testing has been conducted.',
  },
  {
    number: '03',
    slug: 'hotel-booking',
    title: 'Hotel Booking Experience',
    category: 'RESPONSIVE WEB · UX/UI CONCEPT',
    year: '2026',
    type: 'Self-initiated concept',
    platform: 'Responsive web',
    preview: 'hotel',
    designUrl: 'https://www.figma.com/design/l3i8qpoSIEaUDlYz91Bek2/Hotel-Booking-%E2%80%93-UI-Design?t=VcauZhGradGvgney-1',
    designEmbedUrl: 'https://embed.figma.com/design/l3i8qpoSIEaUDlYz91Bek2/Hotel-Booking-%E2%80%93-UI-Design?embed-host=portfolio2&page-selector=1&theme=light',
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
