document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const contentSections = document.querySelectorAll('.content-section');
    const sidebarListItems = document.querySelectorAll('.sidebar-nav li');

    // Function to handle tab switching
    function switchTab(targetId) {
        // Hide all content sections
        contentSections.forEach(section => {
            section.style.display = 'none';
        });

        // Show the target content section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block';
        }

        // Update active class on sidebar links
        sidebarListItems.forEach(li => {
            const link = li.querySelector('a');
            if (link && link.hash === '#' + targetId) {
                li.classList.add('active');
            } else {
                li.classList.remove('active');
            }
        });
    }

    // Add click event listeners to all navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.hash.substring(1);
            switchTab(targetId);
            // Update the URL hash without reloading the page
            history.pushState(null, null, `#${targetId}`);
        });
    });

    // Handle browser back/forward navigation
    window.addEventListener('popstate', () => {
        const targetId = location.hash.substring(1) || 'dashboard';
        switchTab(targetId);
    });

    // Show the initial content section based on the URL hash, or default to dashboard
    const initialTargetId = location.hash.substring(1) || 'dashboard';
    switchTab(initialTargetId);


    // =================================================================
    //                          MODAL LOGIC
    // =================================================================

    // --- Product Modal Logic ---
    const productModal = document.getElementById('product-modal');

    // Check if the modal exists on the page before adding listeners
    if (productModal) {
        const addProductBtn = document.getElementById('add-product-btn');
        const closeBtn = productModal.querySelector('.close-btn');
        const cancelBtn = document.getElementById('cancel-btn');
        const modalTitle = document.getElementById('modal-title');
        const productForm = document.getElementById('product-form');
        const editProductBtns = document.querySelectorAll('.btn-action.edit');

        // Function to open the modal
        const openModal = () => {
            productModal.style.display = 'block';
        };

        // Function to close the modal
        const closeModal = () => {
            productModal.style.display = 'none';
        };

        // Open modal for adding a new product
        if (addProductBtn) {
            addProductBtn.addEventListener('click', () => {
                modalTitle.textContent = 'إضافة منتج جديد';
                productForm.reset();
                openModal();
            });
        }

        // Open modal for editing a product
        editProductBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                modalTitle.textContent = 'تعديل منتج';
                // In a real app, you would fetch and populate the form with product data here
                openModal();
            });
        });

        // Close modal listeners
        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }
        if (cancelBtn) {
            cancelBtn.addEventListener('click', closeModal);
        }

        // Close modal when clicking outside of it
        window.addEventListener('click', (event) => {
            if (event.target == productModal) {
                closeModal();
            }
        });

        // Handle form submission
        if (productForm) {
            productForm.addEventListener('submit', (event) => {
                event.preventDefault();
                // In a real app, you would handle form data submission here
                alert('تم حفظ المنتج بنجاح!');
                closeModal();
            });
        }
    }

    // --- Category Modal Logic ---
    const categoryModal = document.getElementById('category-modal');
    if (categoryModal) {
        const addCategoryBtn = document.getElementById('add-category-btn');
        const closeCategoryBtn = categoryModal.querySelector('.close-btn');
        const cancelCategoryBtn = document.getElementById('cancel-category-btn');
        const categoryModalTitle = document.getElementById('category-modal-title');
        const categoryForm = document.getElementById('category-form');
        // Select edit buttons within the categories section to not conflict with other sections
        const editCategoryBtns = document.querySelectorAll('#categories .btn-action.edit');

        const openCategoryModal = () => {
            categoryModal.style.display = 'block';
        };
        const closeCategoryModal = () => {
            categoryModal.style.display = 'none';
        };

        if(addCategoryBtn) {
            addCategoryBtn.addEventListener('click', () => {
                categoryModalTitle.textContent = 'إضافة فئة جديدة';
                categoryForm.reset();
                openCategoryModal();
            });
        }

        editCategoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryModalTitle.textContent = 'تعديل فئة';
                // Populate form data here in a real app
                openCategoryModal();
            });
        });

        if(closeCategoryBtn) closeCategoryBtn.addEventListener('click', closeCategoryModal);
        if(cancelCategoryBtn) cancelCategoryBtn.addEventListener('click', closeCategoryModal);

        window.addEventListener('click', (event) => {
            if (event.target == categoryModal) {
                closeCategoryModal();
            }
        });

        if(categoryForm) {
            categoryForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('تم حفظ الفئة بنجاح!');
                closeCategoryModal();
            });
        }
    }

    // --- User Modal Logic ---
    const userModal = document.getElementById('user-modal');
    if (userModal) {
        const addUserBtn = document.getElementById('add-user-btn');
        const closeUserBtn = userModal.querySelector('.close-btn');
        const cancelUserBtn = document.getElementById('cancel-user-btn');
        const userModalTitle = document.getElementById('user-modal-title');
        const userForm = document.getElementById('user-form');
        const editUserBtns = document.querySelectorAll('#users .btn-action.edit');

        const openUserModal = () => {
            userModal.style.display = 'block';
        };
        const closeUserModal = () => {
            userModal.style.display = 'none';
        };

        if (addUserBtn) {
            addUserBtn.addEventListener('click', () => {
                userModalTitle.textContent = 'إضافة مستخدم جديد';
                if(userForm) userForm.reset();
                openUserModal();
            });
        }

        editUserBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                userModalTitle.textContent = 'تعديل مستخدم';
                // Populate form data here in a real app
                openUserModal();
            });
        });

        if (closeUserBtn) closeUserBtn.addEventListener('click', closeUserModal);
        if (cancelUserBtn) cancelUserBtn.addEventListener('click', closeUserModal);

        window.addEventListener('click', (event) => {
            if (event.target == userModal) {
                closeUserModal();
            }
        });

        if (userForm) {
            userForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('تم حفظ المستخدم بنجاح!');
                closeUserModal();
            });
        }
    }
});
