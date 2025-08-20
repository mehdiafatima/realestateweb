import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PropertyCardProps {
  id: string;
  title: string;
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  status: 'For Sale' | 'For Rent' | 'Sold';
  featured?: boolean;
}

const PropertyCard = ({
  id,
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  image,
  status,
  featured = false
}: PropertyCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group"
    >
      <Card className="overflow-hidden card-hover border-0 shadow-md">
        <div className="relative">
          <img
            src={image}
            alt={title}
            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Status Badge */}
          <Badge 
            className={`absolute top-4 left-4 ${
              status === 'For Sale' ? 'bg-success' : 
              status === 'For Rent' ? 'bg-accent' : 'bg-muted'
            }`}
          >
            {status}
          </Badge>

          {/* Featured Badge */}
          {featured && (
            <Badge className="absolute top-4 right-4 bg-accent">
              Featured
            </Badge>
          )}

          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute bottom-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm border-white/20 hover:bg-white/30"
          >
            <Heart className="w-4 h-4 text-white" />
          </Button>

          {/* Price */}
          <div className="absolute bottom-4 left-4">
            <span className="text-2xl font-bold text-white">{price}</span>
          </div>
        </div>

        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          <div className="flex items-center text-muted-foreground mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">{location}</span>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Bed className="w-4 h-4 mr-1" />
                <span>{bedrooms}</span>
              </div>
              <div className="flex items-center">
                <Bath className="w-4 h-4 mr-1" />
                <span>{bathrooms}</span>
              </div>
              <div className="flex items-center">
                <Square className="w-4 h-4 mr-1" />
                <span>{area}</span>
              </div>
            </div>
          </div>

          <Link to={`/property/${id}`}>
            <Button className="w-full btn-hero">
              View Details
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PropertyCard;