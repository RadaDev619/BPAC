import React, { useState } from 'react';
import { Cat, Dog, Fish, Rabbit, Search, ArrowUpDown, MapPin, Heart } from 'lucide-react';

const pets = [
  {
    id: 1,
    name: "Luna",
    age: "2 years",
    breed: "Golden Retriever",
    location: "San Francisco, CA",
    description: "Playful and energetic pup who loves long walks and belly rubs",
    imageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 1240,
    category: 'dog'
  },
  {
    id: 2,
    name: "Max",
    age: "3 years",
    breed: "Siberian Husky",
    location: "Seattle, WA",
    description: "A gentle giant with beautiful blue eyes and loving personality",
    imageUrl: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 890,
    category: 'dog'
  },
  {
    id: 3,
    name: "Bella",
    age: "1 year",
    breed: "French Bulldog",
    location: "New York, NY",
    description: "Small but mighty, loves cuddles and playing fetch",
    imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 1560,
    category: 'dog'
  },
  {
    id: 4,
    name: "Whiskers",
    age: "1 year",
    breed: "Persian Cat",
    location: "Los Angeles, CA",
    description: "Elegant and graceful, loves to be pampered",
    imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 2100,
    category: 'cat'
  },
  {
    id: 5,
    name: "Nemo",
    age: "6 months",
    breed: "Goldfish",
    location: "Miami, FL",
    description: "Vibrant and active, brings life to any aquarium",
    imageUrl: "https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 456,
    category: 'fish'
  },
  {
    id: 6,
    name: "Hoppy",
    age: "8 months",
    breed: "Holland Lop",
    location: "Portland, OR",
    description: "Adorable and friendly, loves carrots and head pats",
    imageUrl: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 789,
    category: 'rabbit'
  }
];

const categories = [
  { id: 'cat', name: 'Cats', icon: Cat },
  { id: 'dog', name: 'Dogs', icon: Dog },
  { id: 'fish', name: 'Fish', icon: Fish },
  { id: 'rabbit', name: 'Rabbits', icon: Rabbit },
];

function PetList() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);

  const filteredAndSortedPets = [...pets]
    .filter(pet => {
      const matchesCategory = selectedCategory ? pet.category === selectedCategory : true;
      const matchesSearch = pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           pet.breed.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (!sortDirection) return 0;
      return sortDirection === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    });

  const toggleSort = () => {
    setSortDirection(current => {
      if (current === null) return 'asc';
      if (current === 'asc') return 'desc';
      return null;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 p-6 md:p-8">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-8">
          Get Your Pet
        </h1>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {categories.map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSelectedCategory(selectedCategory === id ? null : id)}
              className={`relative overflow-hidden group rounded-2xl p-6 transition-all duration-300 ${
                selectedCategory === id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white hover:bg-blue-50 text-gray-800'
              }`}
            >
              <div className="flex flex-col items-center gap-3">
                <Icon className={`w-8 h-8 transition-colors duration-300 ${
                  selectedCategory === id ? 'text-white' : 'text-blue-600'
                }`} />
                <span className="font-medium">{name}</span>
              </div>
              <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          ))}
        </div>

        {/* Search and Filter Bar */}
        <div className="flex justify-end items-center gap-4 mb-8">
          <button
            onClick={toggleSort}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
              sortDirection
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ArrowUpDown className="w-4 h-4" />
            <span className="font-medium">
              {sortDirection === 'asc' ? 'A-Z' : sortDirection === 'desc' ? 'Z-A' : 'Sort'}
            </span>
          </button>
          
          <div className="relative w-64 md:w-80">
            <input
              type="text"
              placeholder="Search pets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pr-10 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Pet Cards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAndSortedPets.map((pet) => (
          <div
            key={pet.id}
            onMouseEnter={() => setHoveredCard(pet.id)}
            onMouseLeave={() => setHoveredCard(null)}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={pet.imageUrl}
                alt={pet.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              
              {/* Likes */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                <Heart className={`w-5 h-5 transition-colors duration-300 ${
                  hoveredCard === pet.id ? 'fill-red-500 stroke-red-500' : 'stroke-white'
                }`} />
                <span className="font-medium">{pet.likes}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">{pet.name}</h3>
                <span className="text-blue-600 font-medium">{pet.age}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600 mb-3">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{pet.location}</span>
              </div>

              <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                {pet.description}
              </p>

              <button className="w-full bg-gray-50 text-gray-800 py-3 rounded-xl font-medium hover:bg-blue-600 hover:text-white transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PetList;