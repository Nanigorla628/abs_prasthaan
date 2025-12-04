// Function to run on page load
window.addEventListener('load', () => {
    const splashScreen = document.getElementById('splash-screen');
    const mainWrapper = document.getElementById('main-wrapper');

    // Initial setting for main content
    if (mainWrapper) {
        mainWrapper.style.opacity = '0';
    }
    
    const cinematicDuration = 3500; 

    // Handle splash screen fade-out and main content fade-in
    setTimeout(() => {
        if (splashScreen) {
            splashScreen.style.opacity = '0';
        }

        setTimeout(() => {
            if (splashScreen) {
                splashScreen.style.display = 'none';
            }
            if (mainWrapper) {
                mainWrapper.style.opacity = '1';
            }
        }, 500); // Duration for the opacity transition
        
    }, cinematicDuration); // Duration for the cinematic splash screen
});


// --- Core Data Structures ---

const allEvents = [
    { id: 1, name: "Human Resources", description: "HR Management Challenge", fee: 0, category: "Academic", degrees: ["BBA", "MBA"] },
    { id: 2, name: "Finance", description: "Financial Analysis Competition", fee: 0, category: "Academic", degrees: ["BBA", "MBA"] },
    { id: 3, name: "Business Analytics", description: "Data Analysis & Interpretation", fee: 0, category: "Academic", degrees: ["BBA", "MBA"] },
    { id: 4, name: "Communication", description: "Business Communication Skills", fee: 0, category: "Academic", degrees: ["BBA", "MBA"] },
    { id: 5, name: "Business Quiz", description: "General Business Knowledge", fee: 0, category: "Academic", degrees: ["BBA", "MBA"] },
    { id: 6, name: "Shark Tank", description: "Business Pitch Competition", fee: 0, category: "Academic", degrees: ["BBA", "MBA"] },
    { id: 7, name: "Stock Market (Paper Trading)", description: "Virtual Stock Trading", fee: 0, category: "Academic", degrees: ["BBA", "MBA"] },
    { id: 8, name: "Aptitude", description: "Quantitative & Logical Ability", fee: 0, category: "Academic", degrees: ["BBA", "MBA"] },
    { id: 9, name: "Young Manager", description: "Leadership & Management Simulation", fee: 0, category: "Academic", degrees: ["MBA"] }, // MBA specific
    { id: 10, name: "Case Study Presentation", description: "Advanced Strategy Solving", fee: 0, category: "Academic", degrees: ["MBA"] }, // MBA specific
    { id: 11, name: "Marketing Strategy", description: "Product Launch Challenge", fee: 0, category: "Academic", degrees: ["BBA", "MBA"] }, 
    { id: 12, name: "Topsy Turvy", description: "Case Study Reversal Challenge", fee: 0, category: "Academic", degrees: ["BBA"] }, // BBA specific

    { id: 13, name: "E-sports", description: "Gaming Tournament", fee: 0, category: "Non-Academic", degrees: ["BBA", "MBA"] },
    { id: 14, name: "Mr and Mrs Prasthaan", description: "Personality Contest", fee: 0, category: "Non-Academic", degrees: ["BBA", "MBA"] },
    { id: 15, name: "Treasure Hunt", description: "Campus-wide Treasure Hunt", fee: 0, category: "Non-Academic", degrees: ["BBA", "MBA"] },
    { id: 16, name: "Live Band Competition", description: "Music Band Performance", fee: 699, category: "Non-Academic", degrees: ["BBA", "MBA"] }, 
    { id: 17, name: "Spot Photography", description: "On-the-spot Photography Contest", fee: 0, category: "Non-Academic", degrees: ["BBA", "MBA"] },
    { id: 18, name: "Camp Fire", description: "Evening Campfire & Activities", fee: 0, category: "Non-Academic", degrees: ["BBA", "MBA"] }
];

const academicEvents = allEvents.filter(e => e.category === 'Academic');
const nonAcademicEvents = allEvents.filter(e => e.category === 'Non-Academic');

const bbaEvents = allEvents.filter(e => e.degrees.includes('BBA'));
const mbaEvents = allEvents.filter(e => e.degrees.includes('MBA'));


const statesUTs = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", 
    "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", 
    "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Ladakh", "Lakshadweep", "Puducherry"
];

