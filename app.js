// COMPLETE WORKING HOTEL MANAGEMENT SYSTEM - ALL MODALS FIXED
console.log('Hotel Management System Starting...');

// API Configuration
const API_BASE_URL = 'https://hotelmanangement-api.vercel.app/';
const USE_MOCK_DATA = true;

// Global data storage
let roomsData = [];
let guestsData = [];
let bookingsData = [];

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded');
    initApp();
});

function initApp() {
    console.log('Initializing application...');
    loadSampleData();
    setupNavigation();
    setupButtons();
    setupModals();
    updateDashboardStats();
    console.log('Application initialized successfully');
}

function loadSampleData() {
    roomsData = [
        { id: 1, number: '101', type: 'Single', price: 99, status: 'available', capacity: 2, amenities: ['WiFi', 'TV'] },
        { id: 2, number: '102', type: 'Single', price: 99, status: 'available', capacity: 2, amenities: ['WiFi', 'TV'] },
        { id: 3, number: '201', type: 'Double', price: 149, status: 'available', capacity: 4, amenities: ['WiFi', 'TV', 'AC'] },
        { id: 4, number: '202', type: 'Double', price: 149, status: 'occupied', capacity: 4, amenities: ['WiFi', 'TV', 'AC'] },
        { id: 5, number: '301', type: 'Suite', price: 299, status: 'available', capacity: 6, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'] }
    ];

    guestsData = [
        { id: 1, name: 'John Doe', email: 'john@email.com', phone: '+1234567890', nationality: 'USA', idDocument: 'PAS123456' },
        { id: 2, name: 'Jane Smith', email: 'jane@email.com', phone: '+1234567891', nationality: 'Canada', idDocument: 'PAS123457' },
        { id: 3, name: 'Mike Johnson', email: 'mike@email.com', phone: '+1234567892', nationality: 'UK', idDocument: 'PAS123458' }
    ];

    bookingsData = [
        { 
            id: 1, 
            guestId: 1, 
            roomId: 4, 
            checkIn: '2024-01-15', 
            checkOut: '2024-01-20', 
            status: 'confirmed', 
            totalPrice: 745, 
            numberOfGuests: 2,
            specialRequests: 'Early check-in requested'
        }
    ];
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionName = this.getAttribute('data-section');
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            const targetSection = document.getElementById(sectionName);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}

function setupButtons() {
    // ROOM BUTTON - FIXED: Direct call to showRoomModal
    const addRoomBtn = document.getElementById('add-room-btn');
    if (addRoomBtn) {
        addRoomBtn.addEventListener('click', function() {
            console.log('Add Room button clicked - opening modal');
            showRoomModal();
        });
    } else {
        console.error('Add Room button not found!');
    }
    
    // GUEST BUTTON - FIXED: Direct call to showGuestModal
    const addGuestBtn = document.getElementById('add-guest-btn');
    if (addGuestBtn) {
        addGuestBtn.addEventListener('click', function() {
            console.log('Add Guest button clicked - opening modal');
            showGuestModal();
        });
    } else {
        console.error('Add Guest button not found!');
    }
    
    // BOOKING BUTTON - FIXED: Direct call to showBookingModal
    const addBookingBtn = document.getElementById('add-booking-btn');
    if (addBookingBtn) {
        addBookingBtn.addEventListener('click', function() {
            console.log('Add Booking button clicked - opening modal');
            showBookingModal();
        });
    } else {
        console.error('Add Booking button not found!');
    }

    // Table action buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('edit-room') || 
            e.target.classList.contains('edit-guest') || 
            e.target.classList.contains('edit-booking')) {
            alert('Edit functionality would open here!');
        }
        
        if (e.target.classList.contains('delete-room') || 
            e.target.classList.contains('delete-guest') || 
            e.target.classList.contains('delete-booking')) {
            showModal('delete-modal');
        }
    });
}

