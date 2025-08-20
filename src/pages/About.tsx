import { motion } from 'framer-motion';
import { Award, Users, Star, TrendingUp, Heart, Shield, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import luxuryInterior from '@/assets/luxury-interior.jpg';

const About = () => {
  const stats = [
    { icon: Users, label: 'Happy Clients', value: '2,500+', color: 'text-blue-600' },
    { icon: Award, label: 'Awards Won', value: '50+', color: 'text-amber-600' },
    { icon: TrendingUp, label: 'Properties Sold', value: '1,800+', color: 'text-green-600' },
    { icon: Star, label: 'Client Rating', value: '4.9/5', color: 'text-purple-600' }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passion for Excellence',
      description: 'We are driven by an unwavering commitment to delivering exceptional results that exceed expectations.'
    },
    {
      icon: Shield,
      title: 'Trust & Integrity',
      description: 'Every transaction is built on a foundation of honesty, transparency, and ethical business practices.'
    },
    {
      icon: CheckCircle,
      title: 'Client-Centric Service',
      description: 'Your dreams and goals are our priority. We tailor our approach to meet your unique needs.'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      description: 'With over 15 years of luxury real estate experience, Sarah leads our team with vision and expertise.',
      image: luxuryInterior
    },
    {
      name: 'Michael Chen',
      role: 'Senior Agent',
      description: 'Michael specializes in high-end residential properties and investment opportunities.',
      image: luxuryInterior
    },
    {
      name: 'Emma Rodriguez',
      role: 'Marketing Director',
      description: 'Emma brings innovative marketing strategies to showcase our premium properties.',
      image: luxuryInterior
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <h1 className="text-5xl font-display font-bold mb-6">
              About <span className="text-gradient">PremiumEstate</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We are passionate professionals dedicated to helping you discover exceptional properties 
              and achieve your real estate dreams. With decades of combined experience in luxury markets, 
              we bring unparalleled expertise to every transaction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">Our Track Record</h2>
            <p className="text-xl text-muted-foreground">
              Numbers that speak to our commitment and success
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 text-center card-hover">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${stat.color} bg-current/10`}>
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 text-center card-hover h-full">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6">
                    <value.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground">
              Expert professionals dedicated to your success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden card-hover">
                  <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-3xl font-bold text-primary-foreground">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                    <div className="text-primary font-medium mb-3">{member.role}</div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold mb-8">Our Mission</h2>
            <p className="text-xl leading-relaxed text-primary-foreground/90">
              "To redefine the luxury real estate experience by combining deep market expertise 
              with personalized service, helping our clients not just find properties, but 
              discover homes where their stories unfold and their dreams take shape."
            </p>
            <div className="mt-8 text-lg font-medium">
              — The PremiumEstate Team
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;