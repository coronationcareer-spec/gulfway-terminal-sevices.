'use strict';

function cranesNeeded(containers, movesPerCranePerHour, hours) {
  if (containers < 0 || movesPerCranePerHour <= 0 || hours <= 0) {
    throw new RangeError('inputs must be positive');
  }
  return Math.ceil(containers / (movesPerCranePerHour * hours));
}

module.exports = { cranesNeeded };
