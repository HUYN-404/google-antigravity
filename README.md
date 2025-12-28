# Personal Finance Risk Dashboard

A comprehensive financial analytics dashboard built with **Next.js 14**, designed to help users evaluate risk and projected returns across various asset classes.

## Features

- **Risk Analysis**: Visual indicators for low, medium, and high-risk investments.
- **Return Calculators**: Interactive tools to project future value based on initial investment, monthly contributions, and time horizon.
- **Asset Classes**:
  - **Savings**: High-yield savings account projections.
  - **Bonds**: Government and corporate bond yield analysis.
  - **Index Funds**: Market index performance tracking.
  - **Crypto**: Cryptocurrency volatility and potential return estimation.
- **Modern UI**: Full Dark Mode support, responsive design, and accessible components using `shadcn/ui`.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI, Lucide React
- **Charts**: Recharts
- **Language**: TypeScript

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Project Structure

- `/app`: Application routes (Savings, Bonds, Crypto, Index Funds).
- `/components`: Reusable UI components and specific dashboard widgets.
- `/lib`: Utility functions and constants.
- `/public`: Static assets.

## License

MIT