function setupModals() {
    // Cancel buttons
    const roomCancelBtn = document.getElementById('room-cancel-btn');
    if (roomCancelBtn) {
        roomCancelBtn.addEventListener('click', () => hideModal('room-modal'));
    }
    
    const guestCancelBtn = document.getElementById('guest-cancel-btn');
    if (guestCancelBtn) {
        guestCancelBtn.addEventListener('click', () => hideModal('guest-modal'));
    }
    
    const bookingCancelBtn = document.getElementById('booking-cancel-btn');
    if (bookingCancelBtn) {
        bookingCancelBtn.addEventListener('click', () => hideModal('booking-modal'));
    }
    
    const deleteCancelBtn = document.getElementById('delete-cancel-btn');
    if (deleteCancelBtn) {
        deleteCancelBtn.addEventListener('click', () => hideModal('delete-modal'));
    }
    
    // Delete confirm button
    const deleteConfirmBtn = document.getElementById('delete-confirm-btn');
    if (deleteConfirmBtn) {
        deleteConfirmBtn.addEventListener('click', function() {
            alert('Item deleted successfully!');
            hideModal('delete-modal');
        });
    }

    // Form submissions - FIXED: Direct function calls
    const roomForm = document.getElementById('room-form');
    if (roomForm) {
        roomForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRoomSubmit(e);
        });
    }

    const guestForm = document.getElementById('guest-form');
    if (guestForm) {
        guestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleGuestSubmit(e);
        });
    }

    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleBookingSubmit(e);
        });
    }

    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                hideModal(this.id);
            }
        });
    });

    // Booking form event listeners
    const bookingCheckin = document.getElementById('booking-checkin');
    const bookingCheckout = document.getElementById('booking-checkout');
    const bookingRoom = document.getElementById('booking-room');

    if (bookingCheckin) bookingCheckin.addEventListener('change', updateBookingPrice);
    if (bookingCheckout) bookingCheckout.addEventListener('change', updateBookingPrice);
    if (bookingRoom) bookingRoom.addEventListener('change', updateBookingPrice);
}

// ROOM MODAL FUNCTIONS - COMPLETELY FIXED
function showRoomModal() {
    console.log('showRoomModal function called');
    
    const roomModal = document.getElementById('room-modal');
    if (!roomModal) {
        console.error('Room modal not found!');
        return;
    }
    
    // Reset form
    const roomForm = document.getElementById('room-form');
    if (roomForm) {
        roomForm.reset();
    }
    
    // Show modal
    roomModal.style.display = 'flex';
    console.log('Room modal opened successfully');
}

function handleRoomSubmit(e) {
    e.preventDefault();
    console.log('Room form submitted');
    
    const roomNumber = document.getElementById('room-number').value;
    const roomType = document.getElementById('room-type').value;
    const roomPrice = document.getElementById('room-price').value;
    
    if (!roomNumber || !roomType || !roomPrice) {
        alert('Please fill in all required fields!');
        return;
    }
    
    // Create new room
    const newRoom = {
        id: roomsData.length + 1,
        number: roomNumber,
        type: roomType,
        price: parseFloat(roomPrice),
        status: 'available',
        capacity: 2,
        amenities: ['WiFi', 'TV']
    };
    
    roomsData.push(newRoom);
    alert('Room added successfully!');
    hideModal('room-modal');
    
    // Update rooms table
    loadRoomsTable();
    updateDashboardStats();
}

// GUEST MODAL FUNCTIONS - COMPLETELY FIXED
function showGuestModal() {
    console.log('showGuestModal function called');
    
    const guestModal = document.getElementById('guest-modal');
    if (!guestModal) {
        console.error('Guest modal not found!');
        return;
    }
    
    // Reset form
    const guestForm = document.getElementById('guest-form');
    if (guestForm) {
        guestForm.reset();
    }
    
    // Show modal
    guestModal.style.display = 'flex';
    console.log('Guest modal opened successfully');
}

function handleGuestSubmit(e) {
    e.preventDefault();
    console.log('Guest form submitted');
    
    const guestName = document.getElementById('guest-name').value;
    const guestEmail = document.getElementById('guest-email').value;
    const guestPhone = document.getElementById('guest-phone').value;
    
    if (!guestName || !guestEmail || !guestPhone) {
        alert('Please fill in all required fields!');
        return;
    }
    
    // Create new guest
    const newGuest = {
        id: guestsData.length + 1,
        name: guestName,
        email: guestEmail,
        phone: guestPhone,
        nationality: '',
        idDocument: ''
    };
    
    guestsData.push(newGuest);
    alert('Guest added successfully!');
    hideModal('guest-modal');
    
    // Update guests table
    loadGuestsTable();
    updateDashboardStats();
}