const degreeSpecializations = {
    'BBA': {
        specializations: ['Honours', 'Digital Marketing', 'Business Analytics', 'Other'],
        description: 'BBA: A foundational course for future managers, focusing on core business administration principles.'
    },
    'MBA': {
        specializations: ['Finance', 'Marketing', 'HR', 'Other'],
        description: 'MBA: A postgraduate degree for advanced management skills, strategic thinking, and leadership development.'
    },
    'Other': {
        specializations: ['General Management', 'Technical', 'Arts/Science'],
        description: 'Other: For students pursuing degrees other than BBA or MBA who wish to participate.'
    }
};

const baseRegistrationFee = 300;
let selectedEvents = [];
let maxEvents = 25; 
let otpStore = {}; 

// --- Initial Setup Functions ---

document.addEventListener('DOMContentLoaded', function() {
    populateStatesUTs();
    
    // Attach event listeners for dynamic content
    const degreeSelect = document.getElementById('reg-degree');
    if (degreeSelect) {
        degreeSelect.addEventListener('change', updateSpecializations);
    }
    
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', showContent);
    }
    
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistrationSubmit);
    }
    
    // Setup initial tab (assuming 'academic-events' is the default)
    switchTab('academic-events', document.querySelector('.tab-btn[onclick*="academic-events"]'));
});

function populateStatesUTs() {
    const select = document.getElementById('reg-state');
    if (select) {
        statesUTs.forEach(state => {
            const option = document.createElement('option');
            option.value = state;
            option.textContent = state;
            select.appendChild(option);
        });
    }
}

function updateSpecializations() {
    const degreeSelect = document.getElementById('reg-degree');
    const specializationGroup = document.getElementById('specialization-group');
    const specializationSelect = document.getElementById('reg-specialization');
    const descElement = document.getElementById('degree-desc');
    const selectedDegree = degreeSelect.value;

    if (!specializationSelect || !descElement || !specializationGroup) return;

    specializationSelect.innerHTML = '<option value="">Select Specialization</option>';
    descElement.textContent = '';
    specializationGroup.style.display = 'none';

    if (selectedDegree && degreeSpecializations[selectedDegree]) {
        const data = degreeSpecializations[selectedDegree];
        data.specializations.forEach(spec => {
            const option = document.createElement('option');
            option.value = spec;
            option.textContent = spec;
            specializationSelect.appendChild(option);
        });
        descElement.textContent = data.description;
        specializationGroup.style.display = 'block';
    }
}

// --- Event/Fee Utility Functions ---

function getEventDisplayFee(event) {
     return event.fee > 0 ? event.fee : 0; 
}

function getEventActualFee(event) {
     return event.fee;
}

// --- Event Population Functions ---

function populateEvents(containerId, events) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Logic for the main category tabs (Academic/Non-Academic)
    if (containerId === 'academic-events' || containerId === 'non-academic-events') {
        populateIndividualList(containerId, events);
    } 
    // Logic for degree-specific tabs (BBA/MBA) which are split into Academic/Non-Academic
    else {
        const degreeEvents = events;
        
        const academicList = degreeEvents.filter(e => e.category === 'Academic');
        const nonAcademicList = degreeEvents.filter(e => e.category === 'Non-Academic');

        container.innerHTML = `
            <div class="category-card">
                <div class="category-header academic">
                    <i class="fas fa-graduation-cap"></i> Academic Events
                </div>
                <div class="events-list" id="${containerId}-academic-list"></div>
            </div>
            <div class="category-card">
                <div class="category-header non-academic">
                    <i class="fas fa-music"></i> Non-Academic Events
                </div>
                <div class="events-list" id="${containerId}-non-academic-list"></div>
            </div>
        `;

        populateIndividualList(`${containerId}-academic-list`, academicList);
        populateIndividualList(`${containerId}-non-academic-list`, nonAcademicList);
    }
}

