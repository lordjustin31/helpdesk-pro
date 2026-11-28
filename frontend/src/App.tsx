
import './App.css'
import TicketSummaryCard from './components/TicketSummaryCard'
import { useEffect, useState } from 'react'
import type { Ticket } from './types/Ticket'

function App(){

    const [tickets, setTickets] = useState<Ticket[]>([])

    const totalTickets = tickets.length

    const openTickets = tickets.filter(
        (ticket) => ticket.status ==='OPEN'
    ).length

    const inProgressTickets = tickets.filter(
        (ticket) => ticket.status === 'IN_PROGRESS'
    ).length

    const closedTickets = tickets.filter(
        (ticket) => ticket.status === 'CLOSED'
    ).length



    useEffect(()=> {
            const fetchTickets = async () => {
                try {
                    const response = await fetch ('http://localhost:8080/api/tickets')

                    if (!response.ok) {
                        throw new Error ('Failed to fetch tickets')
                    }

                    const data: Ticket[] = await response.json()

                    setTickets(data)
                } catch (error) {
                    console.error('Error fetching tickets:', error)
                }
            }
            fetchTickets()
        }, [])

  return (
      <div className="dashboard">
        {/*Sidebar */}
        <aside className="sidebar">
            <h2>HelpDesk Pro</h2>
          <nav>
            <a href="#">Dashboard</a>
            <a href="#">Tickets</a>
            <a href="#">Assets</a>
            <a href="#">Users</a>
          </nav>
          </aside>
        {/* Main Content */}
        <main className="main-content">
          <h1>Dashboard</h1>
          <p>Welcome to HelpDesk Pro</p>

            <div className ="summary-container">
                <TicketSummaryCard title="Total Tickets" count={totalTickets} />
                <TicketSummaryCard title="Open Tickets" count={openTickets} />
                <TicketSummaryCard title="In Progress" count={inProgressTickets} />
                <TicketSummaryCard title="Closed Tickets" count={closedTickets} />
            </div>
          <section className="recent-tickets">
              <h2> Recent Tickets</h2>

             <table>
                 <thead>
                 <tr>
                     <th> Ticket Title</th>
                     <th> Priority</th>
                     <th> Status</th>
                     <th> Date Created</th>
                 </tr>
                 </thead>

                 <tbody>
                 {tickets.map((ticket) =>(
                     <tr key ={ticket.id}>
                         <td>{ticket.title}</td>

                         <td>
                             <span  className={`priority-badge ${ticket.priority.toLowerCase()}`}>
                                 {ticket.priority}
                                 </span>
                         </td>

                         <td>
                             <span className={`status-badge' ${ticket.status.toLocaleLowerCase().replace('_','-')}`}>
                             {ticket.status.replace('_',' ')}
                             </span>
                         </td>

                         <td>
                             {ticket.createdAt
                             ? new Date(ticket.createdAt).toLocaleString()
                             : '_'}
                         </td>
                     </tr>
                 ))}
                 </tbody>
             </table>
          </section>
        </main>


      </div>
  )
}

export default App
