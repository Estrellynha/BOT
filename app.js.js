function openTicket(category){

    const ticketBox = document.getElementById("ticketBox");

    const title = document.getElementById("ticketTitle");

    ticketBox.style.display = "block";

    title.innerHTML = "🎫 Ticket " + category + " Aberto";

    let tickets = document.getElementById("tickets");

    tickets.innerText = parseInt(tickets.innerText) + 1;

}