const CONSTANTS = {
  port: process.env.PORT,
  geoCodeUrl: {
    free: (q: string, key: string) =>
      `https://geocode.maps.co/search?q=${q}&api_key=${key}`,
    geoapify: (q: string, key: string) =>
      `https://api.geoapify.com/v1/geocode/search?text=${q}&apiKey=${key}`,
    googleAddressByLatLng: (
      { lat, lng }: { lat: number; lng: number },
      key: string
    ) =>
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${key}`,
  },
  autoComplete: {
    geoapify: (q: string, key: string) =>
      `https://api.geoapify.com/v1/geocode/autocomplete?text=${q}&apiKey=${key}`,
    googlePlacesSearch: (q: string, key: string) =>
      `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${q}&key=${key}`,
    googlePlace: (q: string, key: string) =>
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${q}&key=${key}`,
  },
  time: {
    oneSecond: 1000,
    oneMinute: 1000 * 60,
  },
  keys: {
    geoCode: {
      free: "668487088981c674734697ynf31d4e3",
      geoapify: "c97eb23343904c4d8262dfc7bfdc7405",
      googlePlaces: "AIzaSyDLrzX8XVyDmw1pk5RqYon9UecLY-i7BOs",
      googleGeocode: "AIzaSyAYGJ5_bjO2RjfaKCan55xZ5FYbsy9F3Fo",
    },
  },

  test: {
    stripe: {
      ssn: {
        pass: "0000",
        fail: "1111",
        verify: "2222",
      },
      ein: {
        pass: {
          profit: "000000000",
          nonProfit: "000000001",
        },
        fail: {
          identity: "111111111",
          verify: "111111112",
        },
        verify: "222222222",
      },
      bank: {
        pass: {
          routing: "110000000",
          account: "000123456789",
        },
        fail: {
          noAccount: {
            routing: "110000000",
            account: "000111111116",
          },
          closedAccount: {
            routing: "110000000",
            account: "000111111113",
          },
          noFunds: {
            routing: "110000000",
            account: "000222222227",
          },
          notAuthorized: {
            routing: "110000000",
            account: "000333333335",
          },
          invalidCurrency: {
            routing: "110000000",
            account: "000444444440",
          },
          instantMethod: {
            routing: "110000000",
            account: "000888888883",
          },
        },
      },
    },
  },
};

export default CONSTANTS;