function populateIndividualList(containerId, events) {
    const container = document.getElementById(containerId);
     if (!container) return;

     container.innerHTML = '';
    
    events.forEach(event => {
        const isSelected = selectedEvents.some(selected => selected.id === event.id);
        const isDisabled = selectedEvents.length >= maxEvents && !isSelected;
        
        const displayFee = getEventDisplayFee(event);

        const eventElement = document.createElement('div');
        eventElement.className = `event-item ${event.category === 'Academic' ? 'academic' : 'non-academic'} ${isDisabled ? 'disabled' : ''}`;
        eventElement.innerHTML = `
            <div class="event-info">
                <h4>${event.name}</h4>
                <p>${event.description}</p>
                <p><small><i class="fas fa-rupee-sign"></i> ${displayFee > 0 ? displayFee : 'Free Entry'}</small></p>
            </div>
            <button class="register-btn ${isSelected ? 'registered' : ''}" 
                    ${isDisabled ? 'disabled' : ''}
                    onclick="toggleEvent(${event.id})">
                ${isSelected ? '<i class="fas fa-check"></i> Registered' : 'Register'}
            </button>
        `;
        container.appendChild(eventElement);
    });
}

// --- Event Selection and Summary Functions ---

function toggleEvent(eventId) {
    const event = allEvents.find(e => e.id === eventId);
    
    const index = selectedEvents.findIndex(e => e.id === eventId);
    
    if (index === -1) {
        if (selectedEvents.length < maxEvents) {
            selectedEvents.push(event);
        } else {
            alert(`You can only register for a maximum of ${maxEvents} events.`);
            return;
        }
    } else {
        selectedEvents.splice(index, 1);
    }
    
    // Repopulate all possible event containers to update state
    populateEvents('academic-events', academicEvents);
    populateEvents('non-academic-events', nonAcademicEvents);
    
    // Re-populate degree-specific lists if they are the current tab
    const currentTab = document.querySelector('.tab-btn.active');
    if (currentTab) {
        if (currentTab.getAttribute('onclick').includes('bba-events')) {
             populateEvents('bba-event-list-container', bbaEvents);
        } else if (currentTab.getAttribute('onclick').includes('mba-events')) {
            populateEvents('mba-event-list-container', mbaEvents);
        }
    }

    updateSelectedEventsList();
    updateSummary();
}

function updateSelectedEventsList() {
    const selectedList = document.getElementById('selected-events-list');
    const selectedCount = document.getElementById('selected-count');
    
    if (!selectedList || !selectedCount) return;

    selectedCount.textContent = selectedEvents.length;
    
    if (selectedEvents.length === 0) {
        selectedList.innerHTML = `
            <div class="empty-selection">
                <p style="text-align: center; color: #777; padding: 20px;">
                    No events selected yet. Choose events from the lists above.
                </p>
            </div>
        `;
        return;
    }
    
    selectedList.innerHTML = '';
    
    selectedEvents.forEach(event => {
        const displayFee = getEventDisplayFee(event);
        const eventCard = document.createElement('div');
        eventCard.className = 'selected-event-card';
        eventCard.innerHTML = `
            <div>
                <h4>${event.name}</h4>
                <p><small>${event.description}</small></p>
                <p><small>${displayFee > 0 ? `Fee: ₹${displayFee}` : 'Free Entry'}</small></p>
            </div>
            <button class="remove-btn" onclick="toggleEvent(${event.id})">
                <i class="fas fa-times"></i>
            </button>
        `;
        selectedList.appendChild(eventCard);
    });
}

function updateSummary() {
    const academicCount = selectedEvents.filter(e => e.category === 'Academic').length;
    const nonAcademicCount = selectedEvents.filter(e => e.category === 'Non-Academic').length;
    const totalCount = selectedEvents.length;
    const slotsLeft = maxEvents - totalCount;
    
    const academicCountElement = document.getElementById('academic-count');
    const nonAcademicCountElement = document.getElementById('non-academic-count');
    const totalCountElement = document.getElementById('total-count');
    const slotsLeftElement = document.getElementById('slots-left');

    if (academicCountElement) academicCountElement.textContent = academicCount;
    if (nonAcademicCountElement) nonAcademicCountElement.textContent = nonAcademicCount;
    if (totalCountElement) totalCountElement.textContent = totalCount;
    if (slotsLeftElement) slotsLeftElement.textContent = slotsLeft;
    
    let totalFee = baseRegistrationFee; 
    
    if (selectedEvents.length > 0) {
        totalFee = baseRegistrationFee + selectedEvents.reduce((sum, event) => {
            return sum + getEventActualFee(event);
        }, 0);
    }

    const totalAmountElement = document.getElementById('total-amount');
    if (totalAmountElement) {
        totalAmountElement.textContent = `₹${totalFee}`;
    }
}

