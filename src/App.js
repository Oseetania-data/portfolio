import React from "react";
import "./App.css";

function App() {
  return (
    <>
      {/* HEADER */}
      <header>
        <h1>Osee Tania</h1>
        <nav>
          <a href="#home">Accueil</a>
          <a href="#about">À propos</a>
          <a href="#projects">Projets</a>
          <a
            href="https://github.com/Oseetania-data"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.kaggle.com/oseetania"
            target="_blank"
            rel="noopener noreferrer"
          >
            Kaggle
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <img
          src={`${process.env.PUBLIC_URL}/profile.jpg`}
          alt="Photo de profil"
        />
        <div className="hero-text">
          <p>Bonjour, je suis</p>
          <h1>Osee Trésor Tania Diarrassouba</h1>
          <h2>Étudiante en Master 2 Ingénierie Mathématique et Data Science</h2>
          <p>
            Passionnée par la science des données et le développement d’outils
            intelligents. Je suis à la recherche d’un stage à partir de{" "}
            <strong>février 2026</strong> afin de mettre mes compétences en
            pratique sur des projets innovants.
          </p>
        </div>
      </section>

      {/* À PROPOS */}
      <section className="about" id="about">
        <h2>À propos de moi</h2>
        <p>
          J’ai 23 ans et je poursuis actuellement un Master 2 en Ingénierie
          Mathématique et Data Science. Ma formation m’a permis d’acquérir une
          solide base en modélisation mathématique, apprentissage automatique et
          calcul haute performance.
        </p>
        <p>
          J’aime particulièrement les projets où l’on combine l’analyse de
          données, la programmation et la visualisation de résultats pour
          transformer des données brutes en solutions concrètes.
        </p>

        <h3>Compétences principales</h3>
        <ul className="skills-list">
          <li>Python (NumPy, Pandas, TensorFlow, Scikit-learn)</li>
          <li>R (analyse statistique et visualisation)</li>
          <li>Machine Learning & Deep Learning</li>
          <li>Analyse de Fourier & Signaux</li>
          <li>CUDA, calcul parallèle GPU / CPU</li>
          <li>Réseaux de neurones et régression généralisée</li>
          <li>Analyse bayésienne & méthodes de Monte Carlo</li>
          <li>Développement web (React, HTML, CSS)</li>
        </ul>
      </section>

      {/* PROJETS */}
      <section className="projects" id="projects">
        <h2>Mes projets</h2>

        <div className="project-card">
          <h3>Optimisation parallèle : PSO & DE sur GPU et CPU</h3>
          <p>
            Étude comparative entre le calcul sur CPU et GPU pour les algorithmes
            PSO et DE, implémentés avec CUDA et analysés via des fonctions
            benchmarks.
          </p>
          <div className="tags">
            <span className="tag">Python</span>
            <span className="tag">CUDA</span>
            <span className="tag">GPU</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Analyse d’image et Vision par Ordinateur</h3>
          <p>
            Détection et segmentation d’objets dans des images médicales à l’aide
            de réseaux convolutifs (CNN) et de modèles U-Net.
          </p>
          <div className="tags">
            <span className="tag">Python</span>
            <span className="tag">TensorFlow</span>
            <span className="tag">OpenCV</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Réseaux de neurones et régression généralisée</h3>
          <p>
            Comparaison entre la régression généralisée et les modèles de
            neurones multicouches sur des données simulées pour la prédiction de
            valeurs continues.
          </p>
          <div className="tags">
            <span className="tag">Keras</span>
            <span className="tag">Scikit-learn</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Analyse bayésienne et méthode de Monte Carlo</h3>
          <p>
            Simulation de chaînes de Markov (MCMC) pour estimer des distributions
            a posteriori complexes en statistique bayésienne.
          </p>
          <div className="tags">
            <span className="tag">R</span>
            <span className="tag">MCMC</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Analyse factorielle des données</h3>
          <p>
            Étude exploratoire sur des données socio-économiques à l’aide de
            l’analyse en composantes principales (ACP) et de l’analyse des
            correspondances multiples (ACM).
          </p>
          <div className="tags">
            <span className="tag">R</span>
            <span className="tag">Pandas</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Machine Learning : Classification et Prédiction</h3>
          <p>
            Mise en œuvre de modèles supervisés (Random Forest, SVM, XGBoost)
            pour la prédiction de maladies à partir de jeux de données médicaux.
          </p>
          <div className="tags">
            <span className="tag">Python</span>
            <span className="tag">Scikit-learn</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Théorie du signal et analyse de Fourier</h3>
          <p>
            Application de la transformée de Fourier pour le traitement du signal
            sonore et le filtrage fréquentiel.
          </p>
          <div className="tags">
            <span className="tag">Python</span>
            <span className="tag">Matplotlib</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Actuariat : Simulation du risque de portefeuille</h3>
          <p>
            Modélisation des pertes en assurance à l’aide de lois de Pareto et de
            simulations Monte Carlo pour l’estimation du capital à risque.
          </p>
          <div className="tags">
            <span className="tag">R</span>
            <span className="tag">Statistiques</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Actuariat : Évaluation d’un produit d’assurance vie</h3>
          <p>
            Calcul du prix et de la réserve mathématique d’un contrat d’assurance
            vie à prime constante à l’aide des tables de mortalité.
          </p>
          <div className="tags">
            <span className="tag">Excel</span>
            <span className="tag">R</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        © 2024 <span>Osee Tania</span> — Tous droits réservés. <br />
        🌐{" "}
        <a
          href="https://github.com/Oseetania-data"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>{" "}
        |{" "}
        <a
          href="https://www.kaggle.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Kaggle
        </a>
      </footer>
    </>
  );
}

export default App;

