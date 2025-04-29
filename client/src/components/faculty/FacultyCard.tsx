import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Faculty } from "@shared/schema";
import { Mail } from "lucide-react";

interface FacultyCardProps {
  faculty: Faculty;
  onClick?: () => void;
}

const FacultyCard = ({ faculty, onClick }: FacultyCardProps) => {
  return (
    <Card 
      className="border border-neutral-light shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 cursor-pointer"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start">
          <img 
            src={faculty.photo || "https://randomuser.me/api/portraits/lego/5.jpg"} 
            alt={faculty.name} 
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="text-lg font-medium text-neutral-darkest">{faculty.name}</h3>
            <p className="text-secondary font-medium">{faculty.designation}</p>
            <div className="mt-2 text-sm text-neutral-dark">
              <p>{faculty.qualifications || 'No qualifications listed'}</p>
              <p className="mt-1 flex items-center">
                <Mail className="h-4 w-4 text-neutral-medium mr-1" />
                {faculty.email}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-neutral-light">
          <div className="flex justify-between items-center">
            <span className="text-sm text-neutral-medium">Classes: {faculty.classesTaught || 'None assigned'}</span>
            {!onClick ? (
              <Link href={`/faculty/${faculty.id}`}>
                <Button variant="ghost" className="text-primary hover:text-primary-dark text-sm font-medium">
                  View Profile
                </Button>
              </Link>
            ) : (
              <Button 
                variant="ghost" 
                className="text-primary hover:text-primary-dark text-sm font-medium"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent card click
                  window.location.href = `/faculty/${faculty.id}`;
                }}
              >
                View Profile
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FacultyCard;
