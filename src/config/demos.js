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
  {
    id: 'demo_10',
    title: 'Find a Record by a Search Value: GET With a Query',
    gain: 'Your users look up a customer by phone number, and hear it kindly when there is none.',
    page: '/owner/inventory',
    try: ['Show the loyalty points for +911111111111', 'Show the loyalty points for +919999999999'],
  },
  {
    id: 'demo_11',
    title: 'Delete From Chat, but Ask First (DELETE)',
    gain: 'Nothing is deleted before your user has read the warning and confirmed it, and your API can still say no.',
    page: '/owner/purchase-orders',
    try: ['Delete purchase order {order}'],
  },
  {
    id: 'demo_12',
    title: 'A Plain List, One Card per Item',
    gain: 'Your users ask what is running low, and get one card for every item.',
    page: '/owner/inventory',
    try: ['What is running low?'],
  },
  {
    id: 'demo_13',
    title: 'An Object and Its Array on One Card',
    gain: 'The total and every dish of a bill, together on one card.',
    page: '/owner',
    try: ['Show the bill of table T6'],
  },
  {
    id: 'demo_14',
    title: 'A Button on Every Card',
    gain: 'A button on each card asks your API for more, without another question.',
    page: '/owner',
    try: ['Which tables are open?'],
  },
  {
    id: 'demo_15',
    title: 'One, Two or Three Buttons per Card',
    gain: 'Your users open, change or switch off one item, right on its card.',
    page: '/owner/menu',
    try: ['Show the menu'],
  },
  {
    id: 'demo_16',
    title: 'A Button That Starts a Whole Chain',
    gain: 'One click on a card checks, orders and asks the manager.',
    page: '/owner/inventory',
    try: ['Show the inventory'],
  },
  {
    id: 'demo_17',
    title: 'A Button That Opens a Form',
    gain: 'The form knows which order it is about, and asks only for what is missing.',
    page: '/owner/purchase-orders',
    try: ['Which orders are waiting?'],
  },
  {
    id: 'demo_18',
    title: 'API, Chain or Skill: Which Button When',
    gain: 'All three kinds of buttons on one card, and when to take which.',
    page: '/owner/inventory',
    try: ['Show our suppliers'],
  },
  {
    id: 'demo_19',
    title: 'Long Lists, a Page at a Time',
    gain: 'Your users go through a long list with Show more, and your API sends only one page at a time.',
    page: '/owner/purchase-orders',
    try: ['Show the order history'],
  },
  {
    id: 'demo_20',
    title: 'Import Many API Calls at Once: cURL or OpenAPI',
    gain: 'One file brings in many API calls, ready to use in the chat.',
    page: '/owner/orders',
    try: ['What is the status of order ord_201?'],
  },
  {
    id: 'demo_21',
    title: 'Send a File as JSON, XML or Binary',
    gain: 'Your API gets the file in the form it already expects.',
    page: '/owner/purchase-orders',
    try: ['Add this invoice to order {order}'],
  },
  {
    id: 'demo_22',
    title: 'Better Forms: Dropdowns and Checks Across Fields',
    gain: 'The form asks for a phone number only when your user wants a call, and says so before anything is sent.',
    page: '/owner/inventory',
    try: ['Table 4 will not close, please get back to me'],
  },
  {
    id: 'demo_23',
    title: 'When a Question Fails, Teach It Once',
    gain: 'A question the chat did not know yesterday works today, in every app.',
    page: '/owner/inventory',
    try: ['What should I buy today?'],
  },
  {
    id: 'demo_all', finale: true,
    title: 'Everything Together: Look, Check, Pay',
    gain: 'Your users see what is open, look into it and pay, without leaving the chat.',
    page: '/owner/purchase-orders',
    try: ['What do we have to pay?'],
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
