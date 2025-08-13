class Ticket {
    constructor(name, issue, priority) {
        this.ticketNumber = this.generateTicketNumber();
        this.name = name;
        this.issue = issue;
        this.priority = priority;
        this.status = "Open";
        this.createdDate = new Date();
    }

    generateTicketNumber() {
        const date = new Date();
        const randomNum = Math.floor(Math.random() * 9000) + 1000;
        return `TCK-${date.getFullYear()}${(date.getMonth()+1).toString().padStart(2, "0")}${date.getDate().toString().padStart(2, "0")}-${randomNum}`;
    }

    getSummary() {
        return `
Ticket Number: ${this.ticketNumber}
Name: ${this.name}
Issue: ${this.issue}
Priority: ${this.priority}
Status: ${this.status}
Created: ${this.createdDate.toLocaleString()}
`;
    }
}

class TicketManager {
    constructor() {
        this.tickets = [];
    }

    addTicket(ticket) {
        this.tickets.push(ticket);
    }

    searchByNumber(ticketNumber) {
        return this.tickets.find(t => t.ticketNumber === ticketNumber) || null;
    }

    searchByName(name) {
        return this.tickets.filter(t => t.name.toLowerCase() === name.toLowerCase());
    }

    getAllTickets() {
        return this.tickets;
    }
}

class TicketUI {
    constructor() {
        this.lastPrintedTicket = "";
    }

    showResults(text) {
        document.getElementById("results").textContent = text;
        this.lastPrintedTicket = text;
        document.getElementById("printBtn").style.display = text.trim() ? "inline-block" : "none";
    }

    printTicket() {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`<pre>${this.lastPrintedTicket}</pre>`);
        printWindow.document.close();
        printWindow.print();
    }

    bindFormEvents(ticketManager) {
        // Create Ticket
        document.getElementById("ticketForm").addEventListener("submit", e => {
            e.preventDefault();
            const name = document.getElementById("name").value.trim();
            const issue = document.getElementById("issue").value.trim();
            const priority = document.getElementById("priority").value.trim();
            
            const ticket = new Ticket(name, issue, priority);
            ticketManager.addTicket(ticket);

            this.showResults("Ticket Created:\n" + ticket.getSummary());
            e.target.reset();
        });

        // Search by Number
        document.getElementById("searchByNumberForm").addEventListener("submit", e => {
            e.preventDefault();
            const ticketNumber = document.getElementById("searchNumber").value.trim();
            const found = ticketManager.searchByNumber(ticketNumber);
            this.showResults(found ? "Ticket Found:\n" + found.getSummary() : "No ticket found with that number.");
        });

        // Search by Name
        document.getElementById("searchByNameForm").addEventListener("submit", e => {
            e.preventDefault();
            const name = document.getElementById("searchName").value.trim();
            const foundTickets = ticketManager.searchByName(name);
            if (foundTickets.length > 0) {
                this.showResults("Tickets Found:\n" + foundTickets.map(t => t.getSummary()).join("\n---\n"));
            } else {
                this.showResults("No tickets found for that name.");
            }
        });

        // Print Ticket
        document.getElementById("printBtn").addEventListener("click", () => {
            this.printTicket();
        });
    }
}

// Initialize
const ticketManager = new TicketManager();
const ticketUI = new TicketUI();
ticketUI.bindFormEvents(ticketManager);