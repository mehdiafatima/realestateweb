import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Bed, 
  Bath, 
  Square, 
  MapPin, 
  Calendar,
  Heart,
  Share2,
  Phone,
  Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import heroImage from '@/assets/hero-mansion.jpg';
import luxuryInterior from '@/assets/luxury-interior.jpg';

const PropertyDetail = () => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Mock property data - in real app, fetch based on id
  const property = {
    id: id || '1',
    title: 'Luxury Modern Villa',
    price: '$2,850,000',
    location: 'Beverly Hills, CA',
    bedrooms: 5,
    bathrooms: 4,
    area: '4,200 sq ft',
    lotSize: '0.8 acres',
    yearBuilt: '2021',
    status: 'For Sale',
    description: 'Experience unparalleled luxury in this stunning modern villa. Featuring floor-to-ceiling windows, premium finishes, and breathtaking views. This architectural masterpiece offers the perfect blend of contemporary design and timeless elegance.',
    features: [
      'Gourmet kitchen with premium appliances',
      'Master suite with walk-in closet',
      'Home theater and wine cellar',
      'Infinity pool and spa',
      'Three-car garage',
      'Smart home technology',
      'Landscaped gardens',
      'Security system'
    ],
    images: [heroImage, luxuryInterior, heroImage, luxuryInterior],
    agent: {
      name: 'Sarah Johnson',
      title: 'Senior Real Estate Agent',
      phone: '+1 (555) 123-4567',
      email: 'sarah@premiumestate.com'
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Image Gallery */}
        <div className="relative h-64 sm:h-80 md:h-96 lg:h-[600px] rounded-xl overflow-hidden mb-6 sm:mb-8">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          
          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm border-white/20 hover:bg-white/30 w-8 h-8 sm:w-10 sm:h-10"
            onClick={prevImage}
          >
            <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm border-white/20 hover:bg-white/30 w-8 h-8 sm:w-10 sm:h-10"
            onClick={nextImage}
          >
            <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
          </Button>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
            {currentImageIndex + 1} / {property.images.length}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-2 sm:top-4 right-2 sm:right-4 flex space-x-1 sm:space-x-2">
            <Button variant="ghost" size="sm" className="bg-white/20 backdrop-blur-sm border-white/20 hover:bg-white/30 w-8 h-8 sm:w-10 sm:h-10">
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </Button>
            <Button variant="ghost" size="sm" className="bg-white/20 backdrop-blur-sm border-white/20 hover:bg-white/30 w-8 h-8 sm:w-10 sm:h-10">
              <Share2 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Property Details */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 sm:mb-6 space-y-4 sm:space-y-0">
                <div className="flex-1">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-2">{property.title}</h1>
                  <div className="flex items-center text-muted-foreground mb-2 sm:mb-4">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    <span className="text-base sm:text-lg">{property.location}</span>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">{property.price}</div>
                  <Badge className="bg-success text-xs sm:text-sm">{property.status}</Badge>
                </div>
              </div>

              {/* Property Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                <Card className="p-3 sm:p-4 text-center">
                  <Bed className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 text-primary" />
                  <div className="text-xl sm:text-2xl font-bold">{property.bedrooms}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Bedrooms</div>
                </Card>
                <Card className="p-3 sm:p-4 text-center">
                  <Bath className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 text-primary" />
                  <div className="text-xl sm:text-2xl font-bold">{property.bathrooms}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Bathrooms</div>
                </Card>
                <Card className="p-3 sm:p-4 text-center">
                  <Square className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 text-primary" />
                  <div className="text-xl sm:text-2xl font-bold">{property.area}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Living Area</div>
                </Card>
                <Card className="p-3 sm:p-4 text-center">
                  <Calendar className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 text-primary" />
                  <div className="text-xl sm:text-2xl font-bold">{property.yearBuilt}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Year Built</div>
                </Card>
              </div>

              {/* Description */}
              <Card className="p-4 sm:p-6 mb-6 sm:mb-8">
                <CardHeader className="px-0 pt-0">
                  <CardTitle>About This Property</CardTitle>
                </CardHeader>
                <CardContent className="px-0">
                  <p className="text-muted-foreground leading-relaxed">
                    {property.description}
                  </p>
                </CardContent>
              </Card>

              {/* Features */}
              <Card className="p-4 sm:p-6">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-lg sm:text-xl">Property Features</CardTitle>
                </CardHeader>
                <CardContent className="px-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                        <span className="text-sm sm:text-base text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="sticky top-4 sm:top-8"
            >
              {/* Contact Agent */}
              <Card className="p-4 sm:p-6 mb-4 sm:mb-6">
                <CardHeader className="px-0 pt-0">
                  <CardTitle>Contact Agent</CardTitle>
                </CardHeader>
                <CardContent className="px-0">
                  <div className="text-center mb-4 sm:mb-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-lg sm:text-2xl font-bold text-primary-foreground">
                        {property.agent.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <h3 className="font-semibold text-base sm:text-lg">{property.agent.name}</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm">{property.agent.title}</p>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full btn-hero">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Agent
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Mail className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone:</span>
                      <span>{property.agent.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email:</span>
                      <span>{property.agent.email}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Property Details */}
              <Card className="p-4 sm:p-6">
                <CardHeader className="px-0 pt-0">
                  <CardTitle>Property Details</CardTitle>
                </CardHeader>
                <CardContent className="px-0">
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Property ID:</span>
                      <span>#{property.id.padStart(6, '0')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Lot Size:</span>
                      <span>{property.lotSize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Year Built:</span>
                      <span>{property.yearBuilt}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant="secondary">{property.status}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyDetail;