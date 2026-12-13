'use strict'

function assignBerth(versel, berths){
  const berth = berths.find(
    (b) => b.free && b.lengthM >= vessel.lengthM && b.depthM >= vessel.draftM
  );
  return berth ? berth.id : null;
}

module.exports = {assignBerth};
