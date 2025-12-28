import { RiskProfile } from './constants';

export const calculateProjectedReturns = (
    initialAmount: number,
    years: number,
    rate: number
): number => {
    return initialAmount * Math.pow(1 + rate, years);
};

export const generateProjectionData = (
    initialAmount: number,
    years: number,
    riskProfile: RiskProfile
) => {
    const data = [];
    const avgReturn = (riskProfile.minReturn + riskProfile.maxReturn) / 2;

    for (let i = 0; i <= years; i++) {
        const projected = calculateProjectedReturns(initialAmount, i, avgReturn);
        // Simple volatility range
        const lowerBound = calculateProjectedReturns(initialAmount, i, riskProfile.minReturn);
        const upperBound = calculateProjectedReturns(initialAmount, i, riskProfile.maxReturn);

        data.push({
            year: i,
            amount: Math.round(projected),
            min: Math.round(lowerBound),
            max: Math.round(upperBound),
        });
    }
    return data;
};
