import CONSTANTS from "../constants";
import { IAddress, ICreateAddress } from "../interfaces/address";
import { Address } from "../models/addressModel";
import StringValidation from "../validation/stringValidation";
import Log from "./Log";

export const addressToString = ({
  street,
  city,
  state,
  postal,
  country,
}: ICreateAddress) => `${street} ${city} ${state} ${postal} ${country}`;

const getLatLng = async (
  createAddress: ICreateAddress,
  controller: AbortController
) => {
  const addressString = addressToString(createAddress).replace(" ", "%20");

  const response = await fetch(
    CONSTANTS.geoCodeUrl.geoapify(
      addressString,
      CONSTANTS.keys.geoCode.geoapify
    ),
    { signal: controller.signal }
  );
  const data = await response.json();

  if (data?.features === undefined || !Array.isArray(data?.features))
    throw new Error(`Expected to recieve an array of geolocations`);

  const results = data.features;
  const addresses: IAddress[] = [];

  for (let {
    properties: { lat, lon: lng },
  } of results) {
    let address: IAddress = {
      lat,
      lng,
      ...createAddress,
    };
    // Log.log(Log.json(address));
    addresses.push(address);
  }

  return addresses;
};

// **** Depreciated ****
const autoCompleteGeoCode = async (text: string) => {
  const addresses: IAddress[] = [];
  const addressString = text.replace(" ", "%20");

  const response = await fetch(
    CONSTANTS.geoCodeUrl.geoapify(
      addressString,
      CONSTANTS.keys.geoCode.geoapify
    )
  );
  const data = await response.json();

  if (!data?.features || !Array.isArray(data?.features))
    throw new Error(`Unexpected Response Type`);

  for (let { properties } of data.features) {
    if (
      StringValidation.isEmptyOrNull(properties.address_line1) ||
      StringValidation.isEmptyOrNull(properties.city) ||
      StringValidation.isEmptyOrNull(properties.postcode) ||
      (StringValidation.isEmptyOrNull(properties.state_code) &&
        StringValidation.isEmptyOrNull(properties.state)) ||
      StringValidation.isEmptyOrNull(properties.country)
    ) {
      Log.log(Log.json(properties));
      continue;
    }

    let iAddress: IAddress = {
      street: properties.address_line1,
      city: properties.city,
      postal: properties.postcode,
      state: properties?.state_code ?? properties.state,
      country: properties.country,
      lat: properties.lat,
      lng: properties.lon,
    };
    let address = new Address(iAddress);

    if (
      addresses
        .map((v) => new Address(v).toString())
        .includes(address.toString())
    )
      continue;

    addresses.push(address);
  }

  return addresses;
};

const autoComplete = async (text: string, controller?: AbortController) => {
  const addressString = text
    .replace(",", "")
    .replace("+", "%2B")
    .replace(" ", "%20");

  let response = await fetch(
    CONSTANTS.autoComplete.googlePlacesSearch(
      addressString,
      CONSTANTS.keys.geoCode.googlePlaces
    ),
    { signal: controller?.signal }
  );
  let data = await response.json();

  if (data.status !== "OK") {
    Log.yellow(Log.json(data));
    Log.red(`Google invlaid status ^`);
    throw new Error(`Invalid response type`);
  }

  const results = data.predictions;
  const addresses: IAddress[] = [];

  for await (let place of results) {
    let placeId = place.place_id;
    response = await fetch(
      CONSTANTS.autoComplete.googlePlace(
        placeId,
        CONSTANTS.keys.geoCode.googlePlaces
      )
    );
    data = await response.json();
    if (data.status !== "OK") {
      Log.yellow(`${Log.json(data)}`);
      Log.red(`Skipping place ${placeId}`);
      continue;
    }

    const result = data.result;
    const address = googlePlaceToAddress(result);

    if (address === undefined) continue;

    addresses.push(address);
  }

  return addresses;
};

const googlePlaceToAddress = (data: any) => {
  enum GooglePlaceTypes {
    City = "locality",
    Country = "country",
    StreetName = "route",
    StreetNumber = "street_number",
    State = "administrative_area_level_1",
    Postal = "postal_code",
  }
  const validTypes = [
    GooglePlaceTypes.City,
    GooglePlaceTypes.Country,
    GooglePlaceTypes.Postal,
    GooglePlaceTypes.State,
    GooglePlaceTypes.StreetName,
    GooglePlaceTypes.StreetNumber,
  ];
  let streetNumber = "";
  let street = "";
  let state = "";
  let city = "";
  let postal = "";
  let country = "";
  let lat = data.geometry.location.lat;
  let lng = data.geometry.location.lng;

  for (let { types, short_name, long_name } of data.address_components) {
    let valid = false;
    let validType = "";
    for (let type of types) {
      if (validTypes.includes(type)) {
        valid = true;
        validType = type;
      }
    }

    if (!valid) continue;

    switch (validType) {
      case GooglePlaceTypes.Country:
        country = short_name;
        break;
      case GooglePlaceTypes.City:
        city = short_name;
        break;
      case GooglePlaceTypes.Postal:
        postal = short_name;
        break;
      case GooglePlaceTypes.State:
        state = short_name;
        break;
      case GooglePlaceTypes.StreetName:
        street = long_name;
        break;
      case GooglePlaceTypes.StreetNumber:
        streetNumber = short_name;
        break;
      default:
        break;
    }
  }

  if (
    StringValidation.isEmptyOrNull(streetNumber.trim()) ||
    StringValidation.isEmptyOrNull(street.trim()) ||
    StringValidation.isEmptyOrNull(state.trim()) ||
    StringValidation.isEmptyOrNull(city.trim()) ||
    StringValidation.isEmptyOrNull(postal.trim()) ||
    StringValidation.isEmptyOrNull(country.trim())
  )
    return undefined;

  let address: IAddress = {
    country,
    state,
    city,
    postal,
    street: `${streetNumber} ${street}`,
    lat,
    lng,
  };

  return address;
};

const getAddressFromLatLng = async (
  location: { lat: number; lng: number },
  controller?: AbortController
) => {
  const apiKey = CONSTANTS.keys.geoCode.googleGeocode;
  const url = CONSTANTS.geoCodeUrl.googleAddressByLatLng(location, apiKey);

  let response = await fetch(url, { signal: controller?.signal });
  let json = await response.json();

  const status = json.status;

  if (status !== "OK") {
    Log.yellow(Log.json(json), false);
    Log.yellow(`Google Geocode Access Denied`, false);
    throw new Error(`Google Access Denied`);
  }

  const results = json.results as any[];
  const locationData = results
    .map((result) => googlePlaceToAddress(result))
    .filter((result) => result);

  if (locationData.length === 0) return undefined;

  return locationData[0];
};

const GeoLocation = {
  getLatLng,
  autoComplete,
  toString,
  getAddressFromLatLng,
};

export default GeoLocation;
