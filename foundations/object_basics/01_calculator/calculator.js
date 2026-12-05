const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const sum = function (array) {
  return array.reduce(
    (accumulator, currentValue) => accumulator + currentValue,
    0,
  );
};

const multiply = function (array) {
  return array.reduce(
    (accumulator, currentValue) => accumulator * currentValue,
    1,
  );
};

const power = function (base, exponent) {
  return base ** exponent;
};

const factorial = function (number) {
  let factorial = 1;
  for (let i = 1; i <= number; i++) {
    factorial *= i;
  }
  return factorial;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial,
};
