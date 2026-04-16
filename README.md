# Tactical MAC Protocol Simulation: Pure ALOHA vs CSMA/CD

A highly visual, gritty game-style web dashboard demonstrating the throughput efficiency differences between Pure ALOHA and Carrier Sense Multiple Access with Collision Detection (CSMA/CD). Built for Computer Communication Networks (CCN) coursework.

![Dashboard Screenshot](images/dashboard.png)

## Overview & Working Principle

This simulation visualizes the fundamental differences in Medium Access Control (MAC) protocols under network stress:

*   **Pure ALOHA**: Any network station transmits packets blindly whenever ready. If multiple stations transmit at the exact same moment, a **collision** occurs, and all data is lost. Under high traffic loads, congestion causes overall throughput to collapse erratically.
*   **CSMA/CD**: Stations actively **listen** to the shared network before transmitting. If it's busy, they wait. If a collision is detected during transmission, they immediately stop and issue a jam signal, preserving bandwidth. Because of this strict synchronization, throughput remains stable even under severe data overload.

By adjusting the **NET AGENTS** and **DATA OVERLOAD** sliders, users increase the stress on the network, actively visualizing how Pure ALOHA fails to maintain synchronization while CSMA/CD handles the traffic smoothly.

## Screenshots

### Live Data Feed & Analytics
![Live Analytics](images/analytics.png)

### Protocol Explanation Engine
![About Page](images/about.png)

## Requirements & Usage

This project relies purely on absolute core web technologies (HTML, CSS, Vanilla JavaScript) and does **not** require any backend infrastructure, Node.js packages, or build tools.

### Prerequisites
*   A modern web browser (Google Chrome, Firefox, Edge, Safari).

### How to Run
1.  Clone this repository to your local machine:
    ```bash
    git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
    ```
2.  Navigate to the cloned directory.
3.  Double-click the `index.html` file to open it directly in your browser.
4.  Click **EXECUTE SIM** in the left control panel to begin the simulation.

## Technologies Used
*   **Core Logic**: Vanilla JavaScript (ES6)
*   **Layout & Styling**: Vanilla CSS Grid / Flexbox (Custom Tactical Theme)
*   **Graphing Engine**: Chart.js
*   **Diagrams**: Mermaid.js (Sequence mapping on the About page)
