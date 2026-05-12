// Initialize Lucide icons
lucide.createIcons();

// Data Store
let trucks = [
    { id: 'T-001', bodyNo: 'BN-102', usedBy: 'Andi Wijaya', stnk: '2027-10-12', plate: 'B 1234 ABC', trips: 142, fuel: 850 },
    { id: 'T-002', bodyNo: 'BN-105', usedBy: 'Budi Santoso', stnk: '2026-05-20', plate: 'B 5678 XYZ', trips: 98, fuel: 620 },
    { id: 'T-003', bodyNo: 'BN-110', usedBy: 'Siti Aminah', stnk: '2028-01-15', plate: 'B 9012 DEF', trips: 215, fuel: 1240 }
];

let drivers = [
    { name: 'Andi Wijaya', status: 'On Trip', type: 'Organic', truck: 'T-001', address: 'Jl. Merdeka No. 10, Jakarta', phone: '0812-3456-7890', license: '2028-05-15', koperasi: '', lastCheckpoint: 'Checkpoint Alpha - 14:20 PM' },
    { name: 'Budi Santoso', status: 'On Trip', type: 'Koperasi', truck: 'T-002', address: 'Jl. Sudirman No. 45, Bandung', phone: '0811-9876-5432', license: '2027-11-20', koperasi: 'Koperasi Maju Jaya', lastCheckpoint: 'Main Port Gate - 15:05 PM' },
    { name: 'Siti Aminah', status: 'Idle', type: 'Organic', truck: 'T-003', address: 'Jl. Thamrin No. 88, Surabaya', phone: '0813-1122-3344', license: '2026-09-10', koperasi: '', lastCheckpoint: 'Garage - 08:00 AM' }
];
let products = [
    { id: 'P-001', name: 'Coal A', type: 'High Quality', rom: 'ROM North' },
    { id: 'P-002', name: 'Coal B', type: 'Low Quality', rom: 'ROM East' }
];

let roms = ['ROM North', 'ROM East', 'ROM South'];

const koperasis = ['Koperasi Maju Jaya', 'Koperasi Sejahtera', 'Koperasi Berkah'];

let weighbridges = [
    { id: 'WB-01', name: 'Main Gate Weighbridge', type: 'Both', daily: 45, monthly: 1240 },
    { id: 'WB-02', name: 'Inbound Scale A', type: 'In', daily: 28, monthly: 850 },
    { id: 'WB-03', name: 'Outbound Scale B', type: 'Out', daily: 17, monthly: 390 }
];

