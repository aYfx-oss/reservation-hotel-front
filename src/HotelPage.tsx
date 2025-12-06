import './Hotel.css';

function HotelPage() {
    return (
        <div className="hotel-page">
            <h1>Nos hôtels</h1>
            <div className="hotel-list">
                <div className="hotel-card">
                    <img src="/hotel1.jpg" alt="Hôtel 1" />
                    <h2>Hôtel Luxe Paris</h2>
                    <p>Emplacement : Paris</p>
                    <p>Prix : 250€ par nuit</p>
                    <button>Voir plus</button>
                </div>
                <div className="hotel-card">
                    <img src="/hotel2.jpg" alt="Hôtel 2" />
                    <h2>Hôtel Spa Montagne</h2>
                    <p>Emplacement : Alpes</p>
                    <p>Prix : 180€ par nuit</p>
                    <button>Voir plus</button>
                </div>
            </div>
        </div>
    );
}

export default HotelPage;
