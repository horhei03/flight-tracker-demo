// ===================================
// Mock Flight Data (Demo Mode)
// ===================================
const MOCK_FLIGHTS = {
    'AA100': {
        flight_number: 'AA100',
        airline: 'American Airlines',
        status: 'active',
        departure: {
            airport: 'John F. Kennedy International',
            iata: 'JFK',
            scheduled: '2026-02-10T10:30:00',
            actual: '2026-02-10T10:35:00',
            terminal: '8',
            gate: 'B22'
        },
        arrival: {
            airport: 'Los Angeles International',
            iata: 'LAX',
            scheduled: '2026-02-10T14:00:00',
            estimated: '2026-02-10T14:15:00',
            terminal: '4',
            gate: 'A15'
        },
        aircraft: {
            type: 'Boeing 777-300ER'
        }
    },
    'DL1234': {
        flight_number: 'DL1234',
        airline: 'Delta Air Lines',
        status: 'scheduled',
        departure: {
            airport: 'Hartsfield-Jackson Atlanta International',
            iata: 'ATL',
            scheduled: '2026-02-10T15:45:00',
            terminal: 'S',
            gate: 'T12'
        },
        arrival: {
            airport: 'Miami International',
            iata: 'MIA',
            scheduled: '2026-02-10T17:30:00',
            terminal: 'N',
            gate: 'D8'
        },
        aircraft: {
            type: 'Airbus A321neo'
        }
    },
    'BA456': {
        flight_number: 'BA456',
        airline: 'British Airways',
        status: 'landed',
        departure: {
            airport: 'London Heathrow',
            iata: 'LHR',
            scheduled: '2026-02-10T08:00:00',
            actual: '2026-02-10T08:10:00',
            terminal: '5',
            gate: 'B32'
        },
        arrival: {
            airport: 'John F. Kennedy International',
            iata: 'JFK',
            scheduled: '2026-02-10T11:00:00',
            actual: '2026-02-10T10:55:00',
            terminal: '7',
            gate: 'A12'
        },
        aircraft: {
            type: 'Boeing 787-9 Dreamliner'
        }
    },
    'UA789': {
        flight_number: 'UA789',
        airline: 'United Airlines',
        status: 'delayed',
        departure: {
            airport: 'San Francisco International',
            iata: 'SFO',
            scheduled: '2026-02-10T12:00:00',
            estimated: '2026-02-10T13:30:00',
            terminal: '3',
            gate: 'F10'
        },
        arrival: {
            airport: "O'Hare International",
            iata: 'ORD',
            scheduled: '2026-02-10T18:15:00',
            estimated: '2026-02-10T19:45:00',
            terminal: '1',
            gate: 'C18'
        },
        aircraft: {
            type: 'Boeing 737 MAX 9'
        }
    }
};

// ===================================
// DOM Elements
// ===================================
const searchForm = document.getElementById('searchForm');
const flightNumberInput = document.getElementById('flightNumber');
const loadingSection = document.getElementById('loadingSection');
const errorSection = document.getElementById('errorSection');
const errorMessage = document.getElementById('errorMessage');
const tryAgainBtn = document.getElementById('tryAgainBtn');
const resultsSection = document.getElementById('resultsSection');
const flightResults = document.getElementById('flightResults');
const recentSearches = document.getElementById('recentSearches');
const recentSearchesList = document.getElementById('recentSearchesList');

// ===================================
// State Management
// ===================================
let currentFlight = null;
let searchHistory = JSON.parse(localStorage.getItem('flightSearchHistory')) || [];