// --- Action Button Functions ---

function saveSelection() {
    if (selectedEvents.length === 0) {
        alert('Please select at least one event before saving.');
        return;
    }
    
    localStorage.setItem('prasthaan2026_selectedEvents', JSON.stringify(selectedEvents));
    alert('Your selection has been saved successfully! You can come back later to modify or submit.');
}

function submitRegistration() {
    if (selectedEvents.length === 0) {
        alert('Please select at least one event before submitting.');
        return;
    }
    
    const totalAmountElement = document.getElementById('total-amount');
    const totalFeeText = totalAmountElement ? totalAmountElement.textContent : 'a calculated amount';

    if (confirm(`You are about to submit registration for ${selectedEvents.length} event(s). The total fee is ${totalFeeText}. Proceed to payment?`)) {
        
        alert('Registration submission successful! Proceed to the Payment tab for final payment.');
        
        // Switch to payment tab
        switchTab('payment', document.querySelector('.nav-tabs button[onclick*="payment"]'));
    }
}

function switchTab(tabName, element) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const targetTab = document.getElementById(`${tabName}-tab`);
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    if (element) {
         element.classList.add('active');
    }

    // Re-populate event lists when switching to BBA or MBA tabs
    if (tabName === 'bba-events') {
        populateEvents('bba-event-list-container', bbaEvents);
    } else if (tabName === 'mba-events') {
        populateEvents('mba-event-list-container', mbaEvents);
    } else if (tabName === 'academic-events') {
        populateEvents('academic-events', academicEvents);
    } else if (tabName === 'non-academic-events') {
        populateEvents('non-academic-events', nonAcademicEvents);
    }
}

// --- Payment Modal Functions ---

function openPaymentModal() {
     const modal = document.getElementById('payment-modal');
     if(modal) modal.style.display = 'flex';
}

function closePaymentModal() {
    const modal = document.getElementById('payment-modal');
    if(modal) modal.style.display = 'none';
}

function processPayment() {
    const transactionIdInput = document.getElementById('transaction-id');
    const transactionId = transactionIdInput ? transactionIdInput.value : '';
    
    if (!transactionId) {
        alert('Please enter your transaction ID if you have already paid, or proceed with the payment using the provided QR.');
        return;
    }
    
    alert(`Payment processed successfully! Transaction ID: ${transactionId}\nYour registration is now complete.`);
    closePaymentModal();
    
    if (transactionIdInput) transactionIdInput.value = '';
}

// --- Login/Dashboard Functions ---

function showContent(e) {
    if (e) e.preventDefault(); 
    
    const usernameInput = document.getElementById('username');
    const username = usernameInput ? usernameInput.value : '';
    
    if (!username) {
        alert('Please enter a username.');
        return;
    }

    const displayNameElement = document.getElementById('user-display-name');
    const regIdElement = document.getElementById('user-reg-id');
    const loginSection = document.getElementById('login-section');
    const mainContentArea = document.getElementById('main-content-area');

    if (displayNameElement) displayNameElement.textContent = username;
    if (regIdElement) regIdElement.textContent = `PRS2026${Math.floor(Math.random() * 999).toString().padStart(3, '0')}`;
    
    const savedEvents = localStorage.getItem('prasthaan2026_selectedEvents');
    if (savedEvents) {
        selectedEvents = JSON.parse(savedEvents);
    } else {
         selectedEvents = [];
    }
    
    // Populate dashboard lists
    populateEvents('academic-events', academicEvents);
    populateEvents('non-academic-events', nonAcademicEvents);
    updateSelectedEventsList();
    updateSummary();
    
    if (loginSection) loginSection.style.display = 'none';
    if (mainContentArea) mainContentArea.style.display = 'block';

    alert('Access Granted! Welcome to Prasthaan 2026 Registration Dashboard.');
}

// --- Registration Modal Functions ---

function openRegistrationModal(e) {
    e.preventDefault();
    const modal = document.getElementById('registration-modal');
    if(modal) modal.style.display = 'flex';
}