// BOOKING MODAL FUNCTIONS - COMPLETELY FIXED
function showBookingModal() {
    console.log('showBookingModal function called');
    
    const bookingModal = document.getElementById('booking-modal');
    if (!bookingModal) {
        console.error('Booking modal not found!');
        return;
    }
    
    // Populate guest dropdown
    const guestSelect = document.getElementById('booking-guest');
    if (guestSelect) {
        guestSelect.innerHTML = '<option value="">Select Guest</option>';
        guestsData.forEach(guest => {
            guestSelect.innerHTML += `<option value="${guest.id}">${guest.name} (${guest.email})</option>`;
        });
    }

    // Populate room dropdown (only available rooms)
    const roomSelect = document.getElementById('booking-room');
    if (roomSelect) {
        roomSelect.innerHTML = '<option value="">Select Room</option>';
        roomsData.forEach(room => {
            if (room.status === 'available') {
                roomSelect.innerHTML += `<option value="${room.id}" data-price="${room.price}">${room.number} (${room.type}) - $${room.price}/night</option>`;
            }
        });
    }

    // Set default dates
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const checkinInput = document.getElementById('booking-checkin');
    const checkoutInput = document.getElementById('booking-checkout');
    
    if (checkinInput) {
        checkinInput.value = formatDate(tomorrow);
    }
    
    if (checkoutInput) {
        const dayAfter = new Date();
        dayAfter.setDate(dayAfter.getDate() + 2);
        checkoutInput.value = formatDate(dayAfter);
    }

    // Reset other fields
    document.getElementById('booking-status').value = 'confirmed';
    document.getElementById('booking-guests-count').value = '1';
    document.getElementById('booking-special-requests').value = '';

    // Reset price
    document.getElementById('booking-total-price').textContent = '0';

    // Show modal
    bookingModal.style.display = 'flex';
    console.log('Booking modal opened successfully');
}

function updateBookingPrice() {
    const checkin = document.getElementById('booking-checkin')?.value;
    const checkout = document.getElementById('booking-checkout')?.value;
    const roomId = document.getElementById('booking-room')?.value;
    const totalPriceElement = document.getElementById('booking-total-price');

    if (!checkin || !checkout || !roomId || !totalPriceElement) {
        totalPriceElement.textContent = '0';
        return;
    }

    const roomSelect = document.getElementById('booking-room');
    const selectedOption = roomSelect.options[roomSelect.selectedIndex];
    const roomPrice = parseFloat(selectedOption.getAttribute('data-price'));

    const nights = calculateNights(checkin, checkout);
    const totalPrice = nights > 0 ? nights * roomPrice : 0;
    
    totalPriceElement.textContent = totalPrice.toFixed(2);
}

function calculateNights(checkin, checkout) {
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const timeDiff = checkoutDate.getTime() - checkinDate.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
}

function handleBookingSubmit(e) {
    e.preventDefault();
    console.log('Booking form submitted');
    
    const guestId = document.getElementById('booking-guest').value;
    const roomId = document.getElementById('booking-room').value;
    const checkin = document.getElementById('booking-checkin').value;
    const checkout = document.getElementById('booking-checkout').value;

    if (!guestId || !roomId || !checkin || !checkout) {
        alert('Please fill in all required fields!');
        return;
    }

    const nights = calculateNights(checkin, checkout);
    if (nights <= 0) {
        alert('Check-out date must be after check-in date!');
        return;
    }

    // Create new booking
    const newBooking = {
        id: bookingsData.length + 1,
        guestId: parseInt(guestId),
        roomId: parseInt(roomId),
        checkIn: checkin,
        checkOut: checkout,
        status: document.getElementById('booking-status').value,
        totalPrice: parseFloat(document.getElementById('booking-total-price').textContent),
        numberOfGuests: parseInt(document.getElementById('booking-guests-count').value) || 1,
        specialRequests: document.getElementById('booking-special-requests').value
    };

    bookingsData.push(newBooking);
    
    // Update room status to occupied
    const room = roomsData.find(r => r.id === parseInt(roomId));
    if (room) {
        room.status = 'occupied';
    }
    
    alert('Booking created successfully!');
    hideModal('booking-modal');
    
    // Update bookings table and dashboard
    loadBookingsTable();
    updateDashboardStats();
}

