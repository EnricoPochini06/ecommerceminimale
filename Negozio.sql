-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Creato il: Apr 14, 2026 alle 18:30
-- Versione del server: 10.4.32-MariaDB
-- Versione PHP: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `Negozio`
--

-- --------------------------------------------------------

--
-- Struttura della tabella `Carrello`
--

CREATE TABLE `Carrello` (
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struttura della tabella `Fornitore`
--

CREATE TABLE `Fornitore` (
  `id` int(11) NOT NULL,
  `nome` varchar(255) NOT NULL,
  `indirizzo` varchar(255) NOT NULL,
  `telefono` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `Fornitore`
--

INSERT INTO `Fornitore` (`id`, `nome`, `indirizzo`, `telefono`) VALUES
(1, 'Samsung Electronics', 'Samsung Digital City, Suwon, Corea del Sud', '+82-31-200-0114'),
(2, 'Sony Corporation', '1-7-1 Konan, Minato City, Tokyo, Japan', '+81-3-6748-2111'),
(3, 'Apple Inc.', '1 Infinite Loop, Cupertino, California, USA', '+1-408-996-1010'),
(4, 'Garmin Ltd.', '1200 East 151st Street, Olathe, Kansas, USA', '+1-913-397-8200'),
(5, 'Logitech International', 'The House, 200-300 Rue du Pre-Bouvier, 1217 Geneva, Switzerland', '+41-22-827-1000');

-- --------------------------------------------------------

--
-- Struttura della tabella `Prodotto`
--

CREATE TABLE `Prodotto` (
  `id` int(11) NOT NULL,
  `nome` varchar(255) NOT NULL,
  `descrizione` varchar(255) DEFAULT NULL,
  `prezzo` decimal(10,2) NOT NULL,
  `img` varchar(255) DEFAULT NULL,
  `in_evidenza` tinyint(1) NOT NULL,
  `quantita` int(11) NOT NULL,
  `fornitore_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `Prodotto`
--

INSERT INTO `Prodotto` (`id`, `nome`, `descrizione`, `prezzo`, `img`, `in_evidenza`, `quantita`, `fornitore_id`) VALUES
(1, 'Smartphone Samsung Galaxy S23', 'Smartphone di ultima generazione con schermo AMOLED 6.1\", fotocamera 50MP e batteria 3900mAh. Perfetto per foto e video.', 799.99, 'https://placehold.co/600x400', 1, 100, 1),
(2, 'Auricolari Wireless Sony WH-1000XM5', 'Auricolari wireless con cancellazione attiva del rumore, suono Hi-Res e batteria fino a 30 ore. Ideali per viaggi e lavoro.', 349.99, 'https://placehold.co/600x400', 0, 150, 2),
(3, 'Tablet Apple iPad Air', 'Tablet leggero con chip M1, display Liquid Retina 10.9\" e supporto Apple Pencil. Ottimo per creatività e produttività.', 599.99, 'https://placehold.co/600x400', 1, 50, 3),
(4, 'Smartwatch Garmin Forerunner 245', 'Orologio sportivo con GPS integrato, monitoraggio del battito cardiaco e batteria fino a 7 giorni. Perfetto per runner.', 249.99, 'https://placehold.co/600x400', 0, 200, 4),
(5, 'Cuffie Gaming Logitech G Pro X', 'Cuffie gaming wireless con microfono Blue VO!CE, suono surround 7.1 e batteria 20 ore. Ottime per gaming competitivo.', 129.99, 'https://placehold.co/600x400', 1, 70, 5),
(6, 'Maglietta Uomo Nike Dri-FIT', 'Maglietta tecnica in tessuto traspirante, ideale per sport e allenamenti. Disponibile in vari colori.', 39.99, 'https://placehold.co/600x400', 1, 10, 5),
(7, 'Jeans Donna Levi\'s 501', 'Jeans classici a vita alta con fit slim, in denim resistente. Un must-have per il guardaroba casual.', 69.99, 'https://placehold.co/600x400', 0, 500, 5),
(8, 'Giacca Invernale The North Face', 'Giacca impermeabile e calda con isolamento sintetico, cappuccio regolabile e tasche multiple. Perfetta per l\'inverno.', 199.99, 'https://placehold.co/600x400', 1, 150, 5),
(9, 'Scarpe da Ginnastica Adidas Ultraboost', 'Scarpe running con ammortizzazione Boost, tomaia in mesh traspirante e suola Continental. Confort massimizzato.', 179.99, 'https://placehold.co/600x400', 1, 300, 1),
(10, 'Cappello Borsalino Fedora', 'Cappello elegante in feltro, con fascia regolabile. Ideale per occasioni formali o look vintage.', 120.00, 'https://placehold.co/600x400', 0, 120, 5),
(11, 'Il Nome della Rosa - Umberto Eco', 'Romanzo storico-misterioso ambientato in un monastero medievale. Un classico della letteratura italiana.', 15.99, 'https://placehold.co/600x400', 0, 220, 5),
(12, '1984 - George Orwell', 'Distopia sul controllo totalitario e la sorveglianza. Un libro fondamentale per riflettere sulla società moderna.', 19.99, 'https://placehold.co/600x400', 1, 80, 5),
(13, 'La Solitudine dei Numeri Primi - Paolo Giordano', 'Romanzo sulla matematica e le relazioni umane, vincitore del Premio Strega. Emozionante e profondo.', 25.50, 'https://placehold.co/600x400', 1, 30, 5),
(14, 'Sapiens - Yuval Noah Harari', 'Storia dell\'umanità dalla preistoria ai giorni nostri. Un viaggio affascinante attraverso il tempo.', 18.75, 'https://placehold.co/600x400', 0, 60, 5),
(15, 'Il Piccolo Principe - Antoine de Saint-Exupéry', 'Fiaba filosofica per adulti e bambini, con illustrazioni originali. Un messaggio di saggezza e innocenza.', 22.00, 'https://placehold.co/600x400', 1, 90, 5),
(16, 'Lampada da Tavolo Philips Hue', 'Lampada smart controllabile via app, con 16 milioni di colori e integrazione Alexa/Google Home.', 89.99, 'https://placehold.co/600x400', 1, 150, 5),
(17, 'Set di Pentole Tefal Ingenio', 'Pentole antiaderenti con coperchi ermetici, compatibili con forno e lavastoviglie. Versatili e pratiche.', 149.99, 'https://placehold.co/600x400', 0, 110, 5),
(18, 'Divano Angolare IKEA Friheten', 'Divano modulare in tessuto, con contenitore integrato e design confortevole. Perfetto per il salotto.', 799.99, 'https://placehold.co/600x400', 1, 200, 5),
(19, 'Frigorifero Samsung Side-by-Side', 'Frigorifero con dispenser acqua/ghiaccio, tecnologia Twin Cooling e capacità 600L. Efficiente ed elegante.', 1799.99, 'https://placehold.co/600x400', 1, 50, 1),
(20, 'Tappeto Persiano Handmade', 'Tappeto artigianale in lana, con motivi tradizionali. Aggiunge calore e stile alla tua casa.', 299.99, 'https://placehold.co/600x400', 0, 300, 5),
(21, 'Bicicletta da Corsa Trek Madone', 'Bici in carbonio con gruppo Shimano 105, ruote leggere e geometria aerodinamica. Per prestazioni elevate.', 4999.99, 'https://placehold.co/600x400', 1, 130, 5),
(22, 'Palla da Basket Spalding NBA', 'Palla ufficiale NBA in composito, con grip eccellente e durata prolungata. Per partite indoor e outdoor.', 30.00, 'https://placehold.co/600x400', 1, 20, 5),
(23, 'Tapis Roulant NordicTrack Commercial', 'Tapis roulant professionale con motore 3.0 HP, schermo touchscreen e programmi di allenamento. Per fitness domestico.', 2500.00, 'https://placehold.co/600x400', 0, 170, 5),
(24, 'Racchetta da Tennis Wilson Pro Staff', 'Racchetta professionale in grafite, con corda sintetica e grip ergonomico. Per giocatori avanzati.', 299.99, 'https://placehold.co/600x400', 0, 60, 5),
(25, 'Zaino da Trekking Osprey Atmos', 'Zaino da 50L con pannelli traspiranti, tasche multiple e supporto idratazione. Ideale per escursioni.', 199.99, 'https://placehold.co/600x400', 1, 140, 5),
(26, 'Crema Idratante La Mer', 'Crema viso anti-age con estratto di alghe marine, vitamina E e olio di avocado. Pelle morbida e luminosa.', 350.00, 'https://placehold.co/600x400', 0, 200, 5),
(27, 'Profumo Chanel No. 5', 'Profumo iconico femminile con note di gelsomino, rosa e vaniglia. Eleganza senza tempo.', 180.00, 'https://placehold.co/600x400', 1, 50, 5),
(28, 'Asciugacapelli Dyson Supersonic', 'Asciugacapelli intelligente con tecnologia Air Multiplier, 3 impostazioni di calore e protezione dal surriscaldamento.', 399.99, 'https://placehold.co/600x400', 1, 250, 5),
(29, 'Set Trucco MAC Ruby Woo', 'Palette occhi con ombretti in tonalità rosse, matite e blush. Per look audaci e glamour.', 95.00, 'https://placehold.co/600x400', 0, 120, 5),
(30, 'Olio per Capelli Moroccanoil', 'Olio trattante con olio di argan, vitamina E e olio di semi di lino. Capelli morbidi e lucenti.', 55.00, 'https://placehold.co/600x400', 1, 100, 5);

-- --------------------------------------------------------

--
-- Struttura della tabella `User`
--

CREATE TABLE `User` (
  `id` int(11) NOT NULL,
  `username` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `propic` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dump dei dati per la tabella `User`
--

INSERT INTO `User` (`id`, `username`, `email`, `password`, `propic`, `created_at`) VALUES
(10, 'ut', 'utente@mail.com', '$2b$10$yDAdKYWlz556UmonGgY8mOWJDTmbzvUWRncr4uz6kPWVxZg8U1uyu', 'https://placehold.co/50x50', '2026-04-09 08:24:51'),
(11, 'ute', 'ute@mail.com', '$2b$10$jx9wnFG.lprXYdZrTM5VouZAPVsrOFOexc/6I6QOCviU00BpRdATe', 'https://placehold.co/50x50', '2026-04-09 08:27:03'),
(12, 'user', 'user@mail.com', '$2b$10$1zJyFoGenAGagOTK5VZe3.UEiqS.6DJpff2HSkykscz.6Vy05fPnG', 'https://placehold.co/50x50', '2026-04-14 15:47:38');

--
-- Indici per le tabelle scaricate
--

--
-- Indici per le tabelle `Carrello`
--
ALTER TABLE `Carrello`
  ADD PRIMARY KEY (`user_id`,`product_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indici per le tabelle `Fornitore`
--
ALTER TABLE `Fornitore`
  ADD PRIMARY KEY (`id`);

--
-- Indici per le tabelle `Prodotto`
--
ALTER TABLE `Prodotto`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fornitore_id` (`fornitore_id`);

--
-- Indici per le tabelle `User`
--
ALTER TABLE `User`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT per le tabelle scaricate
--

--
-- AUTO_INCREMENT per la tabella `Fornitore`
--
ALTER TABLE `Fornitore`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT per la tabella `Prodotto`
--
ALTER TABLE `Prodotto`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT per la tabella `User`
--
ALTER TABLE `User`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Limiti per le tabelle scaricate
--

--
-- Limiti per la tabella `Carrello`
--
ALTER TABLE `Carrello`
  ADD CONSTRAINT `Carrello_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `User` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `Carrello_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `Prodotto` (`id`) ON DELETE CASCADE;

--
-- Limiti per la tabella `Prodotto`
--
ALTER TABLE `Prodotto`
  ADD CONSTRAINT `Prodotto_ibfk_1` FOREIGN KEY (`fornitore_id`) REFERENCES `Fornitore` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
