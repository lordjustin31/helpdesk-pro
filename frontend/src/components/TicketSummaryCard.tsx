interface TicketSummaryCardProps {
    title: string;
    count: number;
}

 function TicketSummaryCard({title, count}: TicketSummaryCardProps) {
    return (
        <div className="summary-card">
            <h3>{title}</h3>
            <h3>{count}</h3>
        </div>
    );
 }

 export default TicketSummaryCard;