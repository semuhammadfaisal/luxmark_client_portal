// Dummy client data
const clients = [
    {
        cnic: "16101-31127081",
        password: "awais081",
        name: "Awais Haider",
        phone: "0343-7496245",
        email: "awais.haider@email.com",
        address: "Vpo babuzai, Moh: Barth khel babuzai Teh: Katlang District:Mardan",
        emergencyContact: "+92-321-9876543 (Father)",
        memberSince: "Nov 2025",
        plotPrice: 3495000,
        downPayment: 690000,
        downPaymentAfterDiscount: 600000,
        downPaymentPaid: 600000,
        downPaymentInstallments: 3,
        downPaymentPaidInstallments: 3,
        quarterlyInstallment: 175000,
        quarterlyInstallments: 15,
        quarterlyPaidInstallments: 0,
        finalInstallment: 180000,
        downPaymentCompleted: true,
        lastPaymentDate: "11-Jan-2025",
        nextDueDate: "11-Feb-2025",
        registrationNo: "LUX-2024-001",
        agreementDate: "11-Nov-2024",
        legalStatus: "Verified",
        plotDetails: {
            plotNo: "LUX-001",
            size: "5 Marla",
            block: "Overseas Twelve",
            street: "Main Boulevard",
            project: "Faisal Town II",
            society: "Faisal Town II",
            facing: "Main Road",
            status: "Booked",
            possessionDate: "Dec 2025",
            agent: "Izma Akram",
            agentPhone: "+92 330 0788828"
        },
        paymentHistory: [
            { date: "11-Jan-2025", amount: 250000, method: "Online", receiptNo: "LUX-0125", status: "Cleared" },
            { date: "25-Dec-2024", amount: 250000, method: "Online", receiptNo: "LUX-1225", status: "Cleared" },
            { date: "11-Nov-2024", amount: 100000, method: "Online", receiptNo: "LUX-1124", status: "Cleared" }
        ],
        downPaymentSchedule: [
            { installment: 1, dueDate: "11-Nov-2024", amount: 100000, status: "paid" },
            { installment: 2, dueDate: "25-Dec-2024", amount: 250000, status: "paid" },
            { installment: 3, dueDate: "11-Jan-2025", amount: 250000, status: "paid" }
        ],
        quarterlySchedule: [
            { quarter: 1, dueDate: "11-Feb-2025", amount: 175000, status: "pending" },
            { quarter: 2, dueDate: "11-May-2025", amount: 175000, status: "pending" },
            { quarter: 3, dueDate: "11-Aug-2025", amount: 175000, status: "pending" },
            { quarter: 4, dueDate: "11-Nov-2025", amount: 175000, status: "pending" },
            { quarter: 5, dueDate: "11-Feb-2026", amount: 175000, status: "pending" },
            { quarter: 6, dueDate: "11-May-2026", amount: 175000, status: "pending" },
            { quarter: 7, dueDate: "11-Aug-2026", amount: 175000, status: "pending" },
            { quarter: 8, dueDate: "11-Nov-2026", amount: 175000, status: "pending" },
            { quarter: 9, dueDate: "11-Feb-2027", amount: 175000, status: "pending" },
            { quarter: 10, dueDate: "11-May-2027", amount: 175000, status: "pending" },
            { quarter: 11, dueDate: "11-Aug-2027", amount: 175000, status: "pending" },
            { quarter: 12, dueDate: "11-Nov-2027", amount: 175000, status: "pending" },
            { quarter: 13, dueDate: "11-Feb-2028", amount: 175000, status: "pending" },
            { quarter: 14, dueDate: "11-May-2028", amount: 175000, status: "pending" },
            { quarter: 15, dueDate: "11-Aug-2028", amount: 175000, status: "pending" },
            { quarter: "Final", dueDate: "11-Nov-2028", amount: 180000, status: "pending" }
        ]
    }
];

// Login functionality
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const cnic = document.getElementById('cnic').value.trim();
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('errorMessage');
        
        // Find matching client
        const client = clients.find(c => c.cnic === cnic && c.password === password);
        
        if (client) {
            // Store client data in localStorage
            localStorage.setItem('loggedInClient', JSON.stringify(client));
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        } else {
            // Show error message
            errorDiv.textContent = 'Invalid CNIC or Password. Please try again.';
            errorDiv.classList.remove('d-none');
        }
    });
}