let checkpoints = [
    { id: 'CP-01', name: 'Entry Point Alpha', coords: '-6.2000, 106.8166' },
    { id: 'CP-02', name: 'Junction Beta', coords: '-6.2100, 106.8200' },
    { id: 'CP-03', name: 'Exit Gate Gamma', coords: '-6.2200, 106.8300' }
];
const views = {
    hauling: `
        <div class="view-animate">
            <h1 style="margin-bottom: 1.5rem;">Hauling Dashboard</h1>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-header">
                        <span>Total Trips</span>
                        <i data-lucide="trending-up" class="trend-up"></i>
                    </div>
                    <div class="stat-value">1,284</div>
                    <div class="stat-trend trend-up">
                        <i data-lucide="arrow-up-right" style="width:14px"></i> 12% vs last month
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-header">
                        <span>Fuel Consumption</span>
                        <i data-lucide="fuel" style="color: var(--accent-secondary)"></i>
                    </div>
                    <div class="stat-value">4,520 L</div>
                    <div class="stat-trend trend-down">
                        <i data-lucide="arrow-down-right" style="width:14px"></i> 3.4% vs last month
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-header">
                        <span>Active Fleet</span>
                        <i data-lucide="truck" style="color: var(--accent-tertiary)"></i>
                    </div>
                    <div class="stat-value">42/48</div>
                    <div class="stat-trend" style="color: var(--text-secondary)">87.5% Efficiency</div>
                </div>
                <div class="stat-card">
                    <div class="stat-header">
                        <span>Revenue</span>
                        <i data-lucide="dollar-sign" style="color: var(--accent-primary)"></i>
                    </div>
                    <div class="stat-value">$124.5k</div>
                    <div class="stat-trend trend-up">
                        <i data-lucide="arrow-up-right" style="width:14px"></i> 8.2% vs last month
                    </div>
                </div>
            </div>

            <div class="table-container">
                <div class="table-header">
                    <h3>Recent Shipments</h3>
                    <button class="icon-btn" style="padding: 6px 12px; font-size: 0.8rem;">View All</button>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Shipment ID</th>
                            <th>Driver</th>
                            <th>Port Origin</th>
                            <th>Status</th>
                            <th>ETA</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>#SH-9021</td>
                            <td>Budi Santoso</td>
                            <td>Tanjung Priok</td>
                            <td><span class="badge badge-success">In Transit</span></td>
                            <td>14:30 PM</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `,
    'hauling-trucks': () => `
        <div class="view-animate">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Trucks Management</h1>
                <button class="btn btn-success btn-sm" onclick="openAddTruckModal()">
                    <i data-lucide="plus" style="width: 14px;"></i> Add Truck
                </button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Truck ID</th>
                            <th>Body Number</th>
                            <th>Currently Used By</th>
                            <th class="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${trucks.map(truck => `
                            <tr>
                                <td>${truck.id}</td>
                                <td>${truck.bodyNo}</td>
                                <td>${truck.usedBy}</td>
                                <td>
                                    <div class="actions-cell">
                                        <button class="icon-btn" title="View" onclick="viewTruck('${truck.id}')"><i data-lucide="eye" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Edit" onclick="editTruck('${truck.id}')"><i data-lucide="edit-3" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Delete" onclick="deleteTruck('${truck.id}')" style="color: #f85149;"><i data-lucide="trash-2" style="width: 14px;"></i></button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `,
    'hauling-driver': () => `
        <div class="view-animate">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Drivers Directory</h1>
                <button class="btn btn-success btn-sm" onclick="openAddDriverModal()">
                    <i data-lucide="plus" style="width: 14px;"></i> Add Driver
                </button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Driver Name</th>
                            <th>Status</th>
                            <th>Type</th>
                            <th>Current Truck</th>
                            <th class="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${drivers.map(driver => `
                            <tr>
                                <td>${driver.name}</td>
                                <td><span class="badge ${driver.status === 'On Trip' ? 'badge-success' : 'badge-warning'}">${driver.status}</span></td>
                                <td>${driver.type}</td>
                                <td>${driver.truck || 'None'}</td>
                                <td>
                                    <div class="actions-cell">
                                        <button class="icon-btn" title="View" onclick="viewDriver('${driver.name}')"><i data-lucide="eye" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Edit" onclick="editDriver('${driver.name}')"><i data-lucide="edit-3" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Delete" onclick="deleteDriver('${driver.name}')" style="color: #f85149;"><i data-lucide="trash-2" style="width: 14px;"></i></button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `,
    'hauling-product': () => `
        <div class="view-animate">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Product Catalog</h1>
                <button class="btn btn-success btn-sm" onclick="openAddProductModal()">
                    <i data-lucide="plus" style="width: 14px;"></i> Add Product
                </button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Product ID</th>
                            <th>Name</th>
                            <th>Type</th>
                            <th>ROM Origin</th>
                            <th class="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${products.map(product => `
                            <tr>
                                <td>${product.id}</td>
                                <td>${product.name}</td>
                                <td><span class="badge ${product.type === 'High Quality' ? 'badge-success' : 'badge-warning'}">${product.type}</span></td>
                                <td>${product.rom}</td>
                                <td>
                                    <div class="actions-cell">
                                        <button class="icon-btn" title="QR Code" onclick="printQRCode('${product.id}')"><i data-lucide="qr-code" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="View" onclick="viewProduct('${product.id}')"><i data-lucide="eye" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Edit" onclick="editProduct('${product.id}')"><i data-lucide="edit-3" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Delete" onclick="deleteProduct('${product.id}')" style="color: #f85149;"><i data-lucide="trash-2" style="width: 14px;"></i></button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `,
    'port-weighbridge': () => `
        <div class="view-animate">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Weighbridge Management</h1>
                <button class="btn btn-success btn-sm" onclick="openAddWeighbridgeModal()">
                    <i data-lucide="plus" style="width: 14px;"></i> Add Weighbridge
                </button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Today's Count</th>
                            <th class="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${weighbridges.map(wb => `
                            <tr>
                                <td>${wb.id}</td>
                                <td>${wb.name}</td>
                                <td><span class="badge ${wb.type === 'Both' ? 'badge-success' : (wb.type === 'In' ? 'badge-primary' : 'badge-warning')}">${wb.type}</span></td>
                                <td>${wb.daily} trips</td>
                                <td>
                                    <div class="actions-cell">
                                        <button class="icon-btn" title="View Stats" onclick="viewWeighbridge('${wb.id}')"><i data-lucide="bar-chart-2" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Edit" onclick="editWeighbridge('${wb.id}')"><i data-lucide="edit-3" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Delete" onclick="deleteWeighbridge('${wb.id}')" style="color: #f85149;"><i data-lucide="trash-2" style="width: 14px;"></i></button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `,
    'port-checkpoint': () => `
        <div class="view-animate">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Checkpoint Registry</h1>
                <button class="btn btn-success btn-sm" onclick="openAddCheckpointModal()">
                    <i data-lucide="plus" style="width: 14px;"></i> Add Checkpoint
                </button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Coordinates</th>
                            <th class="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${checkpoints.map(cp => `
                            <tr>
                                <td>${cp.id}</td>
                                <td>${cp.name}</td>
                                <td><code style="font-size: 0.8rem; background: var(--bg-primary); padding: 2px 6px; border-radius: 4px;">${cp.coords}</code></td>
                                <td>
                                    <div class="actions-cell">
                                        <button class="icon-btn" title="QR Code" onclick="printCheckpointQR('${cp.id}')"><i data-lucide="qr-code" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Edit" onclick="editCheckpoint('${cp.id}')"><i data-lucide="edit-3" style="width: 14px;"></i></button>
                                        <button class="icon-btn" title="Delete" onclick="deleteCheckpoint('${cp.id}')" style="color: #f85149;"><i data-lucide="trash-2" style="width: 14px;"></i></button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `,
    management: `
        <div class="view-animate">
            <h1>Fleet & Personnel Management</h1>
            <p style="color: var(--text-secondary); margin-top: 1rem;">Manage drivers, trucks, and equipment maintenance schedules.</p>
            <div style="display: flex; gap: 20px; margin-top: 2rem;">
                <div class="stat-card" style="flex: 1">
                    <h3>Drivers</h3>
                    <p style="font-size: 1.5rem; font-weight: 700; margin-top: 10px;">156 Total</p>
                </div>
                <div class="stat-card" style="flex: 1">
                    <h3>Trucks</h3>
                    <p style="font-size: 1.5rem; font-weight: 700; margin-top: 10px;">48 Total</p>
                </div>
            </div>
        </div>
    `,
    settings: `
        <div class="view-animate">
            <h1>System Settings</h1>
            <div class="stat-card" style="margin-top: 2rem; max-width: 600px;">
                <div style="display: flex; flex-direction: column; gap: 20px;">
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-size: 0.9rem;">Company Name</label>
                        <input type="text" value="HaulFlow Logistics" style="background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary); padding: 10px; border-radius: 8px; width: 100%;">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-size: 0.9rem;">Currency</label>
                        <select style="background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary); padding: 10px; border-radius: 8px; width: 100%;">
                            <option>USD ($)</option>
                            <option>IDR (Rp)</option>
                        </select>
                    </div>
                    <button class="badge-success" style="border: none; padding: 12px; cursor: pointer; border-radius: 8px; font-weight: 600;">Save Changes</button>
                </div>
            </div>
        </div>
    `
};

// State Manager
const state = {
    currentView: 'hauling'
};

// Elements
const viewContent = document.getElementById('view-content');
const navItems = document.querySelectorAll('.nav-item');
const subNavItems = document.querySelectorAll('.sub-nav-item');

// Function to Switch View
function switchView(viewName) {
    state.currentView = viewName;
    
    // Update Sidebar UI for Main Nav
    navItems.forEach(item => {
        const itemRootView = item.getAttribute('data-view');
        if (viewName.startsWith(itemRootView)) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
            // Close other sub-menus when switching to a different main section
            const subMenu = item.nextElementSibling;
            if (subMenu && subMenu.classList.contains('sub-menu')) {
                subMenu.classList.remove('show');
            }
        }
    });

    // Update Sub-nav UI
    subNavItems.forEach(item => {
        if (item.getAttribute('data-view') === viewName) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Inject Content
    const view = views[viewName];
    viewContent.innerHTML = typeof view === 'function' ? view() : (view || '<h1>View Not Found</h1>');
    
    // Re-create Lucide icons
    lucide.createIcons();
}

// Event Listeners
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const view = item.getAttribute('data-view');
        
        // If it has sub-menu, toggle it
        if (item.classList.contains('has-sub')) {
            const subMenu = item.nextElementSibling;
            const isShowing = subMenu.classList.contains('show');
            
            // If it's not showing, or if we click the parent to navigate
            if (!isShowing) {
                subMenu.classList.add('show');
                item.classList.add('active');
                // Optional: navigate to first sub-item
                const firstSub = subMenu.querySelector('.sub-nav-item');
                if (firstSub) switchView(firstSub.getAttribute('data-view'));
            } else {
                // If it is showing, and we click the parent, close it
                subMenu.classList.remove('show');
                // We keep the 'active' state if the view is still within this group
                if (!state.currentView.startsWith(view)) {
                    item.classList.remove('active');
                }
            }
        } else {
            switchView(view);
        }
    });
});

// Modal Functions
const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');

function openModal(html) {
    modalContent.innerHTML = html;
    modalOverlay.classList.add('show');
    lucide.createIcons();
}

function closeModal() {
    modalOverlay.classList.remove('show');
}

// Global Modal Event Listener
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// Truck Operations
window.viewTruck = function(id) {
    const truck = trucks.find(t => t.id === id);
    if (!truck) return;

    const html = `
        <div class="modal-header">
            <h2>Truck Details</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <div class="detail-grid">
            <div class="detail-item"><label>Truck ID</label><p>${truck.id}</p></div>
            <div class="detail-item"><label>Body Number</label><p>${truck.bodyNo}</p></div>
            <div class="detail-item"><label>Used By</label><p>${truck.usedBy || 'Unassigned'}</p></div>
            <div class="detail-item"><label>Plate Number</label><p>${truck.plate}</p></div>
            <div class="detail-item"><label>STNK Validity</label><p>${truck.stnk}</p></div>
            <div class="detail-item"><label>Completed Trips</label><p>${truck.trips}</p></div>
            <div class="detail-item"><label>Fuel Consumption</label><p>${truck.fuel} L</p></div>
        </div>
        <div class="btn-group">
            <button class="btn btn-outline" onclick="closeModal()">Close</button>
            <button class="btn btn-primary" onclick="editTruck('${truck.id}')">Edit Data</button>
        </div>
    `;
    openModal(html);
};

window.openAddTruckModal = function() {
    const html = `
        <div class="modal-header">
            <h2>Add New Truck</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="truck-form">
            <div class="form-group"><label>Truck ID</label><input type="text" id="t-id" placeholder="e.g. T-004" required></div>
            <div class="form-group"><label>Body Number</label><input type="text" id="t-body" placeholder="e.g. BN-200" required></div>
            <div class="form-group"><label>Plate Number</label><input type="text" id="t-plate" required></div>
            <div class="form-group"><label>STNK Validity</label><input type="date" id="t-stnk" required></div>
            <div class="btn-group">
                <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-success">Save Truck</button>
            </div>
        </form>
    `;
    openModal(html);

    document.getElementById('truck-form').onsubmit = (e) => {
        e.preventDefault();
        const newTruck = {
            id: document.getElementById('t-id').value,
            bodyNo: document.getElementById('t-body').value,
            plate: document.getElementById('t-plate').value,
            usedBy: '', // Unassigned by default
            stnk: document.getElementById('t-stnk').value,
            trips: 0,
            fuel: 0
        };
        trucks.push(newTruck);
        closeModal();
        switchView('hauling-trucks'); // Refresh view
    };
};

window.editTruck = function(id) {
    const truck = trucks.find(t => t.id === id);
    if (!truck) return;

    const html = `
        <div class="modal-header">
            <h2>Edit Truck</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="truck-form">
            <div class="form-group"><label>Truck ID</label><input type="text" id="t-id" value="${truck.id}" readonly></div>
            <div class="form-group"><label>Body Number</label><input type="text" id="t-body" value="${truck.bodyNo}" required></div>
            <div class="form-group"><label>Plate Number</label><input type="text" id="t-plate" value="${truck.plate}" required></div>
            <div class="form-group"><label>Used By</label><input type="text" id="t-user" value="${truck.usedBy}" placeholder="Driver Name"></div>
            <div class="form-group"><label>STNK Validity</label><input type="date" id="t-stnk" value="${truck.stnk}" required></div>
            <div class="btn-group">
                <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Update Data</button>
            </div>
        </form>
    `;
    openModal(html);

    document.getElementById('truck-form').onsubmit = (e) => {
        e.preventDefault();
        truck.bodyNo = document.getElementById('t-body').value;
        truck.plate = document.getElementById('t-plate').value;
        truck.usedBy = document.getElementById('t-user').value;
        truck.stnk = document.getElementById('t-stnk').value;
        closeModal();
        switchView('hauling-trucks'); // Refresh view
    };
};

window.deleteTruck = function(id) {
    if (confirm(`Are you sure you want to delete truck ${id}?`)) {
        trucks = trucks.filter(t => t.id !== id);
        switchView('hauling-trucks');
    }
};

subNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const view = item.getAttribute('data-view');
        switchView(view);
    });
});

// Initial View
switchView('hauling-trucks');
// Open the sub-menu initially since it's the active view
const initialSubMenu = document.querySelector('.nav-item.has-sub.active + .sub-menu');
if (initialSubMenu) initialSubMenu.classList.add('show');

// Driver Operations
window.viewDriver = function(name) {
    const driver = drivers.find(d => d.name === name);
    if (!driver) return;

    const html = `
        <div class="modal-header">
            <h2>Driver Details</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <div class="detail-grid">
            <div class="detail-item"><label>Driver Name</label><p>${driver.name}</p></div>
            <div class="detail-item"><label>Status</label><p>${driver.status}</p></div>
            <div class="detail-item"><label>Type</label><p>${driver.type}</p></div>
            <div class="detail-item"><label>Current Truck</label><p>${driver.truck || 'None'}</p></div>
            <div class="detail-item" style="grid-column: span 2;"><label>Address</label><p>${driver.address || '-'}</p></div>
            <div class="detail-item"><label>Phone Number</label><p>${driver.phone || '-'}</p></div>
            <div class="detail-item"><label>License Validity</label><p>${driver.license || '-'}</p></div>
            ${driver.type === 'Koperasi' ? `<div class="detail-item"><label>Koperasi Name</label><p>${driver.koperasi || '-'}</p></div>` : ''}
            <div class="detail-item" style="grid-column: span 2;"><label>Last Checkpoint</label><p style="color: var(--accent-secondary); font-weight: 600;">${driver.lastCheckpoint || 'N/A'}</p></div>
        </div>
        <div class="btn-group">
            <button class="btn btn-outline" onclick="closeModal()">Close</button>
            <button class="btn btn-primary" onclick="editDriver('${driver.name}')">Edit Data</button>
        </div>
    `;
    openModal(html);
};

window.openAddDriverModal = function() {
    const truckOptions = trucks.map(t => `<option value="${t.id}">${t.id} (${t.bodyNo})</option>`).join('');
    const koperasiOptions = koperasis.map(k => `<option value="${k}">${k}</option>`).join('');
    
    const html = `
        <div class="modal-header">
            <h2>Add New Driver</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="driver-form">
            <div class="form-group"><label>Driver Name</label><input type="text" id="d-name" required></div>
            <div class="form-group"><label>Phone Number</label><input type="text" id="d-phone" placeholder="e.g. 0812..." required></div>
            <div class="form-group"><label>License Validity</label><input type="date" id="d-license" required></div>
            <div class="form-group"><label>Address</label><input type="text" id="d-address" required></div>
            <div class="form-group">
                <label>Status</label>
                <select id="d-status" disabled style="width: 100%; padding: 10px; border-radius: 10px; background: #f1f5f9; border: 1px solid var(--border-color); color: var(--text-secondary); cursor: not-allowed;">
                    <option value="Idle" selected>Idle</option>
                </select>
            </div>
            <div class="form-group">
                <label>Driver Type</label>
                <select id="d-type" onchange="toggleKoperasiDropdown(this.value, 'add')" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    <option value="Organic">Organic</option>
                    <option value="Koperasi">Koperasi</option>
                </select>
            </div>
            <div class="form-group" id="koperasi-group" style="display: none;">
                <label>Koperasi Name</label>
                <select id="d-koperasi" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    ${koperasiOptions}
                </select>
            </div>
            <div class="form-group">
                <label>Assigned Truck</label>
                <select id="d-truck" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    <option value="">None</option>
                    ${truckOptions}
                </select>
            </div>
            <div class="btn-group">
                <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-success">Save Driver</button>
            </div>
        </form>
    `;
    openModal(html);

    document.getElementById('driver-form').onsubmit = (e) => {
        e.preventDefault();
        const newDriver = {
            name: document.getElementById('d-name').value,
            phone: document.getElementById('d-phone').value,
            license: document.getElementById('d-license').value,
            address: document.getElementById('d-address').value,
            status: 'Idle',
            type: document.getElementById('d-type').value,
            koperasi: document.getElementById('d-type').value === 'Koperasi' ? document.getElementById('d-koperasi').value : '',
            truck: document.getElementById('d-truck').value
        };
        drivers.push(newDriver);
        
        // Sync with truck data
        if (newDriver.truck) {
            const truck = trucks.find(t => t.id === newDriver.truck);
            if (truck) truck.usedBy = newDriver.name;
        }
        
        closeModal();
        switchView('hauling-driver');
    };
};

window.editDriver = function(name) {
    const driver = drivers.find(d => d.name === name);
    if (!driver) return;

    const truckOptions = trucks.map(t => `<option value="${t.id}" ${t.id === driver.truck ? 'selected' : ''}>${t.id} (${t.bodyNo})</option>`).join('');
    const koperasiOptions = koperasis.map(k => `<option value="${k}" ${k === driver.koperasi ? 'selected' : ''}>${k}</option>`).join('');

    const html = `
        <div class="modal-header">
            <h2>Edit Driver</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="driver-form">
            <div class="form-group"><label>Driver Name</label><input type="text" id="d-name" value="${driver.name}" required></div>
            <div class="form-group"><label>Phone Number</label><input type="text" id="d-phone" value="${driver.phone || ''}" required></div>
            <div class="form-group"><label>License Validity</label><input type="date" id="d-license" value="${driver.license || ''}" required></div>
            <div class="form-group"><label>Address</label><input type="text" id="d-address" value="${driver.address || ''}" required></div>
            <div class="form-group">
                <label>Status</label>
                <select id="d-status" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    <option value="Idle" ${driver.status === 'Idle' ? 'selected' : ''}>Idle</option>
                    <option value="On Trip" ${driver.status === 'On Trip' ? 'selected' : ''}>On Trip</option>
                </select>
            </div>
            <div class="form-group">
                <label>Driver Type</label>
                <select id="d-type" onchange="toggleKoperasiDropdown(this.value, 'edit')" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    <option value="Organic" ${driver.type === 'Organic' ? 'selected' : ''}>Organic</option>
                    <option value="Koperasi" ${driver.type === 'Koperasi' ? 'selected' : ''}>Koperasi</option>
                </select>
            </div>
            <div class="form-group" id="koperasi-group" style="display: ${driver.type === 'Koperasi' ? 'block' : 'none'};">
                <label>Koperasi Name</label>
                <select id="d-koperasi" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    ${koperasiOptions}
                </select>
            </div>
            <div class="form-group">
                <label>Assigned Truck</label>
                <select id="d-truck" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    <option value="">None</option>
                    ${truckOptions}
                </select>
            </div>
            <div class="btn-group">
                <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Update Driver</button>
            </div>
        </form>
    `;
    openModal(html);

    document.getElementById('driver-form').onsubmit = (e) => {
        e.preventDefault();
        
        // Remove from old truck
        if (driver.truck) {
            const oldTruck = trucks.find(t => t.id === driver.truck);
            if (oldTruck) oldTruck.usedBy = '';
        }

        driver.name = document.getElementById('d-name').value;
        driver.phone = document.getElementById('d-phone').value;
        driver.license = document.getElementById('d-license').value;
        driver.address = document.getElementById('d-address').value;
        driver.status = document.getElementById('d-status').value;
        driver.type = document.getElementById('d-type').value;
        driver.koperasi = driver.type === 'Koperasi' ? document.getElementById('d-koperasi').value : '';
        driver.truck = document.getElementById('d-truck').value;
        
        // Assign to new truck
        if (driver.truck) {
            const newTruck = trucks.find(t => t.id === driver.truck);
            if (newTruck) newTruck.usedBy = driver.name;
        }

        closeModal();
        switchView('hauling-driver');
    };
};

window.toggleKoperasiDropdown = function(type, mode) {
    const group = document.getElementById('koperasi-group');
    if (type === 'Koperasi') {
        group.style.display = 'block';
    } else {
        group.style.display = 'none';
    }
};

window.deleteDriver = function(name) {
    if (confirm(`Are you sure you want to delete driver ${name}?`)) {
        const driver = drivers.find(d => d.name === name);
        if (driver && driver.truck) {
            const truck = trucks.find(t => t.id === driver.truck);
            if (truck) truck.usedBy = '';
        }
        drivers = drivers.filter(d => d.name !== name);
        switchView('hauling-driver');
    }
};

// Product Operations
window.openAddProductModal = function() {
    const romOptions = roms.map(r => `<option value="${r}">${r}</option>`).join('');
    
    const html = `
        <div class="modal-header">
            <h2>Add New Product</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="product-form">
            <div class="form-group"><label>Product ID</label><input type="text" id="p-id" placeholder="e.g. P-003" required></div>
            <div class="form-group"><label>Product Name</label><input type="text" id="p-name" required></div>
            <div class="form-group">
                <label>Quality Type</label>
                <select id="p-type" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    <option value="High Quality">High Quality</option>
                    <option value="Low Quality">Low Quality</option>
                </select>
            </div>
            <div class="form-group">
                <label>ROM Origin</label>
                <div style="display: flex; gap: 8px;">
                    <select id="p-rom" style="flex: 1; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                        ${romOptions}
                    </select>
                    <button type="button" class="btn btn-outline btn-sm" onclick="promptAddROM()">+ Add ROM</button>
                </div>
            </div>
            <div class="btn-group">
                <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-success">Save Product</button>
            </div>
        </form>
    `;
    openModal(html);

    document.getElementById('product-form').onsubmit = (e) => {
        e.preventDefault();
        const newProduct = {
            id: document.getElementById('p-id').value,
            name: document.getElementById('p-name').value,
            type: document.getElementById('p-type').value,
            rom: document.getElementById('p-rom').value
        };
        products.push(newProduct);
        closeModal();
        switchView('hauling-product');
    };
};

window.promptAddROM = function() {
    const newROM = prompt("Enter new ROM name:");
    if (newROM && newROM.trim() !== "") {
        if (!roms.includes(newROM.trim())) {
            roms.push(newROM.trim());
            // Refresh modal if possible, or just update dropdown
            const romSelect = document.getElementById('p-rom');
            if (romSelect) {
                const option = document.createElement('option');
                option.value = newROM.trim();
                option.text = newROM.trim();
                romSelect.add(option);
                romSelect.value = newROM.trim();
            }
        } else {
            alert("ROM already exists!");
        }
    }
};

window.viewProduct = function(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const html = `
        <div class="modal-header">
            <h2>Product Details</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <div class="detail-grid">
            <div class="detail-item"><label>Product ID</label><p>${product.id}</p></div>
            <div class="detail-item"><label>Name</label><p>${product.name}</p></div>
            <div class="detail-item"><label>Type</label><p>${product.type}</p></div>
            <div class="detail-item"><label>ROM Origin</label><p>${product.rom}</p></div>
        </div>
        <div class="btn-group">
            <button class="btn btn-outline" onclick="closeModal()">Close</button>
            <button class="btn btn-primary" onclick="printQRCode('${product.id}')">Print QR</button>
        </div>
    `;
    openModal(html);
};

window.editProduct = function(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const romOptions = roms.map(r => `<option value="${r}" ${r === product.rom ? 'selected' : ''}>${r}</option>`).join('');

    const html = `
        <div class="modal-header">
            <h2>Edit Product</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <form id="product-form">
            <div class="form-group"><label>Product ID</label><input type="text" value="${product.id}" readonly></div>
            <div class="form-group"><label>Product Name</label><input type="text" id="p-name" value="${product.name}" required></div>
            <div class="form-group">
                <label>Quality Type</label>
                <select id="p-type" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    <option value="High Quality" ${product.type === 'High Quality' ? 'selected' : ''}>High Quality</option>
                    <option value="Low Quality" ${product.type === 'Low Quality' ? 'selected' : ''}>Low Quality</option>
                </select>
            </div>
            <div class="form-group">
                <label>ROM Origin</label>
                <select id="p-rom" style="width: 100%; padding: 10px; border-radius: 10px; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary);">
                    ${romOptions}
                </select>
            </div>
            <div class="btn-group">
                <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Update Product</button>
            </div>
        </form>
    `;
    openModal(html);

    document.getElementById('product-form').onsubmit = (e) => {
        e.preventDefault();
        product.name = document.getElementById('p-name').value;
        product.type = document.getElementById('p-type').value;
        product.rom = document.getElementById('p-rom').value;
        closeModal();
        switchView('hauling-product');
    };
};

window.deleteProduct = function(id) {
    if (confirm(`Are you sure you want to delete product ${id}?`)) {
        products = products.filter(p => p.id !== id);
        switchView('hauling-product');
    }
};

window.printQRCode = function(id) {
    const product = products.find(p => p.id === id);
    const html = `
        <div class="modal-header">
            <h2>Product QR Code</h2>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 20px; padding: 20px;">
            <div style="background: white; padding: 20px; border-radius: 12px; border: 4px solid var(--accent-secondary);">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${id}" alt="QR Code" style="width: 200px; height: 200px;">
            </div>
            <div style="text-align: center;">
                <h3 style="color: var(--accent-secondary); margin-bottom: 4px;">${product.id}</h3>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">${product.name} | ${product.type}</p>
            </div>
            <button class="btn btn-success" style="width: 100%;" onclick="window.print()">Print Label</button>
        </div>
    `;
    openModal(html);
};
