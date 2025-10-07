function capitalizeNamesRed(names) {
  if (!Array.isArray(names)) {
    throw new TypeError("capitalizeNamesRed expects an array input");
  }

  return names.map((name) => {
    if (typeof name !== "string" || name.length === 0) {
      return name;
    }

    const lowerCased = name.toLowerCase();
    return lowerCased[0].toUpperCase() + lowerCased.slice(1);
  });
}

module.exports = {
  capitalizeNamesRed,
};

const { expect } = require("chai");

describe("capitalizeNames", () => {
  it("should capitalize ['jo', 'nelson', 'jurie']", () => {
    const input = ["jo", "nelson", "jurie"];
    const expected = ["Jo", "Nelson", "Jurie"];

    expect(capitalizeNamesRed(input)).to.deep.equal(expected);
  });

  it("should capitalize ['KARLY', 'DANIEL', 'KELSEY']", () => {
    const input = ["KARLY", "DANIEL", "KELSEY"];
    const expected = ["Karly", "Daniel", "Kelsey"];

    expect(capitalizeNamesRed(input)).to.deep.equal(expected);
  });
});