// Dashboard functionality
function loadDashboard() {
    const clientData = localStorage.getItem('loggedInClient');
    
    if (!clientData) {
        window.location.href = 'index.html';
        return;
    }
    
    const client = JSON.parse(clientData);
    const downPaymentProgress = Math.round((client.downPaymentPaid / client.downPaymentAfterDiscount) * 100);
    
    // Set avatar with actual image and fallback
    const clientAvatar = document.getElementById('clientAvatar');
    if (clientAvatar) {
        const initials = client.name.split(' ').map(n => n[0]).join('');
        
        // Set error handler for fallback
        clientAvatar.onerror = function() {
            const svgData = `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="40" cy="40" r="40" fill="#004A8F"/>
<text x="40" y="50" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="24" font-weight="600">${initials}</text>
</svg>`;
            this.src = 'data:image/svg+xml;base64,' + btoa(svgData);
            this.onerror = null; // Prevent infinite loop
        };
        
        // Try to load the actual image
        clientAvatar.src = 'assets/images/clientimage_awais.jpg';
    }
    
    // Populate dashboard data
    const elements = {
        'clientName': client.name,
        'clientCnic': client.cnic,
        'clientAddress': client.address,
        'memberSince': client.memberSince,
        'paymentProgress': downPaymentProgress + '%',
        'totalInstallments': client.downPaymentInstallments,
        'paidInstallments': client.downPaymentPaidInstallments,
        'remainingInstallments': client.downPaymentInstallments - client.downPaymentPaidInstallments,
        'plotPrice': client.plotPrice.toLocaleString(),
        'downPayment': client.downPaymentAfterDiscount.toLocaleString(),
        'paidAmount': client.downPaymentPaid.toLocaleString(),
        'totalDownPayment': client.downPaymentAfterDiscount.toLocaleString(),
        'quarterlyAmount': client.quarterlyInstallment.toLocaleString(),
        'totalQuarters': client.quarterlyInstallments,
        'finalInstallment': client.finalInstallment.toLocaleString(),
        'lastPayment': client.lastPaymentDate,
        'nextDue': client.nextDueDate,
        'agentName': client.plotDetails.agent,
        'agentContact': client.plotDetails.agentPhone,
        'registrationNo': client.registrationNo,
        'agreementDate': client.agreementDate
    };
    
    Object.keys(elements).forEach(id => {
        const element = document.getElementById(id);
        if (element) element.textContent = elements[id];
    });
    
    // Progress bar
    const progressBar = document.getElementById('progressBar');
    if (progressBar) progressBar.style.width = downPaymentProgress + '%';
    
    // Down Payment Schedule
    const downPaymentDiv = document.getElementById('downPaymentSchedule');
    if (downPaymentDiv) {
        downPaymentDiv.innerHTML = '';
        client.downPaymentSchedule.forEach(payment => {
            const statusClass = payment.status === 'paid' ? 'paid' : 'pending';
            const badgeClass = payment.status === 'paid' ? 'bg-success' : 'bg-warning';
            const badgeText = payment.status === 'paid' ? 'Paid' : 'Pending';
            
            const item = `
                <div class="schedule-item ${statusClass}">
                    <div class="schedule-info">
                        <div class="schedule-title">Installment ${payment.installment}</div>
                        <div class="schedule-date">${payment.dueDate}</div>
                    </div>
                    <div class="schedule-amount">Rs. ${payment.amount.toLocaleString()}</div>
                    <span class="badge ${badgeClass}">${badgeText}</span>
                </div>
            `;
            downPaymentDiv.innerHTML += item;
        });
    }
    
    // Quarterly Schedule
    const quarterlyDiv = document.getElementById('quarterlySchedule');
    if (quarterlyDiv) {
        quarterlyDiv.innerHTML = '';
        const displayQuarters = [...client.quarterlySchedule.slice(0, 3), ...client.quarterlySchedule.slice(-3)];
        
        displayQuarters.forEach((payment, index) => {
            if (index === 3) {
                quarterlyDiv.innerHTML += '<div class="text-center my-3"><small class="text-muted">... and 10 more quarters ...</small></div>';
            }
            
            const item = `
                <div class="schedule-item awaiting">
                    <div class="schedule-info">
                        <div class="schedule-title">Quarter ${payment.quarter}</div>
                        <div class="schedule-date">${payment.dueDate}</div>
                    </div>
                    <div class="schedule-amount">Rs. ${payment.amount.toLocaleString()}</div>
                    <span class="badge bg-secondary">Awaiting</span>
                </div>
            `;
            quarterlyDiv.innerHTML += item;
        });
    }
    
    document.getElementById('dashboardContent').style.display = 'block';
}

// Logout functionality
function logout() {
    localStorage.removeItem('loggedInClient');
    window.location.href = 'index.html';
}