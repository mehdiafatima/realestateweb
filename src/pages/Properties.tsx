import { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid, List, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PropertyCard from '@/components/PropertyCard';
import SearchBar from '@/components/SearchBar';
import heroImage from '@/assets/hero-mansion.jpg';
import luxuryInterior from '@/assets/luxury-interior.jpg';

const Properties = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('price-high');
  const [showFilters, setShowFilters] = useState(false);

  const properties = [
    {
      id: '1',
      title: 'Luxury Modern Villa',
      price: '$2,850,000',
      location: 'Beverly Hills, CA',
      bedrooms: 5,
      bathrooms: 4,
      area: '4,200 sq ft',
      image: heroImage,
      status: 'For Sale' as const,
      featured: true
    },
    {
      id: '2',
      title: 'Downtown Penthouse',
      price: '$1,650,000',
      location: 'Manhattan, NY',
      bedrooms: 3,
      bathrooms: 3,
      area: '2,800 sq ft',
      image: luxuryInterior,
      status: 'For Sale' as const,
      featured: true
    },
    {
      id: '3',
      title: 'Waterfront Estate',
      price: '$3,200,000',
      location: 'Miami Beach, FL',
      bedrooms: 6,
      bathrooms: 5,
      area: '5,100 sq ft',
      image: heroImage,
      status: 'For Sale' as const
    },
    {
      id: '4',
      title: 'Urban Loft',
      price: '$890,000',
      location: 'Chicago, IL',
      bedrooms: 2,
      bathrooms: 2,
      area: '1,800 sq ft',
      image: luxuryInterior,
      status: 'For Rent' as const
    },
    {
      id: '5',
      title: 'Mountain Retreat',
      price: '$1,950,000',
      location: 'Aspen, CO',
      bedrooms: 4,
      bathrooms: 3,
      area: '3,400 sq ft',
      image: heroImage,
      status: 'For Sale' as const
    },
    {
      id: '6',
      title: 'Coastal Villa',
      price: '$4,200,000',
      location: 'Malibu, CA',
      bedrooms: 7,
      bathrooms: 6,
      area: '6,800 sq ft',
      image: luxuryInterior,
      status: 'For Sale' as const
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-8"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-4">Premium Properties</h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover exceptional homes curated for luxury living
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <SearchBar />
        </motion.div>
      </div>

      {/* Filters and Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full lg:w-auto">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 w-full sm:w-auto"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </Button>
            
            <div className="flex flex-col xs:flex-row items-start xs:items-center space-y-2 xs:space-y-0 xs:space-x-2 w-full sm:w-auto">
              <span className="text-sm text-muted-foreground whitespace-nowrap">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full xs:w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="bedrooms">Most Bedrooms</SelectItem>
                  <SelectItem value="area">Largest Area</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col xs:flex-row items-start xs:items-center space-y-2 xs:space-y-0 xs:space-x-2 w-full lg:w-auto">
            <span className="text-sm text-muted-foreground whitespace-nowrap">{properties.length} properties found</span>
            <div className="flex border rounded-md w-full xs:w-auto">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none flex-1 xs:flex-none"
              >
                <Grid className="w-4 h-4" />
                <span className="ml-2 xs:hidden">Grid</span>
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none flex-1 xs:flex-none"
              >
                <List className="w-4 h-4" />
                <span className="ml-2 xs:hidden">List</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-6"
          >
            <Card className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Bedrooms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ Bedrooms</SelectItem>
                    <SelectItem value="2">2+ Bedrooms</SelectItem>
                    <SelectItem value="3">3+ Bedrooms</SelectItem>
                    <SelectItem value="4">4+ Bedrooms</SelectItem>
                    <SelectItem value="5">5+ Bedrooms</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Bathrooms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ Bathrooms</SelectItem>
                    <SelectItem value="2">2+ Bathrooms</SelectItem>
                    <SelectItem value="3">3+ Bathrooms</SelectItem>
                    <SelectItem value="4">4+ Bathrooms</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Min Area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1000">1,000+ sq ft</SelectItem>
                    <SelectItem value="2000">2,000+ sq ft</SelectItem>
                    <SelectItem value="3000">3,000+ sq ft</SelectItem>
                    <SelectItem value="4000">4,000+ sq ft</SelectItem>
                    <SelectItem value="5000">5,000+ sq ft</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sale">For Sale</SelectItem>
                    <SelectItem value="rent">For Rent</SelectItem>
                    <SelectItem value="sold">Sold</SelectItem>
                  </SelectContent>
                </Select>

                <Button className="btn-hero">Apply Filters</Button>
              </div>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Properties Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className={`grid gap-6 sm:gap-8 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <PropertyCard {...property} />
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button className="btn-hero">
            Load More Properties
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Properties;