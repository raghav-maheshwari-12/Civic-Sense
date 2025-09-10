// --- User Authentication and State Management ---
// Simulated user data and state
let currentUser = null;

// Mock data for complaints. In a real application, this would come from a backend API.
const mockComplaints = [
    { id: 'C1001', category: 'Garbage Dump', description: 'Large pile of garbage near the park entrance.', postedBy: 'John Doe', status: 'Pending' },
    { id: 'C1002', category: 'Pothole on Road', description: 'Deep pothole on Main Street near the traffic signal.', postedBy: 'Jane Smith', status: 'In Progress' },
    { id: 'C1003', category: 'Streetlight not working', description: 'Streetlight at the corner of Elm and Oak is out.', postedBy: 'Peter Jones', status: 'Resolved' },
    { id: 'C1004', category: 'Stagnant Water on Road/Open Area', description: 'Stagnant water in an open area causing mosquito issues.', postedBy: 'Mary Johnson', status: 'Pending' },
];

// Department mapping based on complaint category
const departmentMapping = {
    'Blockage in Public Toilet': 'Sanitation Department',
    'Uncleaning Public Toilet': 'Sanitation Department',
    'Yellow Spot (Public Urination Spot)': 'Sanitation Department',
    'Improper Disposal of Fecal Waste/Septage': 'Sanitation Department',
    'Open Manholes or Drains': 'Roads & Public Works',
    'Unsafe Manhole Entry': 'Roads & Public Works',
    'Removal of Debris/Construction Material': 'Roads & Public Works',
    'Removal of Dead Animals': 'Sanitation Department',
    'Stagnant Water on Road/Open Area': 'Water & Drainage',
    'Overflow of Septic Tanks': 'Water & Drainage',
    'No Electricity in Public Toilet': 'Electricity Board',
    'No Water Supply in Public Toilet': 'Water & Drainage',
    'Cleanliness Target Unit (Dirty Spot)': 'Sanitation Department',
    'Garbage Dump': 'Municipal Department',
    'Garbage Vehicle Not Arrived': 'Municipal Department',
    'Burning of Garbage in Open Space': 'Municipal Department',
    'Sweeping Not Done': 'Sanitation Department',
    'Dustbins Not Cleaned': 'Sanitation Department',
    'Open Defecation': 'Sanitation Department',
    'Overflow of Sewerage or Storm Water': 'Water & Drainage',
};

// --- Page and Content Rendering ---
function showSection(targetId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(targetId).classList.remove('hidden');

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active-link');
    });

    const activeLink = document.querySelector(`.nav-link[data-target="${targetId}"]`);
    if (activeLink) {
        activeLink.classList.add('active-link');
    }

    // Special rendering for admin dashboard
    if (targetId === 'admin-dashboard') {
        renderComplaintsList();
    }
}

function renderProfile() {
    if (currentUser) {
        document.getElementById('profile-name').textContent = currentUser.name;
        document.getElementById('profile-email').textContent = currentUser.email;

        // Show/hide admin link based on role
        if (currentUser.role === 'admin') {
            document.getElementById('admin-link').classList.remove('hidden');
        } else {
            document.getElementById('admin-link').classList.add('hidden');
        }
    }
}

function login(email, password) {
    // Simulated login logic
    if (email === 'admin@mycity.com' && password === 'admin') {
        currentUser = { name: 'Admin User', email: 'admin@mycity.com', role: 'admin' };
    } else {
        currentUser = { name: 'New Citizen', email: email, role: 'user' };
    }
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Switch to dashboard view
    document.getElementById('login-signup').classList.add('hidden');
    document.getElementById('main-dashboard').classList.remove('hidden');
    showSection('home');
    renderProfile();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    // Switch back to login view
    document.getElementById('login-signup').classList.remove('hidden');
    document.getElementById('main-dashboard').classList.add('hidden');
}

