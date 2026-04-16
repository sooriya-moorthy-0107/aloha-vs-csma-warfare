// Initialize Chart.js configuration
const ctx = document.getElementById('simulationChart').getContext('2d');

const simChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [], // X-axis (0 to 800)
        datasets: [
            {
                label: 'PURE ALOHA (RED)',
                borderColor: '#FF3333',
                backgroundColor: 'rgba(255, 51, 51, 0.1)',
                borderWidth: 2,
                pointRadius: 0, // hide points for a cleaner tactical look
                data: [],
                tension: 0.1, // Wildly fluctuating -> low tension, sharp edges
                fill: true
            },
            {
                label: 'CSMA/CD (YELLOW)',
                borderColor: '#FFFF33',
                backgroundColor: 'rgba(255, 255, 51, 0.1)',
                borderWidth: 3,
                pointRadius: 0,
                data: [],
                tension: 0.4, // Smoother curve
                fill: true
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 0 // real-time drawing without animation delay
        },
        layout: {
            padding: {
                left: 10,
                right: 10,
                top: 10,
                bottom: 10
            }
        },
        plugins: {
            legend: {
                display: true, // Enabled legend to show line colors
                position: 'top',
                align: 'end',
                labels: {
                    color: '#FF7700',
                    boxWidth: 15,
                    font: {
                        family: "'Share Tech Mono', monospace",
                        size: 11
                    }
                }
            },
            tooltip: {
                enabled: false // tactical UI usually doesn't have interactive tooltips
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(255, 119, 0, 0.2)', // tactical grid
                    drawBorder: true,
                    borderColor: '#FF3333'
                },
                ticks: {
                    color: '#FF7700',
                    font: {
                        family: "'Share Tech Mono', monospace",
                        size: 10
                    },
                    maxTicksLimit: 10
                },
                min: 0,
                max: 800
            },
            y: {
                grid: {
                    color: 'rgba(255, 119, 0, 0.2)',
                    drawBorder: true,
                    borderColor: '#FF3333'
                },
                ticks: {
                    color: '#FF7700',
                    font: {
                        family: "'Share Tech Mono', monospace",
                        size: 10
                    },
                    stepSize: 20
                },
                min: 0,
                max: 100
            }
        }
    }
});

// Function to update the chart externally
function updateChart(ticks, stormData, covenantData) {
    simChart.data.labels = ticks;
    simChart.data.datasets[0].data = stormData;
    simChart.data.datasets[1].data = covenantData;

    // Shift window if ticks exceed 800
    if (ticks.length > 0) {
        let lastTick = ticks[ticks.length - 1];
        if (lastTick > 800) {
            simChart.options.scales.x.min = lastTick - 800;
            simChart.options.scales.x.max = lastTick;
        } else {
            simChart.options.scales.x.min = 0;
            simChart.options.scales.x.max = 800;
        }
    }

    simChart.update();
}
