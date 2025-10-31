import { useQuery } from "@tanstack/react-query";
import { Campaign } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Target, DollarSign, MousePointerClick, Users, BarChart3, Plus } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  format?: "currency" | "number" | "percentage";
}

function MetricCard({ title, value, change, icon, format = "number" }: MetricCardProps) {
  const isPositive = change >= 0;
  
  return (
    <Card data-testid={`metric-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold font-mono" data-testid={`value-${title.toLowerCase().replace(/\s+/g, '-')}`}>{value}</div>
        <div className="flex items-center gap-1 mt-2 text-xs">
          {isPositive ? (
            <TrendingUp className="w-3 h-3 text-chart-2" />
          ) : (
            <TrendingDown className="w-3 h-3 text-destructive" />
          )}
          <span className={isPositive ? "text-chart-2" : "text-destructive"}>
            {Math.abs(change)}%
          </span>
          <span className="text-muted-foreground">vs last month</span>
        </div>
      </CardContent>
    </Card>
  );
}

function MetricSkeleton() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-5 w-5 rounded" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-9 w-32 mb-2" />
        <Skeleton className="h-4 w-full" />
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { data: campaigns = [], isLoading } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  const activeCampaigns = campaigns.filter(c => c.status === "active");
  const totalBudget = campaigns.reduce((sum, c) => sum + parseFloat(c.budget || "0"), 0);
  const totalSpend = campaigns.reduce((sum, c) => sum + parseFloat(c.spend || "0"), 0);
  const totalImpressions = campaigns.reduce((sum, c) => sum + (c.impressions || 0), 0);
  const totalClicks = campaigns.reduce((sum, c) => sum + (c.clicks || 0), 0);
  const totalConversions = campaigns.reduce((sum, c) => sum + (c.conversions || 0), 0);
  const roi = totalSpend > 0 ? ((totalConversions * 100 - totalSpend) / totalSpend) * 100 : 0;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const recentCampaigns = campaigns
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="page-title">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Overview of your marketing campaigns</p>
        </div>
        <Link href="/campaigns/new">
          <Button data-testid="button-create-campaign">
            <Plus className="w-4 h-4" />
            New Campaign
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <MetricSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Active Campaigns"
            value={activeCampaigns.length.toString()}
            change={12}
            icon={<Target className="w-5 h-5" />}
          />
          <MetricCard
            title="Total Budget"
            value={formatCurrency(totalBudget)}
            change={8}
            icon={<DollarSign className="w-5 h-5" />}
            format="currency"
          />
          <MetricCard
            title="Total Clicks"
            value={formatNumber(totalClicks)}
            change={15}
            icon={<MousePointerClick className="w-5 h-5" />}
          />
          <MetricCard
            title="Conversions"
            value={formatNumber(totalConversions)}
            change={23}
            icon={<Users className="w-5 h-5" />}
          />
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between gap-4">
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                ))}
              </div>
            ) : recentCampaigns.length === 0 ? (
              <div className="text-center py-12">
                <BarChart3 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No campaigns yet</h3>
                <p className="text-sm text-muted-foreground mb-4">Get started by creating your first campaign</p>
                <Link href="/campaigns/new">
                  <Button data-testid="button-create-first-campaign">
                    <Plus className="w-4 h-4" />
                    Create Campaign
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentCampaigns.map((campaign) => (
                  <Link key={campaign.id} href={`/campaigns/${campaign.id}`}>
                    <div className="flex items-center justify-between gap-4 p-3 rounded-md hover-elevate active-elevate-2" data-testid={`campaign-item-${campaign.id}`}>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{campaign.name}</p>
                        <p className="text-sm text-muted-foreground truncate">{campaign.client}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        campaign.status === "active" ? "bg-chart-2/10 text-chart-2" :
                        campaign.status === "draft" ? "bg-muted text-muted-foreground" :
                        campaign.status === "paused" ? "bg-chart-4/10 text-chart-4" :
                        campaign.status === "completed" ? "bg-primary/10 text-primary" :
                        "bg-muted text-muted-foreground"
                      }`}>
                        {campaign.status}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">Total Impressions</span>
                <span className="font-mono font-medium">{formatNumber(totalImpressions)}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">Click-Through Rate</span>
                <span className="font-mono font-medium">
                  {totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : "0.00"}%
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">Conversion Rate</span>
                <span className="font-mono font-medium">
                  {totalClicks > 0 ? ((totalConversions / totalClicks) * 100).toFixed(2) : "0.00"}%
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">Total Spend</span>
                <span className="font-mono font-medium">{formatCurrency(totalSpend)}</span>
              </div>
              <div className="flex items-center justify-between gap-4 pt-2 border-t">
                <span className="text-sm font-medium">Return on Investment</span>
                <span className={`font-mono font-semibold ${roi >= 0 ? "text-chart-2" : "text-destructive"}`}>
                  {roi >= 0 ? "+" : ""}{roi.toFixed(1)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
