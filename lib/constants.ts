export type RiskProfile = {
    id: string;
    name: string;
    riskLevel: 'Low' | 'Medium' | 'High' | 'Extreme';
    description: string;
    minReturn: number;
    maxReturn: number;
    volatility: number; // Standard deviation usually, or simplified 1-10 scale
};

export const ASSET_CLASSES: Record<string, RiskProfile> = {
    savings: {
        id: 'savings',
        name: 'High Yield Savings',
        riskLevel: 'Low',
        description: 'FDIC insured accounts with guaranteed returns.',
        minReturn: 0.04,
        maxReturn: 0.05,
        volatility: 0.01,
    },
    bonds: {
        id: 'bonds',
        name: 'Government Bonds',
        riskLevel: 'Medium',
        description: 'Fixed income securities backed by government.',
        minReturn: 0.04,
        maxReturn: 0.07,
        volatility: 0.05,
    },
    indexFunds: {
        id: 'index-funds',
        name: 'S&P 500 Index Funds',
        riskLevel: 'High',
        description: 'Diversified exposure to the stock market.',
        minReturn: 0.08,
        maxReturn: 0.12,
        volatility: 0.15,
    },
    crypto: {
        id: 'crypto',
        name: 'Cryptocurrency',
        riskLevel: 'Extreme',
        description: 'Digital assets with high volatility and potential.',
        minReturn: -0.20, // Potential for loss
        maxReturn: 0.50, // Potential for high gain
        volatility: 0.80,
    },
};