function closeRegistrationModal() {
    const modal = document.getElementById('registration-modal');
    const errorMsg = document.getElementById('reg-error-msg');

    if(modal) modal.style.display = 'none';
    if(errorMsg) errorMsg.style.display = 'none';
}

function handleRegistrationSubmit(e) {
    e.preventDefault(); 
    
    const mobileInput = document.getElementById('reg-mobile');
    const emailInput = document.getElementById('reg-email');
    const passwordInput = document.getElementById('reg-password');
    const errorMsg = document.getElementById('reg-error-msg');

    const mobile = mobileInput ? mobileInput.value : '';
    const email = emailInput ? emailInput.value : '';
    const password = passwordInput ? passwordInput.value : '';
    
    if (!errorMsg) return;

    if (mobile.length !== 10 || isNaN(mobile)) {
        errorMsg.textContent = 'Please enter a valid 10-digit mobile number.';
        errorMsg.style.display = 'block';
        return;
    }

    if (password.length < 6) {
        errorMsg.textContent = 'Password must be at least 6 characters long.';
        errorMsg.style.display = 'block';
        return;
    }

    errorMsg.style.display = 'none';
    
    // 1. Collect all form data into a JavaScript object
    const formData = {
        fullName: document.getElementById('reg-name').value, 
        mobile: document.getElementById('reg-mobile').value,
        email: document.getElementById('reg-email').value,
        password: document.getElementById('reg-password').value,
        state: document.getElementById('reg-state').value,
        city: document.getElementById('reg-city').value,
        degree: document.getElementById('reg-degree').value,
        specialization: document.getElementById('reg-specialization').value 
    };

    // --- Simulated Registration and Server Communication ---
    
    // This is where you would send the data to a server. 
    // Since there's no server here, we'll simulate the successful client-side action
    
    const serverEndpoint = '/save_registration';
    
    fetch(serverEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        // Assume non-200 status for simulation if response.ok is false
        if (!response.ok) {
             throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        // Server success response simulation
        // The data.status and data.message would come from the actual server
        console.log('Server Response:', data);
        
        // This part runs after successful communication with the server
        alert('✅ Registration successful and data saved! Redirecting to login.');
        
        closeRegistrationModal();
        if (document.getElementById('username')) document.getElementById('username').value = mobile; 
        if (document.getElementById('password')) document.getElementById('password').value = password; 
    })
    .catch((error) => {
        console.error('Error submitting form:', error);
        
        // Fallback or full simulation if fetch fails (e.g., no server running)
        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
             console.warn('Network or server error detected. Proceeding with client-side simulation.');
             
             alert(`Registration successful for ${email} (Simulated)! Your Registration ID is a combination of your mobile number and email. Base fee of ₹${baseRegistrationFee} due. Redirecting to login.`);
            
             closeRegistrationModal();
             if (document.getElementById('username')) document.getElementById('username').value = mobile; 
             if (document.getElementById('password')) document.getElementById('password').value = password;
        } else {
             alert('❌ Registration failed: ' + error.message);
        }
    });
    // --- End of Simulation/Server Communication ---
}


// --- Forget Password Modal Functions ---

function openForgetPasswordModal(e) {
    e.preventDefault();
    const modal = document.getElementById('forget-password-modal');
    if(modal) modal.style.display = 'flex';
}

function closeForgetPasswordModal() {
    const modal = document.getElementById('forget-password-modal');
    if(modal) modal.style.display = 'none';

    // Reset UI elements inside the modal
    const otpGroup = document.getElementById('otp-group');
    const verifyButton = document.getElementById('verify-button');
    const otpSuccessMsg = document.getElementById('otp-success-msg');
    const otpErrorMsg = document.getElementById('otp-error-msg');
    const fpOtpInput = document.getElementById('fp-otp');
    const fpNewPasswordInput = document.getElementById('fp-new-password');
    const fpMobileInput = document.getElementById('fp-mobile');

    if (otpGroup) otpGroup.style.display = 'none';
    if (verifyButton) verifyButton.style.display = 'none';
    if (otpSuccessMsg) otpSuccessMsg.style.display = 'none';
    if (otpErrorMsg) otpErrorMsg.style.display = 'none';
    if (fpOtpInput) fpOtpInput.value = '';
    if (fpNewPasswordInput) fpNewPasswordInput.value = '';
    if (fpMobileInput) fpMobileInput.value = '';
}

function generateUniqueOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function sendOtp(e) {
    e.preventDefault();
    const mobileInput = document.getElementById('fp-mobile');
    const mobile = mobileInput ? mobileInput.value : '';
    
    const otpGroup = document.getElementById('otp-group');
    const verifyButton = document.getElementById('verify-button');
    const fpOtpInput = document.getElementById('fp-otp');
    const fpNewPasswordInput = document.getElementById('fp-new-password');
    const otpErrorMsg = document.getElementById('otp-error-msg');
    const otpSuccessMsg = document.getElementById('otp-success-msg');

    if (otpGroup) otpGroup.style.display = 'none';
    if (verifyButton) verifyButton.style.display = 'none';
    if (fpOtpInput) fpOtpInput.value = '';
    if (fpNewPasswordInput) fpNewPasswordInput.value = '';

    if (mobile.length !== 10 || isNaN(mobile)) {
        if (otpErrorMsg) {
            otpErrorMsg.textContent = 'Please enter a valid 10-digit mobile number.';
            otpErrorMsg.style.display = 'block';
        }
        if (otpSuccessMsg) otpSuccessMsg.style.display = 'none';
        return;
    }
    
    const uniqueOTP = generateUniqueOTP();
    otpStore[mobile] = uniqueOTP; 

    if (otpErrorMsg) otpErrorMsg.style.display = 'none';
    if (otpSuccessMsg) {
        otpSuccessMsg.innerHTML = `
            A **unique 6-digit OTP** has been sent to your registered mobile number: **${mobile}**. <br>
            <i class="fas fa-exclamation-triangle"></i> **(Simulated OTP: ${uniqueOTP})** Do not share it.
        `;
        otpSuccessMsg.style.display = 'block';
    }
    
    setTimeout(() => {
        if (otpGroup) otpGroup.style.display = 'block';
        if (verifyButton) verifyButton.style.display = 'block';
    }, 500); 
}

function verifyOtp(e) {
    e.preventDefault();
    const mobileInput = document.getElementById('fp-mobile');
    const enteredOtpInput = document.getElementById('fp-otp');
    const newPasswordInput = document.getElementById('fp-new-password');
    const otpErrorMsg = document.getElementById('otp-error-msg');
    const otpSuccessMsg = document.getElementById('otp-success-msg');

    const mobile = mobileInput ? mobileInput.value : '';
    const enteredOtp = enteredOtpInput ? enteredOtpInput.value : '';
    const newPassword = newPasswordInput ? newPasswordInput.value : '';
    
    if (otpErrorMsg) otpErrorMsg.style.display = 'none';
    if (otpSuccessMsg) otpSuccessMsg.style.display = 'none';

    const storedOtp = otpStore[mobile];

    if (!storedOtp) {
        if (otpErrorMsg) {
            otpErrorMsg.textContent = 'No OTP request found. Please click "Send OTP" again.';
            otpErrorMsg.style.display = 'block';
        }
        return;
    }

    if (enteredOtp !== storedOtp) {
        if (otpErrorMsg) {
            otpErrorMsg.textContent = 'Invalid OTP entered. Please check your mobile number and the OTP received.';
            otpErrorMsg.style.display = 'block';
        }
        return;
    }
    
    if (newPassword.length < 6) {
        if (otpErrorMsg) {
            otpErrorMsg.textContent = 'New Password must be at least 6 characters long.';
            otpErrorMsg.style.display = 'block';
        }
        return;
    }

    alert('Password reset successful! You can now log in with your new password.');
    
    delete otpStore[mobile]; 

    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    if (usernameInput) usernameInput.value = mobile;
    if (passwordInput) passwordInput.value = newPassword; 
    
    closeForgetPasswordModal();
}

// --- Global Click Handler for Modals ---

window.onclick = function(event) {
    const paymentModal = document.getElementById('payment-modal');
    const regModal = document.getElementById('registration-modal');
    const fpModal = document.getElementById('forget-password-modal');

    if (event.target === paymentModal) {
        closePaymentModal();
    } else if (event.target === regModal) {
        closeRegistrationModal();
    } else if (event.target === fpModal) {
        closeForgetPasswordModal();
    }
}