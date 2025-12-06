import { motion } from 'framer-motion';
import { useState } from 'react';
import './App.css';

const HomePage = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="relative flex flex-col justify-center items-center min-h-screen">
            {/* Vidéo en arrière-plan */}
            <video autoPlay loop muted className="background-video">
                <source src="https://cdn.discordapp.com/attachments/1307772284932722838/1446638866340511895/Book_your_next_stay_through_The_Edit_with_Chase_Sapphire_Reserve_15_-_Chase_1080p_h264_youtube_1.mp4?ex=6934b6ee&is=6933656e&hm=f3c8fb92955dff318d9cde71350705eee7fc18ba4a9bbaae0e637792f572fb7f&" type="video/mp4" />
            </video>

            {/* Titre avec effet de dégradé */}
            <motion.h1
                className="text-white text-4xl font-bold mb-4 text-gradient"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
            >
                Bienvenue sur notre site de réservation d'hôtels premium
            </motion.h1>

            {/* Bouton avec animation */}
            <motion.div className="button-container">
                <motion.button
                    className="bg-yellow-500 text-white p-4 rounded-full hover:bg-yellow-600 button-style"
                    onClick={() => setCount(count + 1)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    Réservez maintenant ({count})
                </motion.button>
            </motion.div>

            {/* Description de l'expérience */}
            <motion.div
                className="text-white mt-8 p-6 bg-opacity-75 bg-black rounded-lg shadow-xl"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <p className="text-lg">Profitez d'une expérience inoubliable avec des chambres luxueuses.</p>
            </motion.div>
        </div>
    );
};

export default HomePage;
