import React, {useCallback} from 'react';

export const useGraphStepValue = (highestVal: number) => {
  const getStepValue = useCallback(() => {
    const availableSteps = [
      5, 10, 25, 50, 100, 150, 200, 250, 500, 1000, 2500, 5000, 10000,
    ];

    const threeQuarters = highestVal;
    const oneQuarter = Math.round(threeQuarters / 3);

    const step =
      availableSteps.find(val => val >= oneQuarter) ??
      availableSteps[availableSteps.length - 1];

    return step;
  }, [highestVal]);

  return {
    stepVal: getStepValue(),
  };
};
