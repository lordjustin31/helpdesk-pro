package com.helpdesk.service;
import com.helpdesk.exception.TicketNotFoundException;

import com.helpdesk.entity.Ticket;
import com.helpdesk.repository.TicketRepository;
import org.springframework.stereotype.Service;
import java.util.List;


@Service
public class TicketService {

    private final TicketRepository ticketRepository;

    public TicketService(TicketRepository ticketRepository){
        this.ticketRepository = ticketRepository;
    }

    public List<Ticket> getAllTickets() {
        return ticketRepository.findAll();
    }

    public Ticket createTicket(Ticket ticket) {
        return ticketRepository.save(ticket);
    }

    public Ticket updateTicket(Long id, Ticket updatedTicket) {
        Ticket existingTicket = ticketRepository.findById(id)
                .orElseThrow (() -> new TicketNotFoundException(id));

        existingTicket.setTitle(updatedTicket.getTitle());
        existingTicket.setDescription(updatedTicket.getDescription());
        existingTicket.setPriority(updatedTicket.getPriority());
        existingTicket.setStatus(updatedTicket.getStatus());

        return ticketRepository.save(existingTicket);
    }

    public void deleteTicket(Long id){
        Ticket existingTicket = ticketRepository.findById(id)
                .orElseThrow(() -> new TicketNotFoundException(id));

        ticketRepository.delete(existingTicket);
    }

    // Existing constructor

    // Existing getAllTickets()

    // Existing createTicket()

    // NEW: updateTicket()

}
