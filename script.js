// Get DOM elements
const ticketForm = document.getElementById('ticketForm');
const ticketList = document.getElementById('ticketList');

// Initialize an array to hold tickets. Load from localStorage if available.
let tickets = JSON.parse(localStorage.getItem('tickets')) || [];

// Function to generate a random Ticket ID
function generateTicketID() {
    return 'TKT-' + Math.floor(Math.random() * 1000000);
}

// Function to save tickets to localStorage
function saveTickets() {
    localStorage.setItem('tickets', JSON.stringify(tickets));
}

// Function to render the tickets in the UI
function renderTickets() {
    // Only proceed if we are on the tickets.html page
    if (!ticketList) return;

    // Clear the current list
    ticketList.innerHTML = '';

    // If there are no tickets, show a message
    if (tickets.length === 0) {
        ticketList.innerHTML = '<p style="text-align: center; color: #a0aec0; font-weight: 600;">No tickets available.</p>';
        return;
    }

    // Loop through the tickets array and create HTML for each ticket
    tickets.forEach(function (ticket) {
        // Create a div for the ticket card
        const ticketCard = document.createElement('div');

        // Add classes for styling, toggle 'resolved' class based on status
        ticketCard.className = `ticket-card ${ticket.status === 'Resolved' ? 'resolved' : ''}`;

        // Build the inner HTML for the ticket
        ticketCard.innerHTML = `
            <h3>${ticket.title} <span class="status-badge">${ticket.status}</span></h3>
            <p><strong>Ticket ID:</strong> ${ticket.id}</p>
            <p><strong>Name:</strong> ${ticket.name}</p>
            <p><strong>Email:</strong> ${ticket.email}</p>
            <p><strong>Description:</strong> ${ticket.description}</p>
            <div class="ticket-actions">
                ${ticket.status === 'Open' ? `<button class="btn-resolve" onclick="resolveTicket('${ticket.id}')">Mark as Resolved</button>` : ''}
                <button class="btn-delete" onclick="deleteTicket('${ticket.id}')">Delete Ticket</button>
            </div>
        `;

        // Add the ticket card to the list
        ticketList.appendChild(ticketCard);
    });
}

// Event listener for form submission
if (ticketForm) {
    ticketForm.addEventListener('submit', function (event) {
        // Prevent the default form submission (page reload)
        event.preventDefault();

        // Get the values from the input fields
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;

        // Create a new ticket object
        const newTicket = {
            id: generateTicketID(),
            name: name,
            email: email,
            title: title,
            description: description,
            status: 'Open' // Default status
        };

        // Add the new ticket to our array
        tickets.push(newTicket);

        // Save to localStorage
        saveTickets();

        // Clear the form fields
        ticketForm.reset();

        // Redirect to the tickets display page
        window.location.href = 'tickets.html';
    });
}

// Function to mark a ticket as resolved
function resolveTicket(ticketId) {
    // Find the ticket in the array
    for (let i = 0; i < tickets.length; i++) {
        if (tickets[i].id === ticketId) {
            tickets[i].status = 'Resolved';
            break;
        }
    }

    // Save changes and update UI
    saveTickets();
    renderTickets();
}

// Function to delete a ticket
function deleteTicket(ticketId) {
    // Filter out the ticket with the matching ID
    tickets = tickets.filter(function (ticket) {
        return ticket.id !== ticketId;
    });

    // Save changes and update UI
    saveTickets();
    renderTickets();
}

// Initial render when the page loads (will only run if #ticketList exists)
renderTickets();