// --- Admin Dashboard Functions ---
function renderComplaintsList() {
    const complaintsListBody = document.getElementById('complaints-list');
    complaintsListBody.innerHTML = ''; // Clear existing list
    
    mockComplaints.forEach(complaint => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${complaint.id}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${complaint.category}</td>
            <td class="px-6 py-4 text-sm text-gray-500">${complaint.description}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${complaint.postedBy}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(complaint.status)}">
                    ${complaint.status}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div class="relative inline-block text-left">
                    <button type="button" class="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none" onclick="toggleDropdown(this)">
                        Take Action
                        <svg class="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                        </svg>
                    </button>
                    <div class="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 hidden z-10">
                        <div class="py-1">
                            <a href="#" class="take-action-btn text-gray-700 block px-4 py-2 text-sm" onclick="assignDepartment('${complaint.id}', '${complaint.category}', event)">Assign to Department</a>
                        </div>
                        <div class="py-1">
                            <a href="#" class="take-action-btn text-green-700 block px-4 py-2 text-sm" onclick="changeStatus('${complaint.id}', 'Resolved', event)">Mark as Resolved</a>
                        </div>
                    </div>
                </div>
            </td>
        `;
        complaintsListBody.appendChild(row);
    });
}

function getStatusClass(status) {
    switch (status) {
        case 'Pending':
            return 'bg-yellow-100 text-yellow-800';
        case 'In Progress':
            return 'bg-blue-100 text-blue-800';
        case 'Resolved':
            return 'bg-green-100 text-green-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
}

function toggleDropdown(button) {
    const dropdown = button.nextElementSibling;
    dropdown.classList.toggle('hidden');
}

function assignDepartment(complaintId, category, event) {
    event.preventDefault();
    event.stopPropagation();
    const departmentName = departmentMapping[category] || 'General Department';
    alert(`Admin is assigning complaint ID: ${complaintId} (Category: ${category}) to the ${departmentName}.`);
    console.log(`Complaint ${complaintId} assigned to department: ${departmentName}`);
    
    event.target.closest('.relative').querySelector('.origin-top-right').classList.add('hidden');
    
    const adminActivityList = document.getElementById('admin-activity-list');
    const newActivity = document.createElement('li');
    newActivity.className = 'p-4 bg-gray-50 rounded-lg';
    newActivity.textContent = `Admin assigned complaint ID: ${complaintId} to ${departmentName}.`;
    adminActivityList.prepend(newActivity);
}

function changeStatus(complaintId, newStatus, event) {
    event.preventDefault();
    event.stopPropagation();
    alert(`Admin is marking complaint ID: ${complaintId} as ${newStatus}.`);
    console.log(`Complaint ${complaintId} status changed to: ${newStatus}`);

    event.target.closest('.relative').querySelector('.origin-top-right').classList.add('hidden');

    const adminActivityList = document.getElementById('admin-activity-list');
    const newActivity = document.createElement('li');
    newActivity.className = 'p-4 bg-gray-50 rounded-lg';
    newActivity.textContent = `Admin marked complaint ID: ${complaintId} as ${newStatus}.`;
    adminActivityList.prepend(newActivity);
}

// --- Event Listeners and Initial Load ---
document.addEventListener('DOMContentLoaded', () => {
    // Check for a logged-in user on load
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        document.getElementById('login-signup').classList.add('hidden');
        document.getElementById('main-dashboard').classList.remove('hidden');
        showSection('home');
        renderProfile();
    }

    // Handle Login/Sign-up form submission
    document.getElementById('auth-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        login(email, password);
    });

    // Handle Signup button click
    document.getElementById('signup-btn').addEventListener('click', () => {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        if (email && password) {
            login(email, password);
            alert('Sign up successful! You are now logged in.');
        } else {
            alert('Please enter an email and password to sign up.');
        }
    });

    // Handle Logout button click
    document.getElementById('logout-btn').addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    // Handle navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.currentTarget.dataset.target;
            showSection(target);
        });
    });

    // Handle "Post a Complaint" button click
    document.getElementById('post-complaint-btn').addEventListener('click', () => {
        showSection('post-a-complaint');
    });

    // Handle complaint form submission
    document.getElementById('complaint-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const category = document.getElementById('category').value;
        const description = document.getElementById('description').value;
        
        const department = departmentMapping[category] || 'General Department';
        
        alert(`Complaint posted successfully!
        Category: ${category}
        Description: ${description}
        Assigned to: ${department}`);
        
        // Reset the form
        e.target.reset();
        showSection('home');
    });

    // Close dropdowns if clicked outside
    window.addEventListener('click', function(e) {
        const dropdowns = document.querySelectorAll('.origin-top-right');
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(e.target) && !e.target.matches('.inline-flex')) {
                dropdown.classList.add('hidden');
            }
        });
    });
});