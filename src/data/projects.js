import Meteo from "../assets/Meteo_project.png"
import AppleMusic from "../assets/AppleMusic_project.png"
import ViaggiAziendali from "../assets/ViaggiAziendali_project.png"
import GestionePrenotazione from "../assets/GestionePrenotazione_project.png"
import Home from "../assets/home.png"

export const projects = [
  {
    title: "Meteo",
    category: "Weather App",
    description:
      "Applicazione meteo che mostra condizioni attuali e previsioni per diverse città tramite API esterne.",
    image: Meteo,
    tech: ["React", "JavaScript", "REST API", "Bootstrap"],
    codeUrl: "https://github.com/cicalecristian/G5-S2-U3.git",
  },
  {
    title: "Apple Music",
    category: "Music Streaming UI",
    description:
      "Replica dell'interfaccia di una piattaforma musicale con navigazione tra album, playlist e artisti.",
    image: AppleMusic,
    tech: ["React", "JavaScript", "REST API", "Bootstrap"],
    codeUrl: "https://github.com/cicalecristian/G5-S2-U3.git",
  },
  {
    title: "Viaggi Aziendali",
    category: "Business Travel Management",
    description:
      "Sistema per la gestione delle trasferte aziendali con prenotazioni e organizzazione dei viaggi.",
    image: ViaggiAziendali,
    tech: ["Java", "Spring Boot", "SQL", "PostgreSQL"],
    codeUrl: "https://github.com/cicalecristian/G5-S2-U5.git",
  },
  {
    title: "Gestione Prenotazioni",
    category: "Booking System",
    description:
      "Applicazione per la gestione di prenotazioni con creazione, modifica e cancellazione degli appuntamenti.",
    image: GestionePrenotazione,
    tech: ["Java", "Spring Boot", "JPA", "PostgreSQL"],
    codeUrl: "https://github.com/cicalecristian/G5-S1-U5.git",
  },
  {
    title: "JutsMusic",
    category: "Music Discovery App",
    description:
      "App per cercare musica, artisti e gestire eventi live con possibilità di prenotare concerti.",
    image: Home,
    tech: ["React", "Spring Boot", "REST API", "PostgreSQL", "GitHub"],
    codeUrl: "https://github.com/cicalecristian/Front-end_Capstone.git",
  },
]
