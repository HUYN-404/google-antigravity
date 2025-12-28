import { calculateProjectedReturns, generateProjectionData } from '../lib/calculations';
import { ASSET_CLASSES } from '../lib/constants';

describe('Financial Calculations', () => {
    test('calculateProjectedReturns calculates compound interest correctly', () => {
        const principal = 1000;
        const rate = 0.05;
        const years = 1;
        const expected = 1050; // 1000 * 1.05
        expect(calculateProjectedReturns(principal, years, rate)).toBeCloseTo(expected);
    });

    test('calculateProjectedReturns handles multiple years', () => {
        const principal = 1000;
        const rate = 0.10;
        const years = 2;
        const expected = 1210; // 1000 * 1.1 * 1.1 = 1210
        expect(calculateProjectedReturns(principal, years, rate)).toBeCloseTo(expected);
    });

    test('generateProjectionData returns correct array length', () => {
        const years = 10;
        const data = generateProjectionData(10000, years, ASSET_CLASSES.savings);
        expect(data).toHaveLength(years + 1); // 0 to 10
    });

    test('generateProjectionData values start at principal', () => {
        const principal = 5000;
        const data = generateProjectionData(principal, 5, ASSET_CLASSES.savings);
        expect(data[0].amount).toBe(principal);
        expect(data[0].min).toBe(principal);
        expect(data[0].max).toBe(principal);
    });
});
