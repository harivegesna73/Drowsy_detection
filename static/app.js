// Main Application JavaScript

class DrowsinessDetector {
    constructor() {
        this.isMonitoring = false;
        this.metrics = {
            blinkRate: 0,
            heartRate: 0,
            drowsinessLevel: 0,
            safetyScore: 100
        };
        this.alerts = [];
        this.videoStream = null;
    }

    // Initialize the application
    async init() {
        console.log("Initializing Drowsiness Detector...");
        try {
            this.setupEventListeners();
            this.initializeCharts();
            this.startDemoMode();
            console.log("Initialization complete.");
        } catch (error) {
            console.error("Initialization error:", error);
        }
    }

    // Setup event listeners
    setupEventListeners() {
        console.log("Setting up event listeners...");
        // Monitoring controls
        const startBtn = document.querySelector('.btn-primary');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.toggleMonitoring());
            console.log("Start button event listener added.");
        } else {
            console.error("Start button not found.");
        }

        // Quick action buttons
        const quickActions = document.querySelectorAll('.btn-outline-primary');
        quickActions.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleQuickAction(e));
            console.log("Quick action button event listener added.");
        });

        // Settings button
        const settingsBtn = document.querySelector('.btn-outline-primary i.fa-cog');
        if (settingsBtn) {
            settingsBtn.parentElement.addEventListener('click', () => this.openSettings());
            console.log("Settings button event listener added.");
        } else {
            console.error("Settings button not found.");
        }
    }

    // Initialize charts (placeholder for future implementation)
    initializeCharts() {
        console.log("Initializing charts...");
        // Placeholder for chart initialization logic
    }

    // Toggle monitoring state
    async toggleMonitoring() {
        try {
            if (!this.isMonitoring) {
                await this.startMonitoring();
            } else {
                await this.stopMonitoring();
            }
        } catch (error) {
            this.showAlert('Error: ' + error.message, 'danger');
        }
    }

    // Start monitoring
    async startMonitoring() {
        try {
            console.log("Requesting camera access...");
            // Request camera access
            this.videoStream = await navigator.mediaDevices.getUserMedia({ 
                video: true,
                audio: false 
            });

            // Display video stream
            const videoContainer = document.querySelector('.video-container');
            const video = document.createElement('video');
            video.srcObject = this.videoStream;
            video.autoplay = true;
            video.classList.add('w-100');
            
            // Clear placeholder content
            videoContainer.innerHTML = '';
            videoContainer.appendChild(video);

            // Update UI
            const startBtn = document.querySelector('.btn-primary');
            startBtn.innerHTML = '<i class="fas fa-stop"></i> Stop';
            startBtn.classList.add('btn-danger');
            startBtn.classList.remove('btn-primary');

            this.isMonitoring = true;
            this.startMetricsMonitoring();
            this.showAlert('Monitoring started', 'success');
        } catch (error) {
            console.error("Camera access error:", error);
            this.showAlert('Camera access denied. Please check permissions.', 'danger');
            throw error;
        }
    }

    // Stop monitoring
    async stopMonitoring() {
        if (this.videoStream) {
            this.videoStream.getTracks().forEach(track => track.stop());
            this.videoStream = null;
        }

        // Reset UI
        const videoContainer = document.querySelector('.video-container');
        videoContainer.innerHTML = `
            <i class="fas fa-video fa-3x text-muted"></i>
            <p class="text-muted mt-2">Camera feed will appear here</p>
        `;

        const startBtn = document.querySelector('.btn-danger');
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
        startBtn.classList.remove('btn-danger');
        startBtn.classList.add('btn-primary');

        this.isMonitoring = false;
        this.stopMetricsMonitoring();
        this.showAlert('Monitoring stopped', 'info');
    }

    // Start metrics monitoring
    startMetricsMonitoring() {
        this.metricsInterval = setInterval(() => {
            // Simulate metrics updates (replace with actual AI processing)
            this.updateMetrics({
                blinkRate: Math.floor(Math.random() * (16 - 8 + 1)) + 8,
                heartRate: Math.floor(Math.random() * (85 - 65 + 1)) + 65,
                drowsinessLevel: Math.floor(Math.random() * 100),
                safetyScore: Math.floor(Math.random() * (100 - 80 + 1)) + 80
            });
        }, 2000);
    }

    // Stop metrics monitoring
    stopMetricsMonitoring() {
        if (this.metricsInterval) {
            clearInterval(this.metricsInterval);
        }
    }

    // Update metrics display
    updateMetrics(newMetrics) {
        this.metrics = { ...this.metrics, ...newMetrics };

        // Update drowsiness level
        const drowsinessEl = document.querySelector('.progress-bar');
        if (drowsinessEl) {
            drowsinessEl.style.width = `${this.metrics.drowsinessLevel}%`;
            
            // Update color based on level
            drowsinessEl.className = 'progress-bar';
            if (this.metrics.drowsinessLevel > 70) {
                drowsinessEl.classList.add('bg-danger');
                this.triggerAlert('High drowsiness detected!', 'danger');
            } else if (this.metrics.drowsinessLevel > 40) {
                drowsinessEl.classList.add('bg-warning');
            } else {
                drowsinessEl.classList.add('bg-success');
            }
        }

        // Update other metrics
        document.querySelector('[data-metric="blinkRate"]').textContent = 
            `${this.metrics.blinkRate} /min`;
        document.querySelector('[data-metric="heartRate"]').textContent = 
            `${this.metrics.heartRate} BPM`;
        document.querySelector('[data-metric="safetyScore"]').textContent = 
            `${this.metrics.safetyScore}`;
    }

    // Handle quick actions
    handleQuickAction(e) {
        const action = e.target.closest('.btn').textContent.trim();
        
        switch(action) {
            case 'Call Emergency Contact':
                this.callEmergencyContact();
                break;
            case 'Find Rest Stop':
                this.findNearestRestStop();
                break;
            case 'Test Alert Sound':
                this.playAlertSound();
                break;
        }
    }

    // Emergency contact call simulation
    callEmergencyContact() {
        this.showAlert('Simulating emergency contact call...', 'warning');
        // In a real implementation, this would integrate with phone APIs
    }

    // Find nearest rest stop
    findNearestRestStop() {
        this.showAlert('Searching for nearest rest stops...', 'info');
        // In a real implementation, this would integrate with mapping APIs
    }

    // Play alert sound
    playAlertSound() {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10...');
        audio.play().catch(error => {
            this.showAlert('Error playing sound: ' + error.message, 'danger');
        });
    }

    // Show alert message
    showAlert(message, type = 'info') {
        const alertsContainer = document.querySelector('.alert-item:first-child');
        const newAlert = document.createElement('div');
        newAlert.className = 'alert-item';
        newAlert.innerHTML = `
            <small class="text-muted">Just now</small>
            <p class="mb-0">
                <i class="fas fa-${type === 'danger' ? 'exclamation-circle' : 
                                 type === 'warning' ? 'exclamation-triangle' : 
                                 type === 'success' ? 'check-circle' : 
                                 'info-circle'} text-${type}"></i>
                ${message}
            </p>
        `;
        alertsContainer.parentNode.insertBefore(newAlert, alertsContainer);

        // Remove old alerts
        const alerts = document.querySelectorAll('.alert-item');
        if (alerts.length > 5) {
            alerts[alerts.length - 1].remove();
        }
    }

    // Open settings modal
    openSettings() {
        // Implementation for settings modal
        this.showAlert('Settings feature coming soon', 'info');
    }

    // Start demo mode
    startDemoMode() {
        this.showAlert('Demo mode active. Some features are simulated.', 'info');
        // Simulate occasional drowsiness alerts
        setInterval(() => {
            if (this.isMonitoring && Math.random() > 0.7) {
                this.triggerAlert('Drowsiness detected', 'warning');
            }
        }, 10000);
    }

    // Trigger alert
    triggerAlert(message, type) {
        this.showAlert(message, type);
        if (type === 'danger' || type === 'warning') {
            this.playAlertSound();
        }
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new DrowsinessDetector();
    app.init().catch(error => {
        console.error('Failed to initialize app:', error);
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const statusEl = document.getElementById('status');

    // Simulate status updates (replace with WebSocket or API polling if needed)
    setInterval(() => {
        fetch('/video_feed') // Replace with actual API if needed
            .then(response => {
                if (response.ok) {
                    statusEl.textContent = "Monitoring...";
                } else {
                    statusEl.textContent = "Error fetching status";
                }
            })
            .catch(() => {
                statusEl.textContent = "Error connecting to server";
            });
    }, 1000);
});