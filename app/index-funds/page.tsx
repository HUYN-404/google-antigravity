import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ASSET_CLASSES } from "@/lib/constants";

export default function IndexFundsPage() {
    return (
        <DashboardShell
            riskProfile={ASSET_CLASSES.indexFunds}
            title="S&P 500 Index Funds"
            description="Project market-average returns with diversified equity exposure."
        />
    );
}
