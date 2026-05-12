const assert = require('assert');

const {
  calculateFractionProblem,
  clampFraction,
} = require('./fraction-core.js');

function assertProblem(input, expected) {
  assert.deepStrictEqual(calculateFractionProblem(input), expected);
}

assert.deepStrictEqual(clampFraction({ numerator: 9, denominator: 4 }), {
  numerator: 4,
  denominator: 4,
});

assert.deepStrictEqual(clampFraction({ numerator: -2, denominator: 0 }), {
  numerator: 0,
  denominator: 1,
});

assertProblem(
  { num1: 1, den1: 2, operator: '+', num2: 1, den2: 4 },
  {
    valid: true,
    largerDen: 4,
    smallerDen: 2,
    multiplier: 2,
    convertFirst: true,
    expandedNum1: 2,
    expandedNum2: 1,
    resultNum: 3,
    resultDen: 4,
    message: '',
  }
);

assertProblem(
  { num1: 2, den1: 3, operator: '-', num2: 1, den2: 6 },
  {
    valid: true,
    largerDen: 6,
    smallerDen: 3,
    multiplier: 2,
    convertFirst: true,
    expandedNum1: 4,
    expandedNum2: 1,
    resultNum: 3,
    resultDen: 6,
    message: '',
  }
);

assert.strictEqual(
  calculateFractionProblem({ num1: 1, den1: 5, operator: '+', num2: 1, den2: 3 }).message,
  '目前只支援其中一個分母是另一個分母倍數的題目。'
);

assert.strictEqual(
  calculateFractionProblem({ num1: 1, den1: 6, operator: '-', num2: 1, den2: 2 }).message,
  '減法結果不能是負數，請調整分數大小。'
);

console.log('fraction-core tests passed');
