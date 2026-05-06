import { v4 as uuidv4 } from 'uuid';
import { initialBookings } from './mockData';

// Initialize localStorage with mock data if empty
if (!localStorage.getItem('belugi_bookings')) {
  localStorage.setItem('belugi_bookings', JSON.stringify(initialBookings));
}

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const bookingService = {
  async getBookings() {
    await delay(800); // Simulate network delay
    const bookings = localStorage.getItem('belugi_bookings');
    return bookings ? JSON.parse(bookings) : [];
  },

  async createBooking(bookingData) {
    await delay(1000);
    const bookings = await this.getBookings();
    const newBooking = {
      ...bookingData,
      id: uuidv4(),
      status: 'Pendente',
      createdAt: new Date().toISOString()
    };
    
    const updatedBookings = [newBooking, ...bookings];
    localStorage.setItem('belugi_bookings', JSON.stringify(updatedBookings));
    return newBooking;
  },

  async updateBookingStatus(id, newStatus) {
    await delay(500);
    const bookings = await this.getBookings();
    const updatedBookings = bookings.map(b => 
      b.id === id ? { ...b, status: newStatus } : b
    );
    localStorage.setItem('belugi_bookings', JSON.stringify(updatedBookings));
    return true;
  },

  async deleteBooking(id) {
    await delay(500);
    const bookings = await this.getBookings();
    const updatedBookings = bookings.filter(b => b.id !== id);
    localStorage.setItem('belugi_bookings', JSON.stringify(updatedBookings));
    return true;
  }
};
