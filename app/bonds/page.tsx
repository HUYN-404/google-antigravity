import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ASSET_CLASSES } from "@/lib/constants";

export default function BondsPage() {
    return (
        <DashboardShell
            riskProfile={ASSET_CLASSES.bonds}
            title="Government Bonds"
            description="Estimate conservative growth through fixed income securities."
        />
    );
}
