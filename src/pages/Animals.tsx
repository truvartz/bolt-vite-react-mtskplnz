import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { mockAnimals, mockGroups } from '../data/mockData';
import { Animal, AnimalStatus } from '../types';

export default function Animals() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<AnimalStatus | 'all'>('all');
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

  const filteredAnimals = mockAnimals.filter(animal => {
    const matchesSearch = animal.earTag.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         animal.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || animal.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: AnimalStatus) => {
    const colors = {
      lactating: 'bg-green-500/20 text-green-300',
      dry: 'bg-yellow-500/20 text-yellow-300',
      heifer: 'bg-blue-500/20 text-blue-300',
      bull: 'bg-purple-500/20 text-purple-300',
      sold: 'bg-gray-500/20 text-gray-300',
      culled: 'bg-red-500/20 text-red-300',
      deceased: 'bg-red-500/20 text-red-300'
    };
    return colors[status] || 'bg-gray-500/20 text-gray-300';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Animal Management</h1>
            <p className="text-gray-400 mt-1">
              Manage all animals in your herd - {filteredAnimals.length} animals
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors duration-200">
            <Plus className="w-5 h-5" />
            <span>Add Animal</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ear tag or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 glass-effect rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as AnimalStatus | 'all')}
              className="w-full pl-10 pr-4 py-2 glass-effect rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
            >
              <option value="all">All Status</option>
              <option value="lactating">Lactating</option>
              <option value="dry">Dry</option>
              <option value="heifer">Heifer</option>
              <option value="bull">Bull</option>
              <option value="sold">Sold</option>
            </select>
          </div>
        </div>
      </div>

      {/* Animals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAnimals.map((animal) => (
          <div
            key={animal.id}
            onClick={() => setSelectedAnimal(animal)}
            className="glass-card rounded-xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{animal.earTag}</h3>
                {animal.name && (
                  <p className="text-gray-400 text-sm">{animal.name}</p>
                )}
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(animal.status)}`}>
                {animal.status}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Breed:</span>
                <span className="text-white font-medium">{animal.breed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Birth Date:</span>
                <span className="text-white font-medium">
                  {new Date(animal.birthDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Age:</span>
                <span className="text-white font-medium">
                  {Math.floor((Date.now() - new Date(animal.birthDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000))} years
                </span>
              </div>
              {animal.location && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Location:</span>
                  <span className="text-white font-medium">{animal.location}</span>
                </div>
              )}
            </div>

            <button className="w-full mt-4 py-2 glass-effect rounded-lg text-purple-300 hover:bg-white/10 transition-colors duration-200">
              View Details
            </button>
          </div>
        ))}
      </div>

      {filteredAnimals.length === 0 && (
        <div className="glass-card rounded-xl p-12 text-center">
          <p className="text-gray-400 text-lg">No animals found matching your criteria</p>
        </div>
      )}

      {/* Animal Detail Modal (simple version) */}
      {selectedAnimal && (
        <div 
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedAnimal(null)}
        >
          <div 
            className="glass-card rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">{selectedAnimal.earTag}</h2>
                {selectedAnimal.name && (
                  <p className="text-gray-400 text-lg">{selectedAnimal.name}</p>
                )}
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(selectedAnimal.status)}`}>
                {selectedAnimal.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="glass-effect rounded-lg p-4">
                <p className="text-gray-400 text-sm">Breed</p>
                <p className="text-white font-semibold text-lg mt-1">{selectedAnimal.breed}</p>
              </div>
              <div className="glass-effect rounded-lg p-4">
                <p className="text-gray-400 text-sm">Birth Date</p>
                <p className="text-white font-semibold text-lg mt-1">
                  {new Date(selectedAnimal.birthDate).toLocaleDateString()}
                </p>
              </div>
              <div className="glass-effect rounded-lg p-4">
                <p className="text-gray-400 text-sm">Age</p>
                <p className="text-white font-semibold text-lg mt-1">
                  {Math.floor((Date.now() - new Date(selectedAnimal.birthDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000))} years
                </p>
              </div>
              <div className="glass-effect rounded-lg p-4">
                <p className="text-gray-400 text-sm">Entry Date</p>
                <p className="text-white font-semibold text-lg mt-1">
                  {new Date(selectedAnimal.entryDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            {selectedAnimal.location && (
              <div className="glass-effect rounded-lg p-4 mb-6">
                <p className="text-gray-400 text-sm">Current Location</p>
                <p className="text-white font-semibold text-lg mt-1">{selectedAnimal.location}</p>
              </div>
            )}

            {(selectedAnimal.motherId || selectedAnimal.fatherId) && (
              <div className="glass-effect rounded-lg p-4 mb-6">
                <p className="text-gray-400 text-sm mb-2">Parentage</p>
                {selectedAnimal.motherId && (
                  <p className="text-white">Mother: {selectedAnimal.motherId}</p>
                )}
                {selectedAnimal.fatherId && (
                  <p className="text-white">Father: {selectedAnimal.fatherId}</p>
                )}
              </div>
            )}

            <button
              onClick={() => setSelectedAnimal(null)}
              className="w-full py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
