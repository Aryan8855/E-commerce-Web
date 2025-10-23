class CheckoutManager {
    constructor() {
        this.currentStep = 1;
        this.orderData = {
            shipping: {},
            payment: {},
            items: [],
            total: 0
        };
        this.init();
    }

    init() {
        this.loadCartItems();
        this.setupEventListeners();
        this.updateOrderSummary();
    }

    setupEventListeners() {
        // Payment method change
        document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.togglePaymentDetails(e.target.value);
            });
        });

        // Card number formatting
        const cardNumber = document.getElementById('cardNumber');
        if (cardNumber) {
            cardNumber.addEventListener('input', (e) => {
                e.target.value = this.formatCardNumber(e.target.value);
            });
        }

        // Expiry date formatting
        const expiryDate = document.getElementById('expiryDate');
        if (expiryDate) {
            expiryDate.addEventListener('input', (e) => {
                e.target.value = this.formatExpiryDate(e.target.value);
            });
        }
    }

    loadCartItems() {
        if (window.cartManager) {
            this.orderData.items = window.cartManager.getCart();
            this.displayCartItems();
        } else {
            // Load from localStorage as fallback
            const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
            this.orderData.items = guestCart;
            this.displayCartItems();
        }
    }

    displayCartItems() {
        const container = document.getElementById('checkout-cart-items');
        if (!container) return;

        if (this.orderData.items.length === 0) {
            container.innerHTML = '<p>Your cart is empty</p>';
            return;
        }

        container.innerHTML = this.orderData.items.map(item => `
            <div class="checkout-cart-item">
                <img src="${item.image}" alt="${item.name}" width="60">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                </div>
                <div class="item-total">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
            </div>
        `).join('');
    }

    updateOrderSummary() {
        const subtotal = this.orderData.items.reduce((sum, item) => 
            sum + (item.price * item.quantity), 0
        );
        const shipping = 5.00; // Fixed shipping for now
        const tax = subtotal * 0.1; // 10% tax

        this.orderData.total = subtotal + shipping + tax;

        // Update UI
        const subtotalEl = document.getElementById('summary-subtotal');
        const shippingEl = document.getElementById('summary-shipping');
        const taxEl = document.getElementById('summary-tax');
        const totalEl = document.getElementById('summary-total');

        if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        if (shippingEl) shippingEl.textContent = `$${shipping.toFixed(2)}`;
        if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `$${this.orderData.total.toFixed(2)}`;
    }

    togglePaymentDetails(method) {
        // Hide all payment details
        document.querySelectorAll('.card-details, .upi-details').forEach(el => {
            el.style.display = 'none';
        });

        // Show selected method details
        if (method === 'card') {
            document.getElementById('cardDetails').style.display = 'block';
        } else if (method === 'upi') {
            document.getElementById('upiDetails').style.display = 'block';
        }
    }

    formatCardNumber(value) {
        return value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    }

    formatExpiryDate(value) {
        return value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
    }

    validateStep2() {
        const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'];
        
        for (const field of requiredFields) {
            const input = document.getElementById(field);
            if (!input.value.trim()) {
                this.showError(`${field} is required`);
                input.focus();
                return false;
            }
        }

        // Validate email
        const email = document.getElementById('email').value;
        if (!this.isValidEmail(email)) {
            this.showError('Please enter a valid email address');
            return false;
        }

        // Save shipping data
        this.orderData.shipping = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: email,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zipCode: document.getElementById('zipCode').value
        };

        return true;
    }

    validateStep3() {
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
        if (!paymentMethod) {
            this.showError('Please select a payment method');
            return false;
        }

        this.orderData.payment.method = paymentMethod.value;

        // Validate based on payment method
        if (paymentMethod.value === 'card') {
            if (!this.validateCardDetails()) {
                return false;
            }
        } else if (paymentMethod.value === 'upi') {
            if (!this.validateUPIDetails()) {
                return false;
            }
        }

        return true;
    }

    validateCardDetails() {
        const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
        const expiryDate = document.getElementById('expiryDate').value;
        const cvv = document.getElementById('cvv').value;
        const cardholderName = document.getElementById('cardholderName').value;

        if (!cardNumber || cardNumber.length !== 16) {
            this.showError('Please enter a valid 16-digit card number');
            return false;
        }

        if (!expiryDate || !this.isValidExpiryDate(expiryDate)) {
            this.showError('Please enter a valid expiry date (MM/YY)');
            return false;
        }

        if (!cvv || cvv.length !== 3) {
            this.showError('Please enter a valid CVV');
            return false;
        }

        if (!cardholderName) {
            this.showError('Please enter cardholder name');
            return false;
        }

        this.orderData.payment.card = {
            number: cardNumber,
            expiry: expiryDate,
            cvv: cvv,
            name: cardholderName
        };

        return true;
    }

    validateUPIDetails() {
        const upiId = document.getElementById('upiId').value;
        
        if (!upiId || !this.isValidUPI(upiId)) {
            this.showError('Please enter a valid UPI ID');
            return false;
        }

        this.orderData.payment.upiId = upiId;
        return true;
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    isValidExpiryDate(expiry) {
        const [month, year] = expiry.split('/');
        if (!month || !year) return false;

        const now = new Date();
        const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
        
        return expiryDate > now;
    }

    isValidUPI(upi) {
        return /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(upi);
    }

    async processPayment() {
        if (!this.validateStep3()) {
            return;
        }

        const processBtn = document.querySelector('#step3 .btn-primary');
        const originalText = processBtn.textContent;
        processBtn.textContent = 'Processing...';
        processBtn.disabled = true;

        try {
            // Simulate payment processing
            await this.simulatePayment();

            // Create order
            const orderId = await this.createOrder();

            // Clear cart
            if (window.cartManager) {
                await window.cartManager.clearCart();
            }

            // Show confirmation
            this.showConfirmation(orderId);

        } catch (error) {
            this.showError('Payment failed: ' + error.message);
        } finally {
            processBtn.textContent = originalText;
            processBtn.disabled = false;
        }
    }

    async simulatePayment() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate random success/failure
                if (Math.random() > 0.1) { // 90% success rate
                    resolve();
                } else {
                    reject(new Error('Payment gateway timeout'));
                }
            }, 2000);
        });
    }

    async createOrder() {
        const orderData = {
            ...this.orderData,
            status: 'confirmed',
            orderDate: new Date().toISOString(),
            orderId: 'ORD' + Date.now()
        };

        // Save to backend if user is authenticated
        if (window.authManager && window.authManager.isAuthenticated) {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData)
            });

            if (!response.ok) {
                throw new Error('Failed to create order');
            }

            const result = await response.json();
            return result.orderId;
        } else {
            // Save to localStorage for guests
            const orders = JSON.parse(localStorage.getItem('guestOrders') || '[]');
            orders.push(orderData);
            localStorage.setItem('guestOrders', JSON.stringify(orders));
            
            return orderData.orderId;
        }
    }

    showConfirmation(orderId) {
        this.nextStep(4);
        
        // Update confirmation details
        const orderIdEl = document.getElementById('confirmation-order-id');
        const deliveryEl = document.getElementById('confirmation-delivery');
        
        if (orderIdEl) orderIdEl.textContent = orderId;
        if (deliveryEl) {
            const deliveryDate = new Date();
            deliveryDate.setDate(deliveryDate.getDate() + 5);
            deliveryEl.textContent = deliveryDate.toLocaleDateString();
        }
    }

    nextStep(step) {
        if (step === 2 && !this.validateStep1()) return;
        if (step === 3 && !this.validateStep2()) return;

        // Hide current step
        document.getElementById(`step${this.currentStep}`).classList.remove('active');
        document.querySelector(`.step[data-step="${this.currentStep}"]`).classList.remove('active');

        // Show next step
        this.currentStep = step;
        document.getElementById(`step${this.currentStep}`).classList.add('active');
        document.querySelector(`.step[data-step="${this.currentStep}"]`).classList.add('active');
    }

    prevStep(step) {
        document.getElementById(`step${this.currentStep}`).classList.remove('active');
        document.querySelector(`.step[data-step="${this.currentStep}"]`).classList.remove('active');

        this.currentStep = step;
        document.getElementById(`step${this.currentStep}`).classList.add('active');
        document.querySelector(`.step[data-step="${this.currentStep}"]`).classList.add('active');
    }

    validateStep1() {
        return this.orderData.items.length > 0;
    }

    showError(message) {
        // Use existing notification system or create simple alert
        if (window.authManager && window.authManager.showNotification) {
            window.authManager.showNotification(message, 'error');
        } else {
            alert('Error: ' + message);
        }
    }
}

// Global functions for HTML onclick handlers
function nextStep(step) {
    if (window.checkoutManager) {
        window.checkoutManager.nextStep(step);
    }
}

function prevStep(step) {
    if (window.checkoutManager) {
        window.checkoutManager.prevStep(step);
    }
}

function processPayment() {
    if (window.checkoutManager) {
        window.checkoutManager.processPayment();
    }
}

// Initialize checkout manager
document.addEventListener('DOMContentLoaded', () => {
    window.checkoutManager = new CheckoutManager();
});