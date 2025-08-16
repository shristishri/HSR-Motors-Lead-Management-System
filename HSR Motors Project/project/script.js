// Lead Management System JavaScript

class LeadManagementSystem {
    constructor() {
        this.currentScreen = 'lead-management';
        this.selectedLead = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateDateTime();
        this.loadInitialData();
    }

    bindEvents() {
        // Navigation events
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const screen = e.currentTarget.dataset.screen;
                this.switchScreen(screen);
            });
        });

        // Lead search functionality
        const searchInput = document.getElementById('lead-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterLeads(e.target.value);
            });
        }

        // Filter events
        const statusFilter = document.getElementById('status-filter');
        const assignedFilter = document.getElementById('assigned-filter');
        
        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
                this.filterByStatus(e.target.value);
            });
        }

        if (assignedFilter) {
            assignedFilter.addEventListener('change', (e) => {
                this.filterByAssignee(e.target.value);
            });
        }

        // Modal events
        const modal = document.getElementById('lead-modal');
        const modalClose = document.querySelector('.modal-close');
        const modalCancel = document.getElementById('modal-cancel');
        const modalSave = document.getElementById('modal-save');

        if (modalClose) {
            modalClose.addEventListener('click', () => {
                this.closeModal();
            });
        }

        if (modalCancel) {
            modalCancel.addEventListener('click', () => {
                this.closeModal();
            });
        }

        if (modalSave) {
            modalSave.addEventListener('click', () => {
                this.saveLeadChanges();
            });
        }

        // Click outside modal to close
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }

        // Add lead button
        const addLeadBtn = document.getElementById('add-lead-btn');
        if (addLeadBtn) {
            addLeadBtn.addEventListener('click', () => {
                this.addNewLead();
            });
        }
    }

    switchScreen(screenName) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-screen="${screenName}"]`).classList.add('active');

        // Update screen content
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(`${screenName}-screen`).classList.add('active');

        // Update header
        this.updateHeader(screenName);
        this.currentScreen = screenName;

        // Load screen-specific data
        this.loadScreenData(screenName);
    }

    updateHeader(screenName) {
        const titles = {
            'dashboard': 'Dashboard',
            'lead-management': 'Lead Management',
            'lead-listing': 'Lead Listing',
            'lead-details': 'Lead Details'
        };

        const subtitles = {
            'dashboard': 'Overview of sales performance and metrics',
            'lead-management': 'Manage leads, assign tasks, and track follow-ups',
            'lead-listing': 'Browse and filter all leads in the system',
            'lead-details': 'Detailed view of individual lead information'
        };

        document.getElementById('page-title').textContent = titles[screenName] || 'HSR Motors';
        document.getElementById('page-subtitle').textContent = subtitles[screenName] || '';
    }

    loadScreenData(screenName) {
        switch (screenName) {
            case 'dashboard':
                this.loadDashboardData();
                break;
            case 'lead-management':
                this.loadLeadManagementData();
                break;
            case 'lead-listing':
                this.loadLeadListingData();
                break;
            case 'lead-details':
                this.loadLeadDetailsData();
                break;
        }
    }

    loadDashboardData() {
        // Simulate loading dashboard data
        console.log('Loading dashboard data...');
        
        // Animate chart bars
        const chartBars = document.querySelectorAll('.chart-bar');
        chartBars.forEach((bar, index) => {
            setTimeout(() => {
                bar.style.opacity = '1';
                bar.style.transform = 'scaleY(1)';
            }, index * 100);
        });
    }

    loadLeadManagementData() {
        console.log('Loading lead management data...');
        this.animateLeadCards();
    }

    loadLeadListingData() {
        console.log('Loading lead listing data...');
    }

    loadLeadDetailsData() {
        console.log('Loading lead details data...');
    }

    animateLeadCards() {
        const leadCards = document.querySelectorAll('.lead-card');
        leadCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    filterLeads(searchTerm) {
        const leadCards = document.querySelectorAll('.lead-card');
        
        leadCards.forEach(card => {
            const leadName = card.querySelector('h4').textContent.toLowerCase();
            const leadEmail = card.querySelector('p').textContent.toLowerCase();
            
            if (leadName.includes(searchTerm.toLowerCase()) || 
                leadEmail.includes(searchTerm.toLowerCase())) {
                card.style.display = 'block';
                card.style.animation = 'slideInUp 0.3s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    }

    filterByStatus(status) {
        const leadCards = document.querySelectorAll('.lead-card');
        
        leadCards.forEach(card => {
            const statusBadge = card.querySelector('.status-badge');
            const cardStatus = statusBadge.className.split(' ')[1];
            
            if (!status || cardStatus === status) {
                card.style.display = 'block';
                card.style.animation = 'slideInUp 0.3s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    }

    filterByAssignee(assignee) {
        const leadCards = document.querySelectorAll('.lead-card');
        
        leadCards.forEach(card => {
            const assigneeElement = card.querySelector('.detail-item:nth-child(2) span');
            const cardAssignee = assigneeElement.textContent.toLowerCase();
            
            if (!assignee || cardAssignee.includes(assignee.toLowerCase())) {
                card.style.display = 'block';
                card.style.animation = 'slideInUp 0.3s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    }

    openModal(leadId) {
        this.selectedLead = leadId;
        const modal = document.getElementById('lead-modal');
        modal.classList.add('active');
        
        // Load lead data into modal
        this.loadLeadIntoModal(leadId);
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        const modal = document.getElementById('lead-modal');
        modal.classList.remove('active');
        this.selectedLead = null;
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        // Clear modal form
        this.clearModalForm();
    }

    loadLeadIntoModal(leadId) {
        // Simulate loading lead data
        const leadData = this.getLeadData(leadId);
        
        if (leadData) {
            document.getElementById('modal-status').value = leadData.status;
            document.getElementById('modal-assignee').value = leadData.assignee;
            document.getElementById('modal-note').value = '';
            
            // Set default reminder date to tomorrow
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            document.getElementById('modal-reminder-date').value = tomorrow.toISOString().split('T')[0];
            document.getElementById('modal-reminder-time').value = '09:00';
            document.getElementById('modal-reminder-type').value = 'call';
        }
    }

    clearModalForm() {
        document.getElementById('modal-status').value = '';
        document.getElementById('modal-assignee').value = '';
        document.getElementById('modal-note').value = '';
        document.getElementById('modal-reminder-date').value = '';
        document.getElementById('modal-reminder-time').value = '';
        document.getElementById('modal-reminder-type').value = 'call';
    }

    saveLeadChanges() {
        if (!this.selectedLead) return;
        
        const status = document.getElementById('modal-status').value;
        const assignee = document.getElementById('modal-assignee').value;
        const note = document.getElementById('modal-note').value;
        const reminderDate = document.getElementById('modal-reminder-date').value;
        const reminderTime = document.getElementById('modal-reminder-time').value;
        const reminderType = document.getElementById('modal-reminder-type').value;
        
        // Update lead in the interface
        this.updateLeadCard(this.selectedLead, {
            status,
            assignee,
            note,
            reminder: {
                date: reminderDate,
                time: reminderTime,
                type: reminderType
            }
        });
        
        // Show success message
        this.showNotification('Lead updated successfully!', 'success');
        
        // Close modal
        this.closeModal();
    }

    updateLeadCard(leadId, data) {
        const leadCard = document.querySelector(`[data-lead-id="${leadId}"]`);
        if (!leadCard) return;
        
        // Update status badge
        if (data.status) {
            const statusBadge = leadCard.querySelector('.status-badge');
            statusBadge.className = `status-badge ${data.status}`;
            statusBadge.textContent = this.capitalizeFirst(data.status);
        }
        
        // Update assignee
        if (data.assignee) {
            const assigneeElement = leadCard.querySelector('.detail-item:nth-child(2) span');
            const assigneeNames = {
                'john': 'John Smith',
                'maria': 'Maria Garcia',
                'david': 'David Chen'
            };
            assigneeElement.textContent = `Assigned to: ${assigneeNames[data.assignee] || data.assignee}`;
        }
        
        // Add visual feedback
        leadCard.style.transform = 'scale(1.02)';
        setTimeout(() => {
            leadCard.style.transform = 'scale(1)';
        }, 200);
    }

    getLeadData(leadId) {
        // Simulate lead data
        const leads = {
            '2847': {
                name: 'Michael Thompson',
                email: 'michael.thompson@email.com',
                phone: '(555) 123-4567',
                status: 'qualified',
                assignee: 'john',
                vehicle: '2024 BMW X5',
                score: 85
            },
            '2848': {
                name: 'Sarah Wilson',
                email: 'sarah.wilson@email.com',
                phone: '(555) 987-6543',
                status: 'contacted',
                assignee: 'maria',
                vehicle: '2024 Mercedes C-Class',
                score: 72
            },
            '2849': {
                name: 'Robert Davis',
                email: 'robert.davis@email.com',
                phone: '(555) 456-7890',
                status: 'new',
                assignee: '',
                vehicle: '2024 Audi Q7',
                score: 90
            },
            '2850': {
                name: 'Jennifer Lee',
                email: 'jennifer.lee@email.com',
                phone: '(555) 321-9876',
                status: 'proposal',
                assignee: 'david',
                vehicle: '2024 Lexus RX',
                score: 88
            }
        };
        
        return leads[leadId];
    }

    addNewLead() {
        // In a real application, this would open a form to add a new lead
        this.showNotification('Add New Lead feature would open here', 'info');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 8px 25px -5px rgba(0, 0, 0, 0.2);
            z-index: 1001;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            max-width: 400px;
            animation: slideInRight 0.3s ease-out;
        `;
        
        // Add animation keyframes if not already added
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(100%);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                
                @keyframes slideOutRight {
                    from {
                        opacity: 1;
                        transform: translateX(0);
                    }
                    to {
                        opacity: 0;
                        transform: translateX(100%);
                    }
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.25rem;
                    cursor: pointer;
                    opacity: 0.8;
                    transition: opacity 0.2s;
                }
                
                .notification-close:hover {
                    opacity: 1;
                }
            `;
            document.head.appendChild(style);
        }
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.removeNotification(notification);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                this.removeNotification(notification);
            }
        }, 5000);
    }

    removeNotification(notification) {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    getNotificationIcon(type) {
        const icons = {
            'success': 'check-circle',
            'error': 'exclamation-circle',
            'warning': 'exclamation-triangle',
            'info': 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getNotificationColor(type) {
        const colors = {
            'success': '#10b981',
            'error': '#ef4444',
            'warning': '#f59e0b',
            'info': '#3b82f6'
        };
        return colors[type] || '#3b82f6';
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    updateDateTime() {
        // Update any date/time displays
        setInterval(() => {
            const now = new Date();
            const timeElements = document.querySelectorAll('[data-time="current"]');
            timeElements.forEach(element => {
                element.textContent = now.toLocaleTimeString();
            });
        }, 1000);
    }

    loadInitialData() {
        // Simulate loading initial data
        setTimeout(() => {
            this.animateLeadCards();
        }, 100);
    }
}

// Global functions for inline event handlers
function callLead(leadId) {
    console.log(`Calling lead ${leadId}`);
    window.lms.showNotification(`Initiating call to lead #${leadId}`, 'info');
}

