import InterfaceValidation from "../interfaceValidation";

describe("InterfaceValidation", () => {
  describe("InterfaceValidation.Address", () => {
    describe("InterfaceValidation.Address.createAddress", () => {
      const validData = {
        street: "123 Main St",
        city: "New York",
        postal: "10001",
        state: "NY",
        country: "USA",
      };

      it("should return valid address object for correct input", () => {
        const result = InterfaceValidation.Address.createAddress(validData);
        expect(result).toEqual(validData);
      });

      describe("street", () => {
        it("should pass with valid street", () => {
          const result = InterfaceValidation.Address.createAddress(validData);
          expect(result.street).toBe(validData.street);
        });

        it("should throw if street is empty", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              street: "",
            })
          ).toThrow("Missing address street");
        });

        it("should throw if street is null", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              street: null,
            })
          ).toThrow("Missing address street");
        });

        it("should throw if street is not a string", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              street: 123,
            })
          ).toThrow("Expected street to be a string");
        });
      });

      describe("city", () => {
        it("should pass with valid city", () => {
          const result = InterfaceValidation.Address.createAddress(validData);
          expect(result.city).toBe(validData.city);
        });

        it("should throw if city is empty", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              city: "",
            })
          ).toThrow("Missing address city");
        });

        it("should throw if city is null", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              city: null,
            })
          ).toThrow("Missing address city");
        });

        it("should throw if city is not a string", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              city: {},
            })
          ).toThrow("Expected city to be a string");
        });
      });

      describe("postal", () => {
        it("should pass with valid postal", () => {
          const result = InterfaceValidation.Address.createAddress(validData);
          expect(result.postal).toBe(validData.postal);
        });

        it("should throw if postal is empty", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              postal: "",
            })
          ).toThrow("Missing address zip code");
        });

        it("should throw if postal is null", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              postal: null,
            })
          ).toThrow("Missing address zip code");
        });

        it("should throw if postal is not a string", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              postal: 99999,
            })
          ).toThrow("Expected zip code to be a string");
        });
      });

      describe("state", () => {
        it("should pass with valid state", () => {
          const result = InterfaceValidation.Address.createAddress(validData);
          expect(result.state).toBe(validData.state);
        });

        it("should throw if state is empty", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              state: "",
            })
          ).toThrow("Missing address state");
        });

        it("should throw if state is null", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              state: null,
            })
          ).toThrow("Missing address state");
        });

        it("should throw if state is not a string", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              state: true,
            })
          ).toThrow("Expected state to be a string");
        });
      });

      describe("country", () => {
        it("should pass with valid country", () => {
          const result = InterfaceValidation.Address.createAddress(validData);
          expect(result.country).toBe(validData.country);
        });

        it("should throw if country is empty", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              country: "",
            })
          ).toThrow("Missing address country");
        });

        it("should throw if country is null", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              country: null,
            })
          ).toThrow("Missing address country");
        });

        it("should throw if country is not a string", () => {
          expect(() =>
            InterfaceValidation.Address.createAddress({
              ...validData,
              country: false,
            })
          ).toThrow("Expected country to be a string");
        });
      });
    });

    describe("InterfaceValidation.Address.hasLatLng", () => {
      const validData = {
        lat: 40,
        lng: -74,
      };

      it("should return valid lat/lng object for correct input", () => {
        const result = InterfaceValidation.Address.hasLatLng(validData);
        expect(result).toEqual({
          lat: validData.lat,
          lng: validData.lng,
        });
      });

      describe("lat", () => {
        it("should pass with valid lat", () => {
          const result = InterfaceValidation.Address.hasLatLng(validData);
          expect(result.lat).toBe(validData.lat);
        });

        it("should throw if lat is empty", () => {
          expect(() =>
            InterfaceValidation.Address.hasLatLng({
              ...validData,
              lat: "",
            })
          ).toThrow("Missing Latitude");
        });

        it("should throw if lat is null", () => {
          expect(() =>
            InterfaceValidation.Address.hasLatLng({
              ...validData,
              lat: null,
            })
          ).toThrow("Missing Latitude");
        });

        it("should throw if lat is not an integer", () => {
          expect(() =>
            InterfaceValidation.Address.hasLatLng({
              ...validData,
              lat: "40.123",
            })
          ).toThrow("Expected Latitude to be a integer");
        });
      });

      describe("lng", () => {
        it("should pass with valid lng", () => {
          const result = InterfaceValidation.Address.hasLatLng(validData);
          expect(result.lng).toBe(validData.lng);
        });

        it("should throw if lng is empty", () => {
          expect(() =>
            InterfaceValidation.Address.hasLatLng({
              ...validData,
              lng: "",
            })
          ).toThrow("Missing Longitude");
        });

        it("should throw if lng is null", () => {
          expect(() =>
            InterfaceValidation.Address.hasLatLng({
              ...validData,
              lng: null,
            })
          ).toThrow("Missing Longitude");
        });

        it("should throw if lng is not an integer", () => {
          expect(() =>
            InterfaceValidation.Address.hasLatLng({
              ...validData,
              lng: "-74.987",
            })
          ).toThrow("Expected Longitude to be a integer");
        });
      });
    });
  });

  describe("InterfaceValidation.Event.getEventValidation", () => {
    const baseData = {
      all: true,
      eventIds: ["event1", "event2"],
    };

    it("should return valid data when all required fields are provided", () => {
      const result = InterfaceValidation.Event.getEventValidation(baseData);
      expect(result).toEqual({
        all: true,
        eventIds: ["event1", "event2"],
        location: undefined,
      });
    });

    describe("all", () => {
      it("should pass with all set to true", () => {
        const result = InterfaceValidation.Event.getEventValidation({
          ...baseData,
          all: true,
        });
        expect(result.all).toBe(true);
      });

      it("should throw if all is undefined", () => {
        expect(() =>
          InterfaceValidation.Event.getEventValidation({
            ...baseData,
            all: undefined,
          })
        ).toThrow(`Missing argument: all`);
      });

      it("should throw if all is null", () => {
        expect(() =>
          InterfaceValidation.Event.getEventValidation({
            ...baseData,
            all: null,
          })
        ).toThrow("Missing argument: all");
      });

      it("should throw if all is not a boolean", () => {
        expect(() =>
          InterfaceValidation.Event.getEventValidation({
            ...baseData,
            all: "yes",
          })
        ).toThrow("Invalid argument type: all");
      });
    });

    describe("eventIds", () => {
      it("should pass with valid eventIds array", () => {
        const result = InterfaceValidation.Event.getEventValidation(baseData);
        expect(result.eventIds).toEqual(["event1", "event2"]);
      });

      it("should throw if eventIds is undefined", () => {
        expect(() =>
          InterfaceValidation.Event.getEventValidation({
            ...baseData,
            eventIds: undefined,
          })
        ).toThrow("Missing argument: eventIds");
      });

      it("should throw if eventIds is null", () => {
        expect(() =>
          InterfaceValidation.Event.getEventValidation({
            ...baseData,
            eventIds: null,
          })
        ).toThrow("Missing argument: eventIds");
      });

      it("should throw if eventIds is not an array", () => {
        expect(() =>
          InterfaceValidation.Event.getEventValidation({
            ...baseData,
            eventIds: "not-an-array",
          })
        ).toThrow("Invalid argument type: eventIds");
      });
    });

    describe("location", () => {
      const latlng = { lat: 40, lng: -74 };
      const radius = 15;

      beforeEach(() => {
        jest
          .spyOn(InterfaceValidation.Address, "hasLatLng")
          .mockImplementation(() => latlng);
      });

      it("should include location when valid location data is provided", () => {
        const result = InterfaceValidation.Event.getEventValidation({
          ...baseData,
          location: { ...latlng, radius },
        });

        expect(result.location).toEqual({
          lat: latlng.lat,
          lng: latlng.lng,
          radius,
        });
      });

      it("should throw if location.radius is not a number", () => {
        expect(() =>
          InterfaceValidation.Event.getEventValidation({
            ...baseData,
            location: { ...latlng, radius: "not-a-number" },
          })
        ).toThrow("Incorrect radius type");
      });
    });
  });
});
