import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: "primary" | "secondary" | "accent" | "info";
}

const colorVariants = {
  primary: "bg-primary-light bg-opacity-20 text-primary",
  secondary: "bg-secondary-light bg-opacity-20 text-secondary",
  accent: "bg-accent-light bg-opacity-20 text-accent",
  info: "bg-info bg-opacity-20 text-info"
};

const StatsCard = ({ title, value, icon, color }: StatsCardProps) => {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center">
          <div className={cn("rounded-full p-3", colorVariants[color])}>
            <span className="material-icons">{icon}</span>
          </div>
          <div className="ml-4" >
            <h3 className="text-neutral-medium text-sm font-medium">{title}</h3>
            <p className="text-2xl font-bold text-neutral-darkest">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
