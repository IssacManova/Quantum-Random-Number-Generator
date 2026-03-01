<div align="center">

# ⚛️ Quantum Random Number Generator

### A quantum-powered random number generator with a stunning interactive UI

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.0-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Qiskit](https://img.shields.io/badge/Qiskit-Latest-6929C4?style=for-the-badge&logo=ibm&logoColor=white)](https://qiskit.org/)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

</div>

---

![QRNG UI Screenshot](screenshot.png)

---

## 📖 Overview

This project demonstrates a **Quantum Random Number Generator (QRNG)** using IBM's Qiskit framework, paired with a production-grade interactive React UI. Unlike classical pseudo-random number generators (PRNGs), this system exploits **quantum superposition** and **wavefunction collapse** to generate genuinely non-deterministic bits.

The interactive frontend simulates the quantum circuit in real-time, visualizing each step of the process — from qubit initialization, through Hadamard gate application and superposition, to measurement collapse and statistical output.

Checkout Live - https://qrngen.netlify.app/

---

## ✨ Features

- ⚛️ **True quantum randomness** via Hadamard gate + measurement on a single qubit
- 🎛️ **Configurable shots** — from 64 to 8,192 measurements per run
- 📊 **Live probability histogram** with animated bars and 50% target line
- 🔬 **Animated circuit diagram** — shows gate activation step by step
- 🌊 **Bit stream output** — view every sampled bit, color-coded by value
- 📈 **Shannon entropy display** — measures how close to perfect randomness
- 🌌 **Particle network background** — reacts dynamically to circuit execution
- 📱 **Fully responsive** — works on desktop, tablet, and mobile

---

## 🧠 Quantum Concepts

| Concept | Description |
|--------|-------------|
| **Qubit** | Quantum bit initialized in the \|0⟩ state |
| **Hadamard Gate (H)** | Places the qubit into equal superposition: (\|0⟩ + \|1⟩)/√2 |
| **Superposition** | The qubit exists as both 0 and 1 simultaneously until measured |
| **Measurement** | Collapses the superposition to a definite 0 or 1 with 50% probability each |
| **Shannon Entropy** | Measures randomness quality — perfect QRNG approaches 1.0 bits |

---

## 🗂️ Project Structure

```
Quantum-Random-Number-Generator/
│
├── main.py                     # Python backend — Qiskit quantum circuit
├── requirements.txt            # Python dependencies
│
├── index.html                  # Vite HTML entry point
├── vite.config.js              # Vite configuration
├── package.json                # Node dependencies
│
└── src/
    ├── main.jsx                # React app entry
    ├── App.jsx                 # Root component + quantum simulation logic
    ├── App.css                 # Layout & phase indicator styles
    ├── index.css               # Global CSS variables & base styles
    │
    └── components/
        ├── QuantumBackground.jsx   # Animated particle network canvas
        ├── Header.jsx              # Logo, atom animation, badges
        ├── ControlPanel.jsx        # Shot slider, presets, run button
        ├── CircuitDiagram.jsx      # Live SVG quantum circuit
        ├── OutputDisplay.jsx       # Stats cards, raw output, balance bar
        ├── HistogramChart.jsx      # Animated probability histogram
        └── BitStream.jsx           # Color-coded bit grid output
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Python](https://python.org/) 3.9+
- [Git](https://git-scm.com/)

---

### 🖥️ Frontend (React + Vite UI)

```bash
# Clone the repository
git clone https://github.com/IssacManova/Quantum-Random-Number-Generator.git
cd Quantum-Random-Number-Generator

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

### 🐍 Backend (Python + Qiskit)

```bash
# Install Python dependencies
pip install qiskit qiskit-aer matplotlib

# Run the quantum circuit
python main.py
```

The Python script will output measurement counts and display a histogram using Matplotlib.

---

## 🎮 How to Use the UI

1. **Set measurement shots** — drag the slider or click a preset (128 / 512 / 1k / 4.096k)
2. **Click "Run Quantum Circuit"** — watch the 4-phase animation:
   - `INIT` → Qubit initialized to \|0⟩
   - `SUPERPOSITION` → Hadamard gate applied
   - `MEASURING` → Shots being measured
   - `DONE` → Results displayed
3. **Read the results** — view counts, percentages, Shannon entropy, and raw output
4. **Study the histogram** — bars animate up, showing the ~50/50 quantum distribution
5. **Inspect the bit stream** — every measured bit shown as a color-coded grid

---

## 🔬 How It Works (Quantum Circuit)

```
|0⟩ ──[ H ]──── M ────╗
                       ║  Classical register
                  c₀ ══╝
```

1. A qubit is initialized in the **\|0⟩** state
2. A **Hadamard gate** creates a perfect superposition: `(|0⟩ + |1⟩) / √2`
3. The qubit is **measured** — quantum mechanics forces it to pick 0 or 1
4. This is repeated for the chosen number of shots
5. Results approach a **50/50 distribution**, with Shannon entropy ≈ 1.0

---

## 📦 Dependencies

### Frontend
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | 18.2 | UI framework |
| `react-dom` | 18.2 | DOM rendering |
| `framer-motion` | 11.0 | Animations & transitions |
| `vite` | 5.0 | Build tool & dev server |
| `@vitejs/plugin-react` | 4.2 | React plugin for Vite |

### Backend
| Package | Purpose |
|---------|---------|
| `qiskit` | Quantum circuit creation |
| `qiskit-aer` | Quantum simulator |
| `matplotlib` | Result visualization |

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--accent` | `#00d4ff` | Cyan — \|1⟩ state, measurements |
| `--accent2` | `#7b2fff` | Violet — \|0⟩ state, gates |
| `--accent3` | `#ff2d78` | Magenta — entropy, target lines |
| `--bg` | `#04060f` | Deep space background |
| `--font-display` | `Syne` | Headers & labels |
| `--font-mono` | `Space Mono` | Data & code output |

---

## 🔮 Future Improvements

- [ ] Multi-qubit circuits for multi-bit random number generation
- [ ] Export bit stream to CSV / JSON
- [ ] Compare QRNG vs classical PRNG side by side
- [ ] Real IBM Quantum hardware integration via Qiskit Runtime
- [ ] Chi-squared randomness quality test
- [ ] Seed-based reproducibility toggle
- [ ] Dark/light theme switcher

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ⚛️ by [IssacManova](https://github.com/IssacManova)

*"God does not play dice with the universe — but quantum mechanics does."*

</div>
