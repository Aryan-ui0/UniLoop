// The owner's buttons for one request (Approve / Reject / handed over / returned).
//
// PROPS DRILLING example: the onStatusChange function is created in the
// MyListings page, passed as a prop to RequestCard, and RequestCard passes it
// down again to this component. RequestCard never uses it itself, it only
// hands it on. That passing-through of props is called "props drilling".
// (Compare with AuthContext, where useContext lets any component read the
// logged-in user directly without drilling props.)
export default function RequestActions({ request, onStatusChange }) {
    if (request.status === "pending") {
        return (
            <>
                <button onClick={() => onStatusChange(request, "approved")}>Approve</button>
                <button className="delete-button" onClick={() => onStatusChange(request, "rejected")}>Reject</button>
            </>
        );
    }
    if (request.status === "approved") {
        return <button onClick={() => onStatusChange(request, "active")}>Mark handed over</button>;
    }
    if (request.status === "active") {
        return <button onClick={() => onStatusChange(request, "completed")}>Mark returned</button>;
    }
    return null;
}
