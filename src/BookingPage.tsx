import './Booking.css';

function BookingPage() {
    return (
        <div className="booking-page">
            <h1>Réservez votre chambre</h1>
            <form className="booking-form">
                <label>
                    Choisissez votre hôtel
                    <select>
                        <option>Hôtel Luxe Paris</option>
                        <option>Hôtel Spa Montagne</option>
                    </select>
                </label>
                <label>
                    Choisissez la date
                    <input type="date" />
                </label>
                <label>
                    Nombre de nuits
                    <input type="number" min="1" defaultValue="1" />
                </label>
                <button type="submit">Réserver maintenant</button>
            </form>
        </div>
    );
}

export default BookingPage;
