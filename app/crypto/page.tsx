import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ASSET_CLASSES } from "@/lib/constants";

export default function CryptoPage() {
    return (
        <DashboardShell
            riskProfile={ASSET_CLASSES.crypto}
            title="Cryptocurrency"
            description="Explore high-volatility scenarios for digital assets."
        />
    );
}
