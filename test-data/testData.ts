export const testData = {
  simpleForm: { message: 'Welcome to TestMu AI' },
  slider: { initialValue: 15, targetValue: 95 },
  inputForm: {
    name: 'Tushar Test',
    email: 'playwright102@example.com',
    password: process.env.TEST_FORM_PASSWORD ?? '',
    company: 'TestMu AI',
    website: 'https://www.testmuai.com',
    country: 'United States',
    city: 'Vadodara',
    address1: 'Manjalpur',
    address2: 'Tulsidham',
    state: 'Gujarat',
    zipCode: '390011',
  },
};
