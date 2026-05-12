(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FractionCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function toWholeNumber(value, fallback) {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.trunc(number);
  }

  function clampFraction(fraction) {
    const denominator = Math.max(1, Math.min(12, toWholeNumber(fraction.denominator, 1)));
    const numerator = Math.max(0, Math.min(denominator, toWholeNumber(fraction.numerator, 0)));
    return { numerator, denominator };
  }

  function calculateFractionProblem(input) {
    const first = clampFraction({ numerator: input.num1, denominator: input.den1 });
    const second = clampFraction({ numerator: input.num2, denominator: input.den2 });
    const operator = input.operator === '-' ? '-' : '+';
    const largerDen = Math.max(first.denominator, second.denominator);
    const smallerDen = Math.min(first.denominator, second.denominator);

    if (largerDen % smallerDen !== 0) {
      return invalidResult(largerDen, smallerDen, '目前只支援其中一個分母是另一個分母倍數的題目。');
    }

    const multiplier = largerDen / smallerDen;
    const convertFirst = first.denominator === smallerDen && first.denominator !== largerDen;
    const convertSecond = second.denominator === smallerDen && second.denominator !== largerDen;
    const expandedNum1 = convertFirst ? first.numerator * multiplier : first.numerator;
    const expandedNum2 = convertSecond ? second.numerator * multiplier : second.numerator;
    const resultNum = operator === '+' ? expandedNum1 + expandedNum2 : expandedNum1 - expandedNum2;

    if (resultNum < 0) {
      return invalidResult(largerDen, smallerDen, '減法結果不能是負數，請調整分數大小。');
    }

    return {
      valid: true,
      largerDen,
      smallerDen,
      multiplier,
      convertFirst,
      expandedNum1,
      expandedNum2,
      resultNum,
      resultDen: largerDen,
      message: '',
    };
  }

  function invalidResult(largerDen, smallerDen, message) {
    return {
      valid: false,
      largerDen,
      smallerDen,
      multiplier: largerDen / smallerDen,
      convertFirst: false,
      expandedNum1: 0,
      expandedNum2: 0,
      resultNum: 0,
      resultDen: largerDen,
      message,
    };
  }

  return {
    calculateFractionProblem,
    clampFraction,
  };
});
