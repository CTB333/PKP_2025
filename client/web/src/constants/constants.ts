const CARD_WIDTH = 300;
const SPACING_DEFAULT = 8;

export const CONSTANTS = {
  apiUrl: process.env.REACT_APP_API_ENDPOINT,
  apiToken: process.env.REACT_APP_API_CLIENT_TOKEN,
  card: {
    width: CARD_WIDTH,
  },
  spacingDefault: SPACING_DEFAULT,
  containerMinHeight: CARD_WIDTH + SPACING_DEFAULT * 4,
  env: process.env.REACT_APP_ENV,
};
