// The demo videos, in course order. The app behind each one is in demoApps.js, under the same id.
// try: what to type in the chat; {order} becomes an open order of the signed-in user. page: the CRM page that shows the same data.
// look: instead of try, when there is nothing to ask yet.
const ALL = [
  {
    id: 'demo_0',
    title: 'Add an AI Chat to Your Existing Product: Login, Keys, Go Live',
    gain: 'Your own product has an AI chat that knows who is signed in, without a second login.',
    video: 'DB9gqWg9Jyo',
    page: '/owner/inventory',
    try: [],
    look: 'It already knows who is signed in. It gets its first skill in the next demo.',
  },
  {
    id: 'demo_1',
    title: 'Show a List From Your API in an AI Chat (GET)',
    gain: 'Your users ask for their open orders in the chat, and see a clear list that comes from your own API.',
    video: 'QZMZRyCeRlI',
    page: '/owner/purchase-orders',
    try: ['Show me my purchase orders'],
  },
  {
    id: 'demo_2',
    title: 'One API Answer, Two Ways: a Sentence or a Card',
    gain: 'One API answers in two ways: as a plain sentence, or as a card.',
    video: 'TPaNRZBneSs',
    page: '/owner/inventory',
    try: ['How much rice do we have?'],
  },
  {
    id: 'demo_3',
    title: 'Let Users Ask for Any Record: Variables in API Calls',
    gain: 'One API call works for every item your users ask about.',
    video: 'as8xZhIz30w',
    page: '/owner/inventory',
    try: ['How much chicken do we have?', 'How much paneer do we have?'],
  },
  {
    id: 'demo_4',
    title: 'Look Up a Record by Number, With a Friendly 404',
    gain: 'Your users type a number and get that record, or a friendly answer when it does not exist.',
    video: 'jAKvKBW3IOY',
    page: '/owner/purchase-orders',
    try: ['Show me purchase order {order}', 'Show me purchase order PO-9999'],
  },
  {
    id: 'demo_5',
    title: 'Create a Record From One Sentence (POST)',
    gain: 'One sentence becomes a new record in your system, after the user has checked it.',
    video: 'by90imB6q1c',
    page: '/owner/purchase-orders',
    try: ['Order 10 kg of chicken from FreshMeat'],
  },
  {
    id: 'demo_6',
    title: 'Update Records From Chat, and Keep Your Rules (PATCH, 409)',
    gain: 'Your users change records from the chat, and your own rules can still say no.',
    video: '0aUDhmm2QHA',
    page: '/owner/purchase-orders',
    try: ['Change the quantity of {order} to 15'],
  },
  {
    id: 'demo_7',
    title: 'Approve or Reject With Buttons in the Chat',
    gain: 'Your users approve or reject with one click on a card in the chat.',
    video: 'CI_wQQx7huI',
    page: '/owner/purchase-orders',
    try: ['I want to decide on purchase order {order}'],
  },
  {
    id: 'demo_8',
    title: 'Upload Files From an AI Chat (multipart/form-data)',
    gain: 'Your users report a problem from the chat, with a screenshot that goes to your API.',
    video: 'htrslDKTJW4',
    page: '/owner/inventory',
    try: ['I want to report a problem: table 4 will not close. You can call me tomorrow at 3 pm'],
  },
  {
    id: 'demo_9',
    title: 'One Sentence, Three API Calls, One Human Approval',
    gain: 'One sentence checks the stock, creates the order, and waits for a manager\'s approval.',
    video: '-hV_ciAsMEM',
    page: '/owner/inventory',
    try: ['Reorder rice', 'Reorder chicken'],
  },
];

// "Everything together" (finale: true) is always the last one, wherever new demos are added above.
export const DEMOS = [...ALL.filter((demo) => !demo.finale), ...ALL.filter((demo) => demo.finale)];
export const partOf = (id) => DEMOS.findIndex((demo) => demo.id === id) + 1;

// The first one with something to ask.
const FIRST = DEMOS.find((demo) => demo.try.length);

// The interactive demo: the CRM page with this demo's chat (demoFor in demoApps.js reads the id).
export const liveUrl = (demo) => `${demo.page}?demo=${demo.id}`;
export const FIRST_LIVE = liveUrl(FIRST);