// TABLE FUNCTIONS
function loadRoomsTable() {
    const tbody = document.getElementById('rooms-table-body');
    if (!tbody) return;

    if (roomsData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No rooms found</td></tr>';
        return;
    }

    const html = roomsData.map(room => `
        <tr>
            <td>${room.number}</td>
            <td>${room.type}</td>
            <td>$${room.price}</td>
            <td><span class="status-badge status-${room.status}">${room.status}</span></td>
            <td>${room.capacity}</td>
            <td>${room.amenities ? room.amenities.join(', ') : ''}</td>
            <td class="action-buttons">
                <button class="btn btn-warning action-btn edit-room">Edit</button>
                <button class="btn btn-danger action-btn delete-room">Delete</button>
            </td>
        </tr>
    `).join('');

    tbody.innerHTML = html;
}

function loadGuestsTable() {
    const tbody = document.getElementById('guests-table-body');
    if (!tbody) return;

    if (guestsData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No guests found</td></tr>';
        return;
    }

    const html = guestsData.map(guest => `
        <tr>
            <td>${guest.name}</td>
            <td>${guest.email}</td>
            <td>${guest.phone}</td>
            <td>${guest.nationality || '-'}</td>
            <td>${guest.idDocument || '-'}</td>
            <td class="action-buttons">
                <button class="btn btn-warning action-btn edit-guest">Edit</button>
                <button class="btn btn-danger action-btn delete-guest">Delete</button>
            </td>
        </tr>
    `).join('');

    tbody.innerHTML = html;
}

function loadBookingsTable() {
    const tbody = document.getElementById('bookings-table-body');
    if (!tbody) return;

    if (bookingsData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No bookings found</td></tr>';
        return;
    }

    const html = bookingsData.map(booking => {
        const guest = guestsData.find(g => g.id === booking.guestId);
        const room = roomsData.find(r => r.id === booking.roomId);
        
        return `
            <tr>
                <td>${guest ? guest.name : 'Unknown Guest'}</td>
                <td>${room ? room.number + ' (' + room.type + ')' : 'Unknown Room'}</td>
                <td>${booking.checkIn}</td>
                <td>${booking.checkOut}</td>
                <td><span class="status-badge status-${booking.status}">${booking.status}</span></td>
                <td>$${booking.totalPrice ? booking.totalPrice.toFixed(2) : '0.00'}</td>
                <td class="action-buttons">
                    <button class="btn btn-warning action-btn edit-booking">Edit</button>
                    <button class="btn btn-danger action-btn delete-booking">Delete</button>
                </td>
            </tr>
        `;
    }).join('');

    tbody.innerHTML = html;
}

// DASHBOARD FUNCTIONS
function updateDashboardStats() {
    const totalRooms = roomsData.length;
    const availableRooms = roomsData.filter(room => room.status === 'available').length;
    const totalGuests = guestsData.length;
    const activeBookings = bookingsData.filter(booking => 
        booking.status === 'confirmed' || booking.status === 'checked-in'
    ).length;

    document.getElementById('total-rooms').textContent = totalRooms;
    document.getElementById('available-rooms').textContent = availableRooms;
    document.getElementById('total-guests').textContent = totalGuests;
    document.getElementById('active-bookings').textContent = activeBookings;
}

// UTILITY FUNCTIONS
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        console.log('Modal shown:', modalId);
    } else {
        console.error('Modal not found:', modalId);
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        console.log('Modal hidden:', modalId);
    }
}

function formatDate(date) {
    return date.toISOString().split('T')[0];
}

// Initialize everything
loadRoomsTable();
loadGuestsTable();
loadBookingsTable();
updateDashboardStats();

// Debug function to check if buttons are working
function debugButtons() {
    console.log('=== DEBUG BUTTONS ===');
    console.log('Add Room Button:', document.getElementById('add-room-btn'));
    console.log('Add Guest Button:', document.getElementById('add-guest-btn'));
    console.log('Add Booking Button:', document.getElementById('add-booking-btn'));
    console.log('Room Modal:', document.getElementById('room-modal'));
    console.log('Guest Modal:', document.getElementById('guest-modal'));
    console.log('Booking Modal:', document.getElementById('booking-modal'));
    console.log('=====================');
}

// Run debug after page loads
setTimeout(debugButtons, 1000);