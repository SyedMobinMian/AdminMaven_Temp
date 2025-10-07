
        // DOM Elements
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('mainContent');
        const profileImg = document.getElementById('profileImg');
        const profileDropdown = document.getElementById('profileDropdown');
        const themeToggle = document.getElementById('themeToggle');
        const categoriesToggle = document.getElementById('categoriesToggle');
        const addTransactionBtn = document.getElementById('addTransactionBtn');
        const quickAddBtn = document.getElementById('quickAddBtn');
        const addTransactionModal = document.getElementById('addTransactionModal');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const cancelBtn = document.getElementById('cancelBtn');
        const transactionForm = document.getElementById('transactionForm');
        const transactionTableBody = document.getElementById('transactionTableBody');
        const totalBalance = document.getElementById('totalBalance');
        const todayExpense = document.getElementById('todayExpense');
        const groceryList = document.getElementById('groceryList');
        const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        const userSelector = document.getElementById('userSelector');
        
        // Grocery Master List Elements
        const groceryMaster = document.getElementById('groceryMaster');
        const groceryMasterModal = document.getElementById('groceryMasterModal');
        const closeGroceryMasterBtn = document.getElementById('closeGroceryMasterBtn');
        const cancelGroceryMasterBtn = document.getElementById('cancelGroceryMasterBtn');
        const groceryMasterForm = document.getElementById('groceryMasterForm');
        const groceryMasterTableBody = document.getElementById('groceryMasterTableBody');
        
        // Purchase List Elements
        const createPurchaseListBtn = document.getElementById('createPurchaseListBtn');
        const createPurchaseListModal = document.getElementById('createPurchaseListModal');
        const closePurchaseListBtn = document.getElementById('closePurchaseListBtn');
        const cancelPurchaseListBtn = document.getElementById('cancelPurchaseListBtn');
        const savePurchaseListBtn = document.getElementById('savePurchaseListBtn');
        const purchaseListContainer = document.getElementById('purchaseListContainer');
        const purchaseTotal = document.getElementById('purchaseTotal');
        
        // Template Elements
        const templateContainer = document.getElementById('templateContainer');
        const newTemplateBtn = document.getElementById('newTemplateBtn');
        const createTemplateModal = document.getElementById('createTemplateModal');
        const closeCreateTemplateBtn = document.getElementById('closeCreateTemplateBtn');
        const cancelCreateTemplateBtn = document.getElementById('cancelCreateTemplateBtn');
        const createTemplateForm = document.getElementById('createTemplateForm');
        const templateItemsContainer = document.getElementById('templateItemsContainer');
        
        // Edit Grocery Item Elements
        const editGroceryModal = document.getElementById('editGroceryModal');
        const closeEditGroceryBtn = document.getElementById('closeEditGroceryBtn');
        const cancelEditGroceryBtn = document.getElementById('cancelEditGroceryBtn');
        const editGroceryForm = document.getElementById('editGroceryForm');

        // Family users data
        const familyUsers = [
            { id: 1, name: 'John Doe', avatar: 'user1' },
            { id: 2, name: 'Jane Doe', avatar: 'user2' },
            { id: 3, name: 'Kids Account', avatar: 'user3' }
        ];

        let currentUser = familyUsers[0];

        // Sample transaction data
        let transactions = [
            { id: 1, date: '2023-11-05', description: 'Electricity Bill', category: 'electricity', type: 'expense', amount: 120.50, account: 'main-bank' },
            { id: 2, date: '2023-11-04', description: 'Monthly Salary', category: 'salary', type: 'income', amount: 3500.00, account: 'main-bank' },
            { id: 3, date: '2023-11-03', description: 'Gas Bill', category: 'gas', type: 'expense', amount: 45.00, account: 'cash' },
            { id: 4, date: '2023-11-02', description: 'Bike 1 Fuel', category: 'bike1', type: 'expense', amount: 35.00, account: 'cash' },
            { id: 5, date: '2023-11-01', description: 'Grocery Shopping', category: 'groceries', type: 'expense', amount: 250.00, account: 'other-bank' },
            { id: 6, date: '2023-10-30', description: 'Wi-Fi Bill', category: 'wifi', type: 'expense', amount: 60.00, account: 'main-bank' },
            { id: 7, date: '2023-10-28', description: 'Mobile Recharge', category: 'mobile', type: 'expense', amount: 100.00, account: 'cash' },
            { id: 8, date: '2023-10-25', description: 'Festival Celebration', category: 'festival', type: 'expense', amount: 500.00, account: 'other-bank' }
        ];

        // Grocery Master List Data
        let groceryMasterList = [
            { id: 1, name: 'Milk', category: 'dairy', unit: 'ltr', pricePerUnit: 3.50, frequency: 'weekly' },
            { id: 2, name: 'Rice', category: 'grains', unit: 'kg', pricePerUnit: 2.80, frequency: 'monthly' },
            { id: 3, name: 'Bread', category: 'grains', unit: 'piece', pricePerUnit: 2.00, frequency: 'weekly' },
            { id: 4, name: 'Eggs', category: 'dairy', unit: 'dozen', pricePerUnit: 4.50, frequency: 'weekly' },
            { id: 5, name: 'Tomatoes', category: 'vegetables', unit: 'kg', pricePerUnit: 2.50, frequency: 'weekly' },
            { id: 6, name: 'Onions', category: 'vegetables', unit: 'kg', pricePerUnit: 1.80, frequency: 'monthly' },
            { id: 7, name: 'Potatoes', category: 'vegetables', unit: 'kg', pricePerUnit: 1.50, frequency: 'monthly' },
            { id: 8, name: 'Apples', category: 'fruits', unit: 'kg', pricePerUnit: 4.00, frequency: 'weekly' },
            { id: 9, name: 'Bananas', category: 'fruits', unit: 'kg', pricePerUnit: 2.00, frequency: 'weekly' },
            { id: 10, name: 'Chicken', category: 'meat', unit: 'kg', pricePerUnit: 8.00, frequency: 'weekly' },
            { id: 11, name: 'Cooking Oil', category: 'other', unit: 'ltr', pricePerUnit: 5.50, frequency: 'monthly' },
            { id: 12, name: 'Sugar', category: 'other', unit: 'kg', pricePerUnit: 2.20, frequency: 'monthly' },
            { id: 13, name: 'Salt', category: 'other', unit: 'kg', pricePerUnit: 1.50, frequency: 'yearly' },
            { id: 14, name: 'Shampoo', category: 'toiletries', unit: 'piece', pricePerUnit: 6.00, frequency: 'monthly' },
            { id: 15, name: 'Soap', category: 'toiletries', unit: 'piece', pricePerUnit: 2.50, frequency: 'monthly' },
            { id: 16, name: 'Detergent', category: 'cleaning', unit: 'kg', pricePerUnit: 8.00, frequency: 'monthly' },
            { id: 17, name: 'Toilet Paper', category: 'toiletries', unit: 'packet', pricePerUnit: 12.00, frequency: 'monthly' },
            { id: 18, name: 'Netflix', category: 'subscription', unit: 'subscription', pricePerUnit: 15.00, frequency: 'subscription' }
        ];

        // Purchase List Data
        let purchaseList = [];
        
        // Templates Data
        let templates = [
            {
                id: 1,
                name: 'Monthly Essentials',
                items: [
                    { id: 1, name: 'Milk', unit: 'ltr', pricePerUnit: 3.50, quantity: 4 },
                    { id: 2, name: 'Rice', unit: 'kg', pricePerUnit: 2.80, quantity: 5 },
                    { id: 3, name: 'Bread', unit: 'piece', pricePerUnit: 2.00, quantity: 4 },
                    { id: 4, name: 'Eggs', unit: 'dozen', pricePerUnit: 4.50, quantity: 2 },
                    { id: 5, name: 'Cooking Oil', unit: 'ltr', pricePerUnit: 5.50, quantity: 2 }
                ]
            },
            {
                id: 2,
                name: 'Weekly Vegetables',
                items: [
                    { id: 5, name: 'Tomatoes', unit: 'kg', pricePerUnit: 2.50, quantity: 2 },
                    { id: 6, name: 'Onions', unit: 'kg', pricePerUnit: 1.80, quantity: 2 },
                    { id: 7, name: 'Potatoes', unit: 'kg', pricePerUnit: 1.50, quantity: 3 },
                    { id: 8, name: 'Apples', unit: 'kg', pricePerUnit: 4.00, quantity: 1 },
                    { id: 9, name: 'Bananas', unit: 'kg', pricePerUnit: 2.00, quantity: 1 }
                ]
            }
        ];

        // Initialize the app
        function init() {
            renderTransactions();
            updateBalance();
            setTodayDate();
            setupEventListeners();
            renderGroceryMasterList();
            renderPurchaseList();
            renderTemplates();
        }

        // Setup event listeners
        function setupEventListeners() {
            // Toggle sidebar
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('collapsed');
                mainContent.classList.toggle('expanded');
                
                // On mobile, just toggle the active class
                if (window.innerWidth <= 768) {
                    sidebar.classList.toggle('active');
                }
            });

            // Profile dropdown
            profileImg.addEventListener('click', () => {
                profileDropdown.classList.toggle('active');
            });

            // User selector
            userSelector.addEventListener('click', () => {
                // Simple user switching logic
                const currentIndex = familyUsers.findIndex(u => u.id === currentUser.id);
                const nextIndex = (currentIndex + 1) % familyUsers.length;
                currentUser = familyUsers[nextIndex];
                userSelector.querySelector('.user-avatar').src = `https://picsum.photos/seed/${currentUser.avatar}/30/30.jpg`;
                userSelector.querySelector('.user-name').textContent = currentUser.name;
                showToast(`Switched to ${currentUser.name}`, 'info');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!profileImg.contains(e.target) && !profileDropdown.contains(e.target)) {
                    profileDropdown.classList.remove('active');
                }
            });

            // Theme toggle
            themeToggle.addEventListener('click', () => {
                const body = document.body;
                const currentTheme = body.getAttribute('data-theme');
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                body.setAttribute('data-theme', newTheme);
                
                // Update icon
                const icon = themeToggle.querySelector('.menu-icon');
                if (newTheme === 'dark') {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                    themeToggle.querySelector('.menu-text').textContent = 'Light Mode';
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                    themeToggle.querySelector('.menu-text').textContent = 'Dark Mode';
                }
                
                // Save preference
                localStorage.setItem('theme', newTheme);
            });

            // Load saved theme
            const savedTheme = localStorage.getItem('theme') || 'light';
            document.body.setAttribute('data-theme', savedTheme);
            if (savedTheme === 'dark') {
                const icon = themeToggle.querySelector('.menu-icon');
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
                themeToggle.querySelector('.menu-text').textContent = 'Light Mode';
            }

            // Toggle nested menus
            categoriesToggle.addEventListener('click', (e) => {
                e.preventDefault();
                const menuItem = categoriesToggle.parentElement;
                menuItem.classList.toggle('open');
            });

            // Add transaction modal
            addTransactionBtn.addEventListener('click', () => {
                addTransactionModal.classList.add('active');
            });

            quickAddBtn.addEventListener('click', () => {
                addTransactionModal.classList.add('active');
            });

            closeModalBtn.addEventListener('click', () => {
                addTransactionModal.classList.remove('active');
            });

            cancelBtn.addEventListener('click', () => {
                addTransactionModal.classList.remove('active');
            });

            // Handle form submission
            transactionForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const date = document.getElementById('transactionDate').value;
                const description = document.getElementById('transactionDescription').value;
                const category = document.getElementById('transactionCategory').value;
                const account = document.getElementById('transactionAccount').value;
                const type = document.querySelector('input[name="transactionType"]:checked').value;
                const amount = parseFloat(document.getElementById('transactionAmount').value);
                
                const newTransaction = {
                    id: transactions.length + 1,
                    date,
                    description,
                    category,
                    type,
                    amount,
                    account
                };
                
                transactions.unshift(newTransaction);
                renderTransactions();
                updateBalance();
                
                // Reset form and close modal
                transactionForm.reset();
                addTransactionModal.classList.remove('active');
                showToast('Transaction added successfully!', 'success');
            });

            // Grocery Master List Modal
            document.getElementById('groceryMaster').addEventListener('click', () => {
                groceryMasterModal.classList.add('active');
            });

            closeGroceryMasterBtn.addEventListener('click', () => {
                groceryMasterModal.classList.remove('active');
            });

            cancelGroceryMasterBtn.addEventListener('click', () => {
                groceryMasterModal.classList.remove('active');
            });

            groceryMasterModal.addEventListener('click', (e) => {
                if (e.target === groceryMasterModal) {
                    groceryMasterModal.classList.remove('active');
                }
            });

            groceryMasterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const name = document.getElementById('groceryName').value;
                const category = document.getElementById('groceryCategory').value;
                const unit = document.getElementById('groceryUnit').value;
                const pricePerUnit = parseFloat(document.getElementById('groceryPrice').value);
                const frequency = document.getElementById('groceryFrequency').value;
                
                const newItem = {
                    id: groceryMasterList.length + 1,
                    name,
                    category,
                    unit,
                    pricePerUnit,
                    frequency
                };
                
                groceryMasterList.push(newItem);
                renderGroceryMasterList();
                renderPurchaseList();
                
                // Reset form and close modal
                groceryMasterForm.reset();
                groceryMasterModal.classList.remove('active');
                showToast('Item added to master list!', 'success');
            });

            // Purchase List Modal
            createPurchaseListBtn.addEventListener('click', () => {
                createPurchaseListModal.classList.add('active');
                purchaseList = [];
                renderPurchaseList();
            });

            closePurchaseListBtn.addEventListener('click', () => {
                createPurchaseListModal.classList.remove('active');
            });

            cancelPurchaseListBtn.addEventListener('click', () => {
                createPurchaseListModal.classList.remove('active');
            });

            createPurchaseListModal.addEventListener('click', (e) => {
                if (e.target === createPurchaseListModal) {
                    createPurchaseListModal.classList.remove('active');
                }
            });

            savePurchaseListBtn.addEventListener('click', () => {
                if (purchaseList.length === 0) {
                    showToast('Please add items to your purchase list', 'error');
                    return;
                }
                
                // Create a transaction from the purchase list
                const total = purchaseList.reduce((sum, item) => sum + (item.pricePerUnit * item.quantity), 0);
                const today = new Date().toISOString().split('T')[0];
                
                const newTransaction = {
                    id: transactions.length + 1,
                    date: today,
                    description: 'Grocery Purchase',
                    category: 'groceries',
                    type: 'expense',
                    amount: total,
                    account: 'main-bank'
                };
                
                transactions.unshift(newTransaction);
                renderTransactions();
                updateBalance();
                
                // Update the grocery list in the main view
                updateMainGroceryList();
                
                createPurchaseListModal.classList.remove('active');
                showToast('Purchase list saved!', 'success');
            });

            // Template Modal
            newTemplateBtn.addEventListener('click', () => {
                createTemplateModal.classList.add('active');
                renderTemplateItems();
            });

            closeCreateTemplateBtn.addEventListener('click', () => {
                createTemplateModal.classList.remove('active');
            });

            cancelCreateTemplateBtn.addEventListener('click', () => {
                createTemplateModal.classList.remove('active');
            });

            createTemplateModal.addEventListener('click', (e) => {
                if (e.target === createTemplateModal) {
                    createTemplateModal.classList.remove('active');
                }
            });

            createTemplateForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const name = document.getElementById('templateName').value;
                const checkboxes = templateItemsContainer.querySelectorAll('.template-item-checkbox:checked');
                
                if (checkboxes.length === 0) {
                    showToast('Please select at least one item for the template', 'error');
                    return;
                }
                
                const items = [];
                checkboxes.forEach(checkbox => {
                    const id = parseInt(checkbox.value);
                    const item = groceryMasterList.find(i => i.id === id);
                    const quantity = parseFloat(checkbox.parentElement.parentElement.querySelector('.template-item-qty').value);
                    
                    if (item && quantity > 0) {
                        items.push({
                            id: item.id,
                            name: item.name,
                            unit: item.unit,
                            pricePerUnit: item.pricePerUnit,
                            quantity
                        });
                    }
                });
                
                const newTemplate = {
                    id: templates.length + 1,
                    name,
                    items
                };
                
                templates.push(newTemplate);
                renderTemplates();
                
                // Reset form and close modal
                createTemplateForm.reset();
                createTemplateModal.classList.remove('active');
                showToast('Template created successfully!', 'success');
            });

            // Edit Grocery Item Modal
            closeEditGroceryBtn.addEventListener('click', () => {
                editGroceryModal.classList.remove('active');
            });

            cancelEditGroceryBtn.addEventListener('click', () => {
                editGroceryModal.classList.remove('active');
            });

            editGroceryModal.addEventListener('click', (e) => {
                if (e.target === editGroceryModal) {
                    editGroceryModal.classList.remove('active');
                }
            });

            editGroceryForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const id = parseInt(document.getElementById('editGroceryId').value);
                const name = document.getElementById('editGroceryName').value;
                const category = document.getElementById('editGroceryCategory').value;
                const unit = document.getElementById('editGroceryUnit').value;
                const pricePerUnit = parseFloat(document.getElementById('editGroceryPrice').value);
                const frequency = document.getElementById('editGroceryFrequency').value;
                
                const itemIndex = groceryMasterList.findIndex(item => item.id === id);
                if (itemIndex !== -1) {
                    groceryMasterList[itemIndex] = {
                        id,
                        name,
                        category,
                        unit,
                        pricePerUnit,
                        frequency
                    };
                    
                    renderGroceryMasterList();
                    renderPurchaseList();
                    editGroceryModal.classList.remove('active');
                    showToast('Item updated successfully!', 'success');
                }
            });

            // Tab navigation
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const tabName = btn.getAttribute('data-tab');
                    const parent = btn.closest('.modal-body');
                    
                    // Update active tab button
                    parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    // Update active tab content
                    parent.querySelectorAll('.tab-content').forEach(content => {
                        content.classList.remove('active');
                    });
                    parent.querySelector(`#${tabName}-tab`).classList.add('active');
                });
            });

            // Send to WhatsApp
            sendWhatsAppBtn.addEventListener('click', () => {
                const groceryItems = Array.from(groceryList.querySelectorAll('.grocery-item')).map(item => {
                    const name = item.querySelector('.grocery-name').textContent;
                    const qty = item.querySelector('.grocery-qty').textContent;
                    const checked = item.querySelector('.grocery-checkbox').checked ? '✓' : '○';
                    return `${checked} ${name} - ${qty}`;
                }).join('\n');
                
                const message = `📋 Monthly Groceries List\n\n${groceryItems}\n\nGenerated from BudgetFlow Pro`;
                const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
                showToast('Opening WhatsApp...', 'info');
            });

            // Handle window resize
            window.addEventListener('resize', () => {
                if (window.innerWidth > 768) {
                    sidebar.classList.remove('active');
                }
            });
        }

        // Render transactions table
        function renderTransactions() {
            transactionTableBody.innerHTML = '';
            
            transactions.slice(0, 8).forEach(transaction => {
                const row = document.createElement('tr');
                
                const categoryIcon = getCategoryIcon(transaction.category);
                const categoryColor = getCategoryColor(transaction.category);
                
                row.innerHTML = `
                    <td>${formatDate(transaction.date)}</td>
                    <td>${transaction.description}</td>
                    <td>
                        <div class="transaction-category">
                            <div class="category-icon" style="background-color: ${categoryColor}20; color: ${categoryColor}">
                                <i class="${categoryIcon}"></i>
                            </div>
                            <span>${capitalizeFirst(transaction.category.replace('-', ' '))}</span>
                        </div>
                    </td>
                    <td class="transaction-amount ${transaction.type}">
                        ${transaction.type === 'income' ? '+' : '-'}$${transaction.amount.toFixed(2)}
                    </td>
                    <td>
                        <div class="transaction-actions">
                            <button class="action-btn" data-id="${transaction.id}">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn delete-btn" data-id="${transaction.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                `;
                
                transactionTableBody.appendChild(row);
            });
            
            // Add event listeners to action buttons
            document.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    deleteTransaction(id);
                });
            });
        }

        // Delete transaction
        function deleteTransaction(id) {
            transactions = transactions.filter(t => t.id !== id);
            renderTransactions();
            updateBalance();
            showToast('Transaction deleted', 'success');
        }

        // Update balance
        function updateBalance() {
            const income = transactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const expense = transactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const balance = income - expense;
            
            totalBalance.textContent = `$${balance.toFixed(2)}`;
            
            // Calculate today's expense
            const today = new Date().toISOString().split('T')[0];
            const todayExp = transactions
                .filter(t => t.type === 'expense' && t.date === today)
                .reduce((sum, t) => sum + t.amount, 0);
            
            todayExpense.textContent = `$${todayExp.toFixed(2)}`;
        }

        // Render Grocery Master List
        function renderGroceryMasterList() {
            groceryMasterTableBody.innerHTML = '';
            
            groceryMasterList.forEach(item => {
                const row = document.createElement('tr');
                
                row.innerHTML = `
                    <td>${item.name}</td>
                    <td>${capitalizeFirst(item.category)}</td>
                    <td>${item.unit}</td>
                    <td>$${item.pricePerUnit.toFixed(2)}</td>
                    <td>${item.frequency ? capitalizeFirst(item.frequency) : '-'}</td>
                    <td>
                        <div class="grocery-table-actions">
                            <button class="action-btn edit-grocery-btn" data-id="${item.id}">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn delete-grocery-btn" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                `;
                
                groceryMasterTableBody.appendChild(row);
            });
            
            // Add event listeners to action buttons
            document.querySelectorAll('.edit-grocery-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    openEditGroceryModal(id);
                });
            });
            
            document.querySelectorAll('.delete-grocery-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    deleteGroceryItem(id);
                });
            });
        }

        // Open Edit Grocery Modal
        function openEditGroceryModal(id) {
            const item = groceryMasterList.find(i => i.id === id);
            if (!item) return;
            
            document.getElementById('editGroceryId').value = item.id;
            document.getElementById('editGroceryName').value = item.name;
            document.getElementById('editGroceryCategory').value = item.category;
            document.getElementById('editGroceryUnit').value = item.unit;
            document.getElementById('editGroceryPrice').value = item.pricePerUnit;
            document.getElementById('editGroceryFrequency').value = item.frequency || '';
            
            editGroceryModal.classList.add('active');
        }

        // Delete Grocery Item
        function deleteGroceryItem(id) {
            groceryMasterList = groceryMasterList.filter(item => item.id !== id);
            renderGroceryMasterList();
            renderPurchaseList();
            showToast('Item deleted from master list', 'success');
        }

        // Render Purchase List
        function renderPurchaseList() {
            purchaseListContainer.innerHTML = '';
            
            groceryMasterList.forEach(item => {
                const purchaseItem = document.createElement('div');
                purchaseItem.className = 'purchase-item';
                
                const isInList = purchaseList.some(p => p.id === item.id);
                
                purchaseItem.innerHTML = `
                    <input type="checkbox" class="purchase-checkbox" value="${item.id}" ${isInList ? 'checked' : ''}>
                    <span class="purchase-name">${item.name}</span>
                    <span class="purchase-unit">${item.unit}</span>
                    <span class="purchase-price">$${item.pricePerUnit.toFixed(2)}</span>
                    <input type="number" class="purchase-qty" min="0" step="0.1" value="${isInList ? purchaseList.find(p => p.id === item.id).quantity : 1}">
                    <span class="purchase-subtotal">$${(item.pricePerUnit * (isInList ? purchaseList.find(p => p.id === item.id).quantity : 1)).toFixed(2)}</span>
                `;
                
                purchaseListContainer.appendChild(purchaseItem);
                
                // Add event listeners
                const checkbox = purchaseItem.querySelector('.purchase-checkbox');
                const qtyInput = purchaseItem.querySelector('.purchase-qty');
                const subtotalSpan = purchaseItem.querySelector('.purchase-subtotal');
                
                checkbox.addEventListener('change', () => {
                    if (checkbox.checked) {
                        const quantity = parseFloat(qtyInput.value);
                        purchaseList.push({
                            id: item.id,
                            name: item.name,
                            unit: item.unit,
                            pricePerUnit: item.pricePerUnit,
                            quantity
                        });
                    } else {
                        purchaseList = purchaseList.filter(p => p.id !== item.id);
                    }
                    updatePurchaseTotal();
                });
                
                qtyInput.addEventListener('input', () => {
                    const quantity = parseFloat(qtyInput.value) || 0;
                    subtotalSpan.textContent = `$${(item.pricePerUnit * quantity).toFixed(2)}`;
                    
                    if (checkbox.checked) {
                        const index = purchaseList.findIndex(p => p.id === item.id);
                        if (index !== -1) {
                            purchaseList[index].quantity = quantity;
                        }
                    }
                    updatePurchaseTotal();
                });
            });
            
            updatePurchaseTotal();
        }

        // Update Purchase Total
        function updatePurchaseTotal() {
            const total = purchaseList.reduce((sum, item) => sum + (item.pricePerUnit * item.quantity), 0);
            purchaseTotal.textContent = total.toFixed(2);
        }

        // Render Templates
        function renderTemplates() {
            templateContainer.innerHTML = '';
            
            templates.forEach(template => {
                const templateCard = document.createElement('div');
                templateCard.className = 'template-card';
                
                const itemsText = template.items.map(item => `${item.name} (${item.quantity} ${item.unit})`).join(', ');
                
                templateCard.innerHTML = `
                    <div class="template-name">${template.name}</div>
                    <div class="template-items">${itemsText}</div>
                    <div class="template-actions">
                        <button class="template-btn load" data-id="${template.id}">Load</button>
                        <button class="template-btn delete" data-id="${template.id}">Delete</button>
                    </div>
                `;
                
                templateContainer.appendChild(templateCard);
            });
            
            // Add event listeners
            document.querySelectorAll('.template-btn.load').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    loadTemplate(id);
                });
            });
            
            document.querySelectorAll('.template-btn.delete').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    deleteTemplate(id);
                });
            });
        }

        // Load Template
        function loadTemplate(id) {
            const template = templates.find(t => t.id === id);
            if (!template) return;
            
            purchaseList = [...template.items];
            renderPurchaseList();
            
            // Switch to the select tab
            document.querySelector('[data-tab="select"]').click();
            
            showToast(`Template "${template.name}" loaded`, 'success');
        }

        // Delete Template
        function deleteTemplate(id) {
            templates = templates.filter(t => t.id !== id);
            renderTemplates();
            showToast('Template deleted', 'success');
        }

        // Render Template Items
        function renderTemplateItems() {
            templateItemsContainer.innerHTML = '';
            
            groceryMasterList.forEach(item => {
                const templateItem = document.createElement('div');
                templateItem.className = 'purchase-item';
                
                templateItem.innerHTML = `
                    <input type="checkbox" class="template-item-checkbox" value="${item.id}">
                    <span class="purchase-name">${item.name}</span>
                    <span class="purchase-unit">${item.unit}</span>
                    <span class="purchase-price">$${item.pricePerUnit.toFixed(2)}</span>
                    <input type="number" class="template-item-qty" min="0" step="0.1" value="1">
                `;
                
                templateItemsContainer.appendChild(templateItem);
            });
        }

        // Update Main Grocery List
        function updateMainGroceryList() {
            groceryList.innerHTML = '';
            
            purchaseList.forEach(item => {
                const groceryItem = document.createElement('div');
                groceryItem.className = 'grocery-item';
                
                groceryItem.innerHTML = `
                    <div class="grocery-info">
                        <input type="checkbox" class="grocery-checkbox">
                        <span class="grocery-name">${item.name}</span>
                    </div>
                    <span class="grocery-qty">${item.quantity} ${item.unit}</span>
                `;
                
                groceryList.appendChild(groceryItem);
            });
        }

        // Show toast notification
        function showToast(message, type = 'success') {
            toastMessage.textContent = message;
            toast.className = `toast ${type}`;
            
            // Update icon based on type
            const icon = toast.querySelector('i');
            icon.className = type === 'success' ? 'fas fa-check-circle' : 
                           type === 'error' ? 'fas fa-exclamation-circle' : 
                           'fas fa-info-circle';
            
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Helper functions
        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        }

        function capitalizeFirst(str) {
            return str.charAt(0).toUpperCase() + str.slice(1);
        }

        function getCategoryIcon(category) {
            const icons = {
                electricity: 'fas fa-bolt',
                gas: 'fas fa-fire',
                water: 'fas fa-tint',
                wifi: 'fas fa-wifi',
                mobile: 'fas fa-mobile-alt',
                tax: 'fas fa-file-invoice-dollar',
                bike1: 'fas fa-motorcycle',
                bike2: 'fas fa-motorcycle',
                fuel: 'fas fa-gas-pump',
                maintenance: 'fas fa-wrench',
                kitchen: 'fas fa-utensils',
                plumber: 'fas fa-wrench',
                electrician: 'fas fa-plug',
                paint: 'fas fa-paint-roller',
                repair: 'fas fa-tools',
                milk: 'fas fa-glass-whiskey',
                groceries: 'fas fa-shopping-basket',
                vegetables: 'fas fa-carrot',
                fruits: 'fas fa-apple-alt',
                movies: 'fas fa-film',
                dining: 'fas fa-utensils',
                games: 'fas fa-gamepad',
                guest: 'fas fa-user-friends',
                function: 'fas fa-calendar-alt',
                festival: 'fas fa-star',
                party: 'fas fa-glass-cheers',
                salary: 'fas fa-money-bill-wave',
                investment: 'fas fa-chart-line',
                'other-income': 'fas fa-coins'
            };
            return icons[category] || 'fas fa-ellipsis-h';
        }

        function getCategoryColor(category) {
            const colors = {
                electricity: '#FFC107',
                gas: '#FF5722',
                water: '#2196F3',
                wifi: '#4CAF50',
                mobile: '#9C27B0',
                tax: '#F44336',
                bike1: '#795548',
                bike2: '#795548',
                fuel: '#FF9800',
                maintenance: '#607D8B',
                kitchen: '#E91E63',
                plumber: '#00BCD4',
                electrician: '#FFC107',
                paint: '#FF5722',
                repair: '#795548',
                milk: '#8BC34A',
                groceries: '#4CAF50',
                vegetables: '#4CAF50',
                fruits: '#FF9800',
                movies: '#E91E63',
                dining: '#FF5722',
                games: '#9C27B0',
                guest: '#3F51B5',
                function: '#FF9800',
                festival: '#F44336',
                party: '#E91E63',
                salary: '#4CAF50',
                investment: '#2196F3',
                'other-income': '#00BCD4'
            };
            return colors[category] || '#9E9E9E';
        }

        function setTodayDate() {
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('transactionDate').value = today;
        }

        // Initialize the app
        init();
    