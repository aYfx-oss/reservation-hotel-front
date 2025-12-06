
import './App.css';

function Home() {
    return (
        <div className="home-container">
            <div className="welcome-text">
                <h1>Bienvenue sur notre site de réservation d'hôtels premium</h1>
                <button className="cta-button">Réservez maintenant</button>
            </div>
            <div className="services">
                <div className="service-card">
                    <h2>Chambres luxueuses</h2>
                    <p>Découvrez nos chambres confortables et élégantes.</p>
                </div>
                <div className="service-card">
                    <h2>Offres spéciales</h2>
                    <p>Profitez de réductions exclusives pour vos séjours.</p>
                </div>
            </div>
        </div>
    );
}

export default Home;
