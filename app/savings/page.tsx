import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ASSET_CLASSES } from "@/lib/constants";

export default function SavingsPage() {
    return (
        <DashboardShell
            riskProfile={ASSET_CLASSES.savings}
            title="High Yield Savings"
            description="Calculate potential returns for low-risk savings accounts."
        />
    );
}
