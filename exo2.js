"use strict";

function findOddRed(values) {
  if (!Array.isArray(values)) {
    throw new TypeError("findOddRed expects an array of numbers");
  }

  const counts = {};

  for (const value of values) {
    if (typeof value !== "number" || !Number.isInteger(value)) {
      throw new TypeError("All items must be integers");
    }

    counts[value] = (counts[value] || 0) + 1;
  }

  for (const [key, count] of Object.entries(counts)) {
    if (count % 2 === 1) {
      return Number(key);
    }
  }

  throw new Error("No integer with an odd occurrence was found");
}

console.log(findOddRed([1,1,2]));

module.exports = {
  findOddRed,
};

const { expect } = require("chai");

describe("findOddRed", () => {
  it("returns 7 for [7]", () => {
    expect(findOddRed([7])).to.equal(7);
  });

  it("returns 4 for the provided longer example", () => {
    const input = [1, 2, 2, 3, 3, 3, 4, 3, 3, 3, 2, 2, 1];
    expect(findOddRed(input)).to.equal(4);
  });
});
