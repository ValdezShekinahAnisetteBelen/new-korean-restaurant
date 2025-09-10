import { Card, CardContent } from "@/components/ui/card"
import { Heart, Award, Users, Clock } from "lucide-react"
import Link from "next/link"

const About = () => {
  return (
    <div className="min-h-screen">
      <div className="relative min-h-[60vh] bg-gradient-to-br from-orange-900 via-red-900 to-orange-800 overflow-hidden">
        {/* Background pattern overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Subtle decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-orange-400/10 to-red-400/10 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-full blur-lg"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-orange-300/5 to-red-300/5 rounded-full blur-2xl"></div>

        <div className="container mx-auto px-4 relative z-10 flex items-center justify-center min-h-[60vh]">
          <div className="text-center text-white">
            <div className="inline-block px-4 py-2 bg-orange-600/30 backdrop-blur-sm rounded-full border border-orange-400/30 mb-6">
              <span className="text-orange-200 font-medium text-lg">한국 요리</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
              About <span className="text-orange-300 font-extrabold">OPPA</span> Restaurant
            </h1>

            <p className="text-xl md:text-2xl text-orange-100 max-w-4xl mx-auto leading-relaxed mb-8 text-pretty">
              Where authentic Korean flavors meet modern dining in a warm, welcoming atmosphere that feels like home.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/menu"
                className="px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors inline-block text-center"
              >
                Our Menu
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-transparent border-2 border-orange-400 text-orange-200 hover:bg-orange-400 hover:text-orange-900 font-semibold rounded-lg transition-all inline-block text-center"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 relative overflow-hidden bg-gradient-to-br from-orange-50 via-red-50 to-orange-100">
        {/* Subtle background elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-red-400/20 to-orange-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-40 h-40 bg-gradient-to-r from-orange-300/10 to-red-300/10 rounded-full blur-2xl animate-pulse delay-2000"></div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Founded in 2018, OPPA Restaurant began as a small family dream to share the authentic flavors of Korea
                  with our community. What started as a humble kitchen has grown into a beloved dining destination for
                  Korean food enthusiasts.
                </p>
                <p>
                  Our name "OPPA" represents the warm, familial feeling we want every guest to experience - like being
                  welcomed into a Korean family home where food is prepared with love and served with pride.
                </p>
                <p>
                  Every dish on our menu tells a story of Korean culinary heritage, passed down through generations and
                  perfected by our dedicated chefs who trained in Seoul and bring authentic techniques to every meal.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="group hover:shadow-2xl transition-all duration-300 backdrop-blur-sm bg-white/70 border-red-100 hover:border-red-200">
                <CardContent className="p-6 text-center">
                  <Heart className="w-12 h-12 text-red-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-lg mb-2 text-gray-800">Made with Love</h3>
                  <p className="text-sm text-gray-600">Every dish is prepared with passion and care</p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 mt-8 backdrop-blur-sm bg-white/70 border-orange-100 hover:border-orange-200">
                <CardContent className="p-6 text-center">
                  <Award className="w-12 h-12 text-orange-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-lg mb-2 text-gray-800">Award Winning</h3>
                  <p className="text-sm text-gray-600">Recognized for authentic Korean cuisine</p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 backdrop-blur-sm bg-white/70 border-red-100 hover:border-red-200">
                <CardContent className="p-6 text-center">
                  <Users className="w-12 h-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-lg mb-2 text-gray-800">Family Owned</h3>
                  <p className="text-sm text-gray-600">Three generations of Korean cooking tradition</p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 mt-8 backdrop-blur-sm bg-white/70 border-orange-100 hover:border-orange-200">
                <CardContent className="p-6 text-center">
                  <Clock className="w-12 h-12 text-orange-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-lg mb-2 text-gray-800">6 Years</h3>
                  <p className="text-sm text-gray-600">Serving the community since 2018</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Mission Section */}
          <div className="bg-gradient-to-r from-red-500/10 via-orange-500/10 to-red-500/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 mb-16 border border-red-100">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
                Our Mission
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                To bring authentic Korean flavors to your table while creating a warm, welcoming atmosphere where every
                meal becomes a memorable experience. We believe in preserving traditional Korean cooking methods while
                embracing innovation to delight modern palates.
              </p>
            </div>
          </div>

          {/* Team Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
              Meet Our Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="group hover:shadow-2xl transition-all duration-300 backdrop-blur-sm bg-white/70 border-red-100">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl font-bold">CK</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-800">Chef Kim</h3>
                  <p className="text-red-600 font-medium mb-2">Head Chef</p>
                  <p className="text-sm text-gray-600">
                    20 years of experience in Korean cuisine with training from Seoul's finest restaurants
                  </p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 backdrop-blur-sm bg-white/70 border-orange-100">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl font-bold">SL</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-800">Sarah Lee</h3>
                  <p className="text-orange-600 font-medium mb-2">Restaurant Manager</p>
                  <p className="text-sm text-gray-600">
                    Ensures every guest feels welcomed and enjoys an exceptional dining experience
                  </p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 backdrop-blur-sm bg-white/70 border-red-100">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-red-600 to-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl font-bold">JP</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-800">James Park</h3>
                  <p className="text-red-600 font-medium mb-2">Sous Chef</p>
                  <p className="text-sm text-gray-600">
                    Specializes in traditional Korean BBQ and fermentation techniques
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Values Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="backdrop-blur-sm bg-white/50 rounded-xl p-6 border border-red-100">
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
                Our Values
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2 text-xl">•</span>
                  <span>
                    <strong>Authenticity:</strong> Using traditional Korean recipes and cooking methods
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2 text-xl">•</span>
                  <span>
                    <strong>Quality:</strong> Sourcing the finest ingredients for every dish
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2 text-xl">•</span>
                  <span>
                    <strong>Community:</strong> Creating a welcoming space for all cultures to enjoy Korean food
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2 text-xl">•</span>
                  <span>
                    <strong>Innovation:</strong> Respecting tradition while embracing modern techniques
                  </span>
                </li>
              </ul>
            </div>

            <div className="backdrop-blur-sm bg-white/50 rounded-xl p-6 border border-orange-100">
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
                What Makes Us Special
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2 text-xl">•</span>
                  <span>Fresh kimchi made daily in-house using family recipes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2 text-xl">•</span>
                  <span>Premium Wagyu beef for our signature bulgogi dishes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2 text-xl">•</span>
                  <span>Vegetarian and vegan options without compromising flavor</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2 text-xl">•</span>
                  <span>Traditional Korean table setting and dining experience</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