function emailLead(leadId) {
    console.log(`Emailing lead ${leadId}`);
    window.lms.showNotification(`Opening email for lead #${leadId}`, 'info');
}

function addNote(leadId) {
    console.log(`Adding note to lead ${leadId}`);
    window.lms.showNotification(`Note feature for lead #${leadId}`, 'info');
}

function setReminder(leadId) {
    console.log(`Setting reminder for lead ${leadId}`);
    window.lms.showNotification(`Reminder set for lead #${leadId}`, 'success');
}

function manageLead(leadId) {
    console.log(`Managing lead ${leadId}`);
    window.lms.openModal(leadId);
}

// Initialize the Lead Management System when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.lms = new LeadManagementSystem();
});

// Handle window resize for responsive design
window.addEventListener('resize', function() {
    // Add any responsive adjustments here
    console.log('Window resized');
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC key to close modal
    if (e.key === 'Escape') {
        if (document.getElementById('lead-modal').classList.contains('active')) {
            window.lms.closeModal();
        }
    }
    
    // Ctrl/Cmd + N to add new lead
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        window.lms.addNewLead();
    }
    
    // Number keys 1-4 for quick screen switching
    if (e.key >= '1' && e.key <= '4' && !e.ctrlKey && !e.altKey && !e.metaKey) {
        const screens = ['dashboard', 'lead-management', 'lead-listing', 'lead-details'];
        const screenIndex = parseInt(e.key) - 1;
        if (screens[screenIndex] && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
            window.lms.switchScreen(screens[screenIndex]);
        }
    }
});