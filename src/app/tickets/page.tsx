'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Tickets() {
  const [formData, setFormData] = useState({
    event: '',
    ticketType: '',
    quantity: '1',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your purchase! You will receive a confirmation email shortly.');
  };

  return (
    <div className="bg-[#111714] min-h-screen">
      <Header />
      
      <main className="px-10 flex flex-1 justify-center py-10 pt-24">
        <div className="layout-content-container flex flex-col w-full max-w-2xl gap-8">
          <div className="text-center">
            <h1 className="text-white tracking-tight text-5xl font-bold leading-tight">
              Purchase Your Tickets
            </h1>
            <p className="text-gray-400 mt-2 text-lg">
              Select your event and ticket options below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-300" htmlFor="event">
                Select Event
              </label>
              <select 
                className="form-select flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-[#36e27b] border border-[#3d5245] bg-[#1c2620] focus:border-[#36e27b] h-14 p-4 text-base font-normal leading-normal" 
                id="event"
                value={formData.event}
                onChange={handleInputChange}
                required
              >
                <option value="">Choose an event</option>
                <option value="wine-tasting">Grand Wine Tasting Gala</option>
                <option value="street-food">Urban Street Food Fair</option>
                <option value="baking-masterclass">Artisan Baking Masterclass</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-300" htmlFor="ticketType">
                  Ticket Type
                </label>
                <select 
                  className="form-select flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-[#36e27b] border border-[#3d5245] bg-[#1c2620] focus:border-[#36e27b] h-14 p-4 text-base font-normal leading-normal" 
                  id="ticketType"
                  value={formData.ticketType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select ticket type</option>
                  <option value="general">General Admission</option>
                  <option value="vip">VIP Pass</option>
                  <option value="early-bird">Early Bird Special</option>
                </select>
              </div>
              
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-300" htmlFor="quantity">
                  Quantity
                </label>
                <select 
                  className="form-select flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-[#36e27b] border border-[#3d5245] bg-[#1c2620] focus:border-[#36e27b] h-14 p-4 text-base font-normal leading-normal" 
                  id="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </div>
            </div>

            <div className="border-t border-[#29382f] pt-6 space-y-4">
              <h2 className="text-2xl font-bold text-white">Contact Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300" htmlFor="email">
                    Email Address
                  </label>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-[#36e27b] border border-[#3d5245] bg-[#1c2620] focus:border-[#36e27b] h-14 placeholder:text-[#9eb7a8] p-4 text-base font-normal leading-normal" 
                    id="email" 
                    placeholder="you@example.com" 
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300" htmlFor="phone">
                    Phone Number
                  </label>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-[#36e27b] border border-[#3d5245] bg-[#1c2620] focus:border-[#36e27b] h-14 placeholder:text-[#9eb7a8] p-4 text-base font-normal leading-normal" 
                    id="phone" 
                    placeholder="(123) 456-7890" 
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300" htmlFor="address">
                  Street Address
                </label>
                <input 
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-[#36e27b] border border-[#3d5245] bg-[#1c2620] focus:border-[#36e27b] h-14 placeholder:text-[#9eb7a8] p-4 text-base font-normal leading-normal" 
                  id="address" 
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300" htmlFor="city">
                    City
                  </label>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-[#36e27b] border border-[#3d5245] bg-[#1c2620] focus:border-[#36e27b] h-14 placeholder:text-[#9eb7a8] p-4 text-base font-normal leading-normal" 
                    id="city" 
                    placeholder="Anytown"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300" htmlFor="state">
                    State / Province
                  </label>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-[#36e27b] border border-[#3d5245] bg-[#1c2620] focus:border-[#36e27b] h-14 placeholder:text-[#9eb7a8] p-4 text-base font-normal leading-normal" 
                    id="state" 
                    placeholder="CA"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300" htmlFor="zip">
                    Zip / Postal Code
                  </label>
                  <input 
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-[#36e27b] border border-[#3d5245] bg-[#1c2620] focus:border-[#36e27b] h-14 placeholder:text-[#9eb7a8] p-4 text-base font-normal leading-normal" 
                    id="zip" 
                    placeholder="12345"
                    value={formData.zip}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button 
                className="flex items-center justify-center gap-2 min-w-[84px] max-w-full cursor-pointer overflow-hidden rounded-full h-14 px-8 w-full md:w-auto bg-[#36e27b] text-[#111714] text-lg font-bold leading-normal tracking-[0.015em] hover:bg-[#4ff992] transition-colors" 
                type="submit"
              >
                <span className="truncate">Proceed to Payment</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
