import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Campaign } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Download } from "lucide-react";
import { format } from "date-fns";

interface ExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ExportDialog({ open, onOpenChange }: ExportDialogProps) {
  const [exportFormat, setExportFormat] = useState<"csv" | "json">("csv");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const { toast } = useToast();

  const { data: campaigns = [] } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  const handleExport = () => {
    let filteredCampaigns = campaigns;

    if (dateFrom) {
      filteredCampaigns = filteredCampaigns.filter(
        (c) => new Date(c.startDate) >= new Date(dateFrom)
      );
    }

    if (dateTo) {
      filteredCampaigns = filteredCampaigns.filter(
        (c) => new Date(c.endDate) <= new Date(dateTo)
      );
    }

    if (filteredCampaigns.length === 0) {
      toast({
        title: "No data to export",
        description: "No campaigns match your filter criteria.",
        variant: "destructive",
      });
      return;
    }

    if (exportFormat === "csv") {
      exportToCSV(filteredCampaigns);
    } else {
      exportToJSON(filteredCampaigns);
    }

    toast({
      title: "Export successful",
      description: `${filteredCampaigns.length} campaign(s) exported as ${exportFormat.toUpperCase()}.`,
    });

    onOpenChange(false);
  };

  const exportToCSV = (data: Campaign[]) => {
    const headers = [
      "ID",
      "Name",
      "Client",
      "Status",
      "Budget",
      "Spend",
      "Start Date",
      "End Date",
      "Objectives",
      "Channels",
      "Impressions",
      "Clicks",
      "Conversions",
      "CTR",
      "Conversion Rate",
      "ROI",
    ];

    const rows = data.map((campaign) => {
      const ctr = campaign.impressions > 0
        ? ((campaign.clicks / campaign.impressions) * 100).toFixed(2)
        : "0.00";
      const conversionRate = campaign.clicks > 0
        ? ((campaign.conversions / campaign.clicks) * 100).toFixed(2)
        : "0.00";
      const spend = parseFloat(campaign.spend || "0");
      const roi = spend > 0
        ? (((campaign.conversions * 100 - spend) / spend) * 100).toFixed(2)
        : "0.00";

      return [
        campaign.id,
        campaign.name,
        campaign.client,
        campaign.status,
        campaign.budget,
        campaign.spend,
        campaign.startDate,
        campaign.endDate,
        `"${campaign.objectives.replace(/"/g, '""')}"`,
        `"${campaign.channels.join(", ")}"`,
        campaign.impressions,
        campaign.clicks,
        campaign.conversions,
        ctr,
        conversionRate,
        roi,
      ];
    });

    const csvContent = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    downloadFile(csvContent, `campaigns-export-${Date.now()}.csv`, "text/csv");
  };

  const exportToJSON = (data: Campaign[]) => {
    const exportData = data.map((campaign) => {
      const ctr = campaign.impressions > 0
        ? ((campaign.clicks / campaign.impressions) * 100).toFixed(2)
        : "0.00";
      const conversionRate = campaign.clicks > 0
        ? ((campaign.conversions / campaign.clicks) * 100).toFixed(2)
        : "0.00";
      const spend = parseFloat(campaign.spend || "0");
      const roi = spend > 0
        ? (((campaign.conversions * 100 - spend) / spend) * 100).toFixed(2)
        : "0.00";

      return {
        ...campaign,
        metrics: {
          ctr: parseFloat(ctr),
          conversionRate: parseFloat(conversionRate),
          roi: parseFloat(roi),
        },
      };
    });

    const jsonContent = JSON.stringify(exportData, null, 2);
    downloadFile(
      jsonContent,
      `campaigns-export-${Date.now()}.json`,
      "application/json"
    );
  };

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="dialog-export">
        <DialogHeader>
          <DialogTitle>Export Campaign Data</DialogTitle>
          <DialogDescription>
            Download campaign data in your preferred format. Optionally filter by date range.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="export-format">Export Format</Label>
            <Select value={exportFormat} onValueChange={(value: any) => setExportFormat(value)}>
              <SelectTrigger id="export-format" data-testid="select-export-format">
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV (Excel compatible)</SelectItem>
                <SelectItem value="json">JSON (Developer friendly)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date-from">Start Date (Optional)</Label>
            <Input
              id="date-from"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              data-testid="input-date-from"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date-to">End Date (Optional)</Label>
            <Input
              id="date-to"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              data-testid="input-date-to"
            />
          </div>

          <div className="text-sm text-muted-foreground">
            {campaigns.length} campaign(s) available for export
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-export">
            Cancel
          </Button>
          <Button onClick={handleExport} data-testid="button-confirm-export">
            <Download className="w-4 h-4" />
            Export Data
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
