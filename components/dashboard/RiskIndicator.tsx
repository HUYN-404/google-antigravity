import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RiskProfile } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface RiskIndicatorProps {
    riskProfile: RiskProfile
}

export function RiskIndicator({ riskProfile }: RiskIndicatorProps) {
    const getRiskColor = (level: string) => {
        switch (level) {
            case "Low": return "text-green-500 bg-green-50 dark:bg-green-950/20";
            case "Medium": return "text-yellow-500 bg-yellow-50 dark:bg-yellow-950/20";
            case "High": return "text-orange-500 bg-orange-50 dark:bg-orange-950/20";
            case "Extreme": return "text-red-500 bg-red-50 dark:bg-red-950/20";
            default: return "text-gray-500";
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Risk Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                    <span className="font-medium">Risk Level</span>
                    <span className={cn("px-3 py-1 rounded-full text-sm font-bold", getRiskColor(riskProfile.riskLevel))}>
                        {riskProfile.riskLevel}
                    </span>
                </div>
                <div className="space-y-1">
                    <span className="block text-sm font-medium">Volatility</span>
                    <p className="text-sm text-muted-foreground">
                        Expected annual volatility: {(riskProfile.volatility * 100).toFixed(0)}%
                    </p>
                </div>
                <div className="text-sm text-muted-foreground pt-2 border-t">
                    {riskProfile.description}
                </div>
            </CardContent>
        </Card>
    )
}