// ===================================
// Utility Functions
// ===================================
function formatTime(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

function getStatusClass(status) {
    const statusMap = {
        'scheduled': 'status-scheduled',
        'active': 'status-active',
        'landed': 'status-landed',
        'cancelled': 'status-cancelled',
        'delayed': 'status-delayed'
    };
    return statusMap[status.toLowerCase()] || 'status-scheduled';
}

function getStatusText(status) {
    return status.charAt(0).toUpperCase() + status.slice(1);
}

// ===================================
// UI State Management
// ===================================
function showLoading() {
    hideAllSections();
    loadingSection.classList.remove('hidden');
}

function showError(message) {
    hideAllSections();
    errorMessage.textContent = message;
    errorSection.classList.remove('hidden');
}

function showResults() {
    hideAllSections();
    resultsSection.classList.remove('hidden');
}

function hideAllSections() {
    loadingSection.classList.add('hidden');
    errorSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
}

// ===================================
// Flight Search
// ===================================
async function searchFlight(flightNumber) {
    showLoading();

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Normalize flight number (remove spaces, convert to uppercase)
    const normalizedFlightNumber = flightNumber.replace(/\s+/g, '').toUpperCase();

    // Search in mock data
    const flight = MOCK_FLIGHTS[normalizedFlightNumber];

    if (flight) {
        currentFlight = flight;
        addToSearchHistory(normalizedFlightNumber);
        displayFlight(flight);
        showResults();
    } else {
        showError(`Flight ${flightNumber} not found. Try AA100, DL1234, BA456, or UA789 for demo.`);
    }
}

// ===================================
// Display Flight Information
// ===================================
function displayFlight(flight) {
    const departureTime = flight.departure.actual || flight.departure.estimated || flight.departure.scheduled;
    const arrivalTime = flight.arrival.actual || flight.arrival.estimated || flight.arrival.scheduled;

    const flightCard = `
        <div class="flight-card">
            <div class="flight-header">
                <div class="flight-number">${flight.flight_number}</div>
                <div class="flight-status ${getStatusClass(flight.status)}">
                    ${getStatusText(flight.status)}
                </div>
            </div>
            
            <div class="flight-route">
                <div class="route-point departure">
                    <div class="airport-code">${flight.departure.iata}</div>
                    <div class="airport-name">${flight.departure.airport}</div>
                </div>
                
                <svg class="route-arrow" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.01 11H4V13H16.01V16L20 12L16.01 8V11Z" fill="currentColor"/>
                </svg>
                
                <div class="route-point arrival">
                    <div class="airport-code">${flight.arrival.iata}</div>
                    <div class="airport-name">${flight.arrival.airport}</div>
                </div>
            </div>
            
            <div class="flight-times">
                <div class="time-info">
                    <div class="time-label">Departure</div>
                    <div class="time-value">${formatTime(departureTime)}</div>
                    <div class="time-label">${formatDate(departureTime)}</div>
                </div>
                
                <div class="time-info">
                    <div class="time-label">Arrival</div>
                    <div class="time-value">${formatTime(arrivalTime)}</div>
                    <div class="time-label">${formatDate(arrivalTime)}</div>
                </div>
            </div>
            
            <div class="flight-details">
                <div class="detail-item">
                    <div class="detail-label">Airline</div>
                    <div class="detail-value">${flight.airline}</div>
                </div>
                
                <div class="detail-item">
                    <div class="detail-label">Aircraft</div>
                    <div class="detail-value">${flight.aircraft.type}</div>
                </div>
                
                ${flight.departure.terminal ? `
                <div class="detail-item">
                    <div class="detail-label">Dep. Terminal</div>
                    <div class="detail-value">${flight.departure.terminal}</div>
                </div>
                ` : ''}
                
                ${flight.departure.gate ? `
                <div class="detail-item">
                    <div class="detail-label">Dep. Gate</div>
                    <div class="detail-value">${flight.departure.gate}</div>
                </div>
                ` : ''}
                
                ${flight.arrival.terminal ? `
                <div class="detail-item">
                    <div class="detail-label">Arr. Terminal</div>
                    <div class="detail-value">${flight.arrival.terminal}</div>
                </div>
                ` : ''}
                
                ${flight.arrival.gate ? `
                <div class="detail-item">
                    <div class="detail-label">Arr. Gate</div>
                    <div class="detail-value">${flight.arrival.gate}</div>
                </div>
                ` : ''}
            </div>
        </div>
    `;

    flightResults.innerHTML = flightCard;
}

// ===================================
// Search History Management
// ===================================
function addToSearchHistory(flightNumber) {
    // Remove if already exists
    searchHistory = searchHistory.filter(fn => fn !== flightNumber);

    // Add to beginning
    searchHistory.unshift(flightNumber);

    // Keep only last 5 searches
    searchHistory = searchHistory.slice(0, 5);

    // Save to localStorage
    localStorage.setItem('flightSearchHistory', JSON.stringify(searchHistory));

    // Update UI
    displaySearchHistory();
}

function displaySearchHistory() {
    if (searchHistory.length === 0) {
        recentSearches.classList.add('hidden');
        return;
    }

    recentSearches.classList.remove('hidden');

    const historyHTML = searchHistory.map(flightNumber =>
        `<div class="recent-search-item" data-flight="${flightNumber}">${flightNumber}</div>`
    ).join('');

    recentSearchesList.innerHTML = historyHTML;

    // Add click handlers
    document.querySelectorAll('.recent-search-item').forEach(item => {
        item.addEventListener('click', () => {
            const flightNumber = item.dataset.flight;
            flightNumberInput.value = flightNumber;
            searchFlight(flightNumber);
        });
    });
}

// ===================================
// Event Listeners
// ===================================
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const flightNumber = flightNumberInput.value.trim();

    if (flightNumber) {
        searchFlight(flightNumber);
    }
});

tryAgainBtn.addEventListener('click', () => {
    hideAllSections();
    flightNumberInput.focus();
});

// ===================================
// Initialization
// ===================================
function init() {
    displaySearchHistory();
    flightNumberInput.focus();
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===================================
// API Integration (For Future Use)
// ===================================
/*
async function searchFlightAPI(flightNumber) {
    const API_KEY = 'YOUR_AVIATIONSTACK_API_KEY';
    const API_URL = `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_iata=${flightNumber}`;
    
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
            return data.data[0];
        } else {
            return null;
        }
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
}
*/
