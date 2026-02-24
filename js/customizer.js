/**
 * Customizer UI and Canvas Logic
 * Relies on Fabric.js loaded via CDN
 */

document.addEventListener('DOMContentLoaded', () => {
    const customizerMount = document.getElementById('customizer-mount');
    let canvas = null;

    const productConfigs = {
        tshirt: {
            title: 'Customize Your T-Shirt',
            baseImage: 'img/tshirt-mockup.jpg',
            price: '₹ 499',
            colors: [
                { hex: '#ffffff', border: '1px solid #ccc' },
                { hex: '#000000', border: 'none' },
                { hex: '#1e3a8a', border: 'none' }, // Navy
                { hex: '#b91c1c', border: 'none' }, // Red
                { hex: '#15803d', border: 'none' }, // Green
            ],
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            canvasArea: { top: 130, left: 140, width: 220, height: 350 },
            imgStyle: 'mix-blend-mode: screen;'
        },
        mug: {
            title: 'Customize Your Mug',
            baseImage: 'img/product-2.webp',
            price: '₹ 299',
            colors: [
                { hex: '#ffffff', border: '1px solid #ccc' },
                { hex: '#000000', border: 'none' }
            ],
            sizes: ['Standard'],
            canvasArea: { top: 180, left: 220, width: 140, height: 180 },
            imgStyle: 'mix-blend-mode: normal;'
        },
        case: {
            title: 'Customize Mobile Case',
            baseImage: 'img/cat-case.webp',
            price: '₹ 349',
            colors: [
                { hex: '#ffffff', border: '1px solid #ccc' },
                { hex: '#000000', border: 'none' },
                { hex: '#E2E8F0', border: 'none' }
            ],
            sizes: ['iPhone 15', 'iPhone 14', 'Galaxy S24', 'Pixel 8'],
            canvasArea: { top: 100, left: 190, width: 120, height: 260 },
            imgStyle: 'mix-blend-mode: normal;'
        },
        hoodie: {
            title: 'Customize Your Hoodie',
            baseImage: 'img/cat-hoodie.webp',
            price: '₹ 999',
            colors: [
                { hex: '#ffffff', border: '1px solid #ccc' },
                { hex: '#000000', border: 'none' },
                { hex: '#333333', border: 'none' },
                { hex: '#1E3A8A', border: 'none' }
            ],
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            canvasArea: { top: 160, left: 140, width: 220, height: 300 },
            imgStyle: 'mix-blend-mode: normal;'
        },
        bottle: {
            title: 'Customize Sipper Bottle',
            baseImage: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='500' height='600'><rect width='500' height='600' fill='%23e2e8f0'/><text x='50%' y='50%' font-family='sans-serif' font-size='24' fill='%2364748b' text-anchor='middle'>Sipper Bottle</text></svg>`,
            price: '₹ 399',
            colors: [{ hex: '#e2e8f0', border: 'none' }],
            sizes: ['750ml', '1000ml'],
            canvasArea: { top: 150, left: 175, width: 150, height: 300 },
            imgStyle: 'mix-blend-mode: multiply;'
        },
        mousepad: {
            title: 'Customize Mousepad',
            baseImage: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='500' height='600'><rect width='500' height='600' fill='%23e2e8f0'/><text x='50%' y='50%' font-family='sans-serif' font-size='24' fill='%2364748b' text-anchor='middle'>Mousepad</text></svg>`,
            price: '₹ 199',
            colors: [{ hex: '#e2e8f0', border: 'none' }],
            sizes: ['Standard'],
            canvasArea: { top: 200, left: 100, width: 300, height: 200 },
            imgStyle: 'mix-blend-mode: multiply;'
        },
        diary: {
            title: 'Customize Diary',
            baseImage: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='500' height='600'><rect width='500' height='600' fill='%23e2e8f0'/><text x='50%' y='50%' font-family='sans-serif' font-size='24' fill='%2364748b' text-anchor='middle'>Diary</text></svg>`,
            price: '₹ 299',
            colors: [{ hex: '#e2e8f0', border: 'none' }],
            sizes: ['A5'],
            canvasArea: { top: 150, left: 150, width: 200, height: 300 },
            imgStyle: 'mix-blend-mode: multiply;'
        },
        keychain: {
            title: 'Customize Keychain',
            baseImage: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='500' height='600'><rect width='500' height='600' fill='%23e2e8f0'/><text x='50%' y='50%' font-family='sans-serif' font-size='24' fill='%2364748b' text-anchor='middle'>Keychain</text></svg>`,
            price: '₹ 99',
            colors: [{ hex: '#e2e8f0', border: 'none' }],
            sizes: ['Standard'],
            canvasArea: { top: 250, left: 200, width: 100, height: 100 },
            imgStyle: 'mix-blend-mode: multiply;'
        }
    };

    // Listen for router entering the customizer state
    window.addEventListener('app:enter-customizer', () => {
        const hash = window.location.hash;
        const productMatch = hash.match(/product=([^&]+)/);
        let productType = productMatch ? productMatch[1] : 'tshirt';

        if (!productConfigs[productType]) {
            productType = 'tshirt';
        }

        const config = productConfigs[productType];

        // We clean up existing canvas if it exists
        if (canvas) {
            canvas.dispose();
            canvas = null;
        }

        renderCustomizerUI(config);
        initCanvas(config);
        attachEventListeners(config);
    });

    function renderCustomizerUI(config) {

        const colorButtonsHTML = config.colors.map((c, i) => `
            <div class="color-swatch-wrapper">
                <button class="color-btn ${i === 0 ? 'active' : ''}" data-color="${c.hex}" style="background-color: ${c.hex};"></button>
            </div>
        `).join('');

        const sizeOptionsHTML = config.sizes.map((s, i) => `
            <button class="size-pill ${i === 0 ? 'active' : ''}">${s}</button>
        `).join('');

        customizerMount.innerHTML = `
            <div class="customizer-layout-container">
                <!-- Left Column: Canvas & Toolbars -->
                <div class="customizer-left-col">
                    <!-- Top Canvas Header -->
                    <div class="canvas-header">
                        <span class="ch-label">Print Sides:</span>
                        <label class="ch-checkbox"><input type="checkbox" checked> Front</label>
                        <label class="ch-checkbox"><input type="checkbox"> Back</label>
                        <label class="ch-checkbox"><input type="checkbox"> Sleeves</label>
                    </div>

                    <!-- Canvas Area -->
                    <div class="canvas-container-outer">
                        <div class="product-preview">
                            <img src="${config.baseImage}" alt="Base Product" id="product-base" class="product-base-img" crossorigin="anonymous" style="${config.imgStyle}">
                            
                            <!-- The interactable canvas -->
                            <div class="canvas-wrapper" style="top: ${config.canvasArea.top}px; left: ${config.canvasArea.left}px; width: ${config.canvasArea.width}px; height: ${config.canvasArea.height}px;">
                                <canvas id="product-canvas"></canvas>
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Canvas Toolbar -->
                    <div class="canvas-bottom-toolbar">
                        <button class="toolbar-btn" id="upload-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                            Add Image
                        </button>
                        <input type="file" id="image-upload" accept="image/*" style="display: none;">
                        
                        <button class="toolbar-btn disabled">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path><circle cx="11" cy="11" r="2"></circle></svg>
                            Add Design
                        </button>
                        
                        <button class="toolbar-btn" id="add-text-btn-toolbar">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                            Add Text
                        </button>

                        <!-- Formatting tools that show when text is selected -->
                        <div id="text-formatting-tools" style="display: none; display: flex; align-items: center; gap: 8px;">
                            <input type="color" id="text-color" value="#000000" class="toolbar-color-input" title="Text Color">
                            <select id="font-family" class="toolbar-select">
                                <option value="Inter">Inter</option>
                                <option value="Outfit">Outfit</option>
                                <option value="Arial">Arial</option>
                            </select>
                        </div>

                        <div id="layer-actions" style="display: none;">
                            <button id="delete-layer-btn" class="toolbar-btn-icon" title="Remove Item">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                            </button>
                        </div>
                        
                        <div style="flex-grow: 1;"></div>

                        <button class="toolbar-btn outline">
                            <img src="https://ui-avatars.com/api/?name=Preview&background=random&size=16" style="border-radius:50%; margin-right:4px;"> Preview
                        </button>
                    </div>
                </div>

                <!-- Right Column: Product Options -->
                <div class="customizer-right-col">
                    <h1 class="product-title-full">${config.title}</h1>
                    
                    <div class="product-rating-stars">
                        <span class="star active">★</span>
                        <span class="star active">★</span>
                        <span class="star active">★</span>
                        <span class="star active">★</span>
                        <span class="star half">★</span>
                    </div>

                    <div class="product-options-form">
                        <!-- Print Sides -->
                        <div class="option-row align-center">
                            <label class="option-label">Print Sides</label>
                            <div class="checkbox-group">
                                <label class="custom-checkbox"><input type="checkbox" checked><span class="checkmark"></span> Front</label>
                                <label class="custom-checkbox"><input type="checkbox"><span class="checkmark"></span> Back</label>
                                <label class="custom-checkbox"><input type="checkbox"><span class="checkmark"></span> Sleeves</label>
                            </div>
                        </div>

                        <hr class="subtle-divider">

                        <!-- Size -->
                        <div class="option-row">
                            <div class="label-with-link">
                                <label class="option-label">Size <a href="#" class="size-chart-link">Size Chart</a></label>
                            </div>
                            <div class="pill-group" id="size-options">
                                ${sizeOptionsHTML}
                                <button class="size-pill disabled" style="color:var(--color-text-light); border:none;">Select Multiple Sizes</button>
                            </div>
                        </div>

                        <hr class="subtle-divider">

                        <!-- Material -->
                        <div class="option-row">
                            <label class="option-label">Material</label>
                            <div class="pill-group" id="material-options">
                                <button class="size-pill">Poly-Cotton</button>
                                <button class="size-pill active">Cotton</button>
                                <button class="size-pill">Supima-Cotton</button>
                            </div>
                        </div>

                        <hr class="subtle-divider">

                        <!-- Color -->
                        <div class="option-row">
                            <label class="option-label">Color</label>
                            <div class="color-swatches" id="product-colors">
                                ${colorButtonsHTML}
                                <!-- Dummy extra colors to match layout -->
                                <div class="color-swatch-wrapper"><button class="color-btn" style="background-color: #ef4444;"></button></div>
                                <div class="color-swatch-wrapper"><button class="color-btn" style="background-color: #64748b;"></button></div>
                                <div class="color-swatch-wrapper"><button class="color-btn" style="background-color: #84cc16;"></button></div>
                            </div>
                        </div>

                        <hr class="subtle-divider dashed">

                        <!-- Bullet Points -->
                        <ul class="product-bullets">
                            <li>Small Size <a href="#" class="size-chart-link" style="font-size:0.8rem;">Size Chart</a></li>
                            <li>The product is made up of <strong>Premium Cotton</strong> material.</li>
                        </ul>

                        <!-- Price & Add to Cart -->
                        <div class="price-action-section">
                            <div class="price-display">
                                <strong class="current-price">${config.price}</strong>
                                <del class="old-price">₹1,109</del>
                                <span class="discount-badge">55% OFF</span>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" style="margin-left:8px; cursor:help;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                            </div>

                            <div class="action-row">
                                <div class="quantity-selector" id="quantity-group">
                                    <button class="qty-btn prev">-</button>
                                    <input type="number" value="1" min="1" class="qty-input">
                                    <button class="qty-btn next">+</button>
                                </div>
                                <button class="btn btn-add-cart" id="add-to-cart-btn">Add To Cart</button>
                            </div>

                            <div class="buy-without-customization">
                                Buy this item <strong>without customization</strong> from ₹199
                            </div>
                        </div>

                        <!-- Delivery Box -->
                        <div class="delivery-box">
                            <div class="delivery-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                            </div>
                            <div class="delivery-text">
                                <strong>Express</strong> delivery by <strong>26 February - 28 February</strong>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <style>
                /* New Customizer Layout Styles */
                .customizer-layout-container {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: var(--space-8);
                    padding: var(--space-6) var(--space-4);
                    max-width: 1200px;
                    margin: 0 auto;
                }
                
                @media (min-width: 1024px) {
                    .customizer-layout-container {
                        grid-template-columns: 55% 45%;
                        padding: var(--space-8) 0;
                    }
                }

                /* --- LEFT COLUMN --- */
                .customizer-left-col {
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    background-color: var(--color-white);
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                }

                .canvas-header {
                    background-color: #2b303b;
                    color: white;
                    padding: var(--space-2) var(--space-6);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: var(--space-4);
                    font-size: 0.9rem;
                }

                .ch-label {
                    color: rgba(255,255,255,0.8);
                }

                .ch-checkbox {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    cursor: pointer;
                    font-weight: 500;
                }

                .canvas-container-outer {
                    position: relative;
                    background-color: #ffffff;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: var(--space-6) 0;
                    min-height: 500px;
                }

                .product-preview {
                    position: relative;
                    width: 500px;
                    max-width: 100%;
                    height: 550px;
                }

                .product-base-img {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    position: absolute;
                    top: 0;
                    left: 0;
                    z-index: 1;
                }

                .canvas-wrapper {
                    position: absolute;
                    z-index: 10;
                    border: 1px dashed rgba(0,0,0,0.15);
                }
                
                .canvas-wrapper:hover {
                    border-color: rgba(0,0,0,0.4);
                }

                .canvas-bottom-toolbar {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: var(--space-2);
                    padding: var(--space-3);
                    border-top: 1px solid var(--color-border);
                    background-color: #ffffff;
                }

                .toolbar-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    background-color: #2b303b;
                    color: white;
                    border: none;
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-size: 0.85rem;
                    font-family: inherit;
                    font-weight: 500;
                    cursor: pointer;
                    transition: opacity 0.2s;
                }

                .toolbar-btn:hover {
                    opacity: 0.9;
                }

                .toolbar-btn.disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .toolbar-btn.outline {
                    background-color: white;
                    color: var(--color-dark);
                    border: 1px solid var(--color-border-dark);
                }

                .toolbar-color-input {
                    width: 32px;
                    height: 32px;
                    padding: 0;
                    border: 1px solid var(--color-border);
                    border-radius: 4px;
                    cursor: pointer;
                }

                .toolbar-select {
                    padding: 6px 10px;
                    border-radius: 4px;
                    border: 1px solid var(--color-border);
                    font-family: inherit;
                    font-size: 0.8rem;
                }
                
                .toolbar-btn-icon {
                    background: none;
                    border: 1px solid var(--color-border);
                    border-radius: 4px;
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                }
                .toolbar-btn-icon:hover {
                    background: #f1f5f9;
                }

                /* --- RIGHT COLUMN --- */
                .product-title-full {
                    font-size: 1.5rem;
                    color: #111;
                    font-weight: 600;
                    margin-bottom: var(--space-2);
                    line-height: 1.3;
                }

                .product-rating-stars {
                    margin-bottom: var(--space-6);
                }

                .product-rating-stars .star {
                    color: #e2e8f0;
                    font-size: 1.25rem;
                }

                .product-rating-stars .star.active {
                    color: #fbbf24;
                }
                .product-rating-stars .star.half {
                    color: #fbbf24;
                    position: relative;
                }

                .option-row {
                    display: flex;
                    flex-direction: column;
                    gap: var(--space-2);
                    margin-bottom: var(--space-4);
                }
                
                .option-row.align-center {
                    flex-direction: row;
                    align-items: center;
                    gap: var(--space-6);
                }

                .option-label {
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: #333;
                    min-width: 80px;
                }

                .label-with-link {
                    display: flex;
                    gap: var(--space-2);
                    align-items: center;
                }

                .size-chart-link {
                    font-size: 0.75rem;
                    color: #64748b;
                    text-decoration: underline;
                }

                .checkbox-group {
                    display: flex;
                    gap: var(--space-4);
                }

                .custom-checkbox {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 0.9rem;
                    cursor: pointer;
                }

                .pill-group {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .size-pill {
                    background: white;
                    border: 1px solid #e2e8f0;
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-size: 0.85rem;
                    color: #333;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .size-pill:hover, .size-pill.active {
                    border-color: #d46b4a;
                    color: #111;
                }
                .size-pill.active {
                    border-width: 2px;
                    padding: 7px 15px; /* Adjust for border width change */
                }

                .subtle-divider {
                    border: none;
                    border-top: 1px solid #f1f5f9;
                    margin: var(--space-4) 0;
                }
                .subtle-divider.dashed {
                    border-top: 1px dashed #e2e8f0;
                }

                .color-swatches {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .color-swatch-wrapper {
                    position: relative;
                    width: 28px;
                    height: 28px;
                }

                .color-btn {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    border: 1px solid #e2e8f0;
                    cursor: pointer;
                    box-sizing: border-box;
                }

                .color-btn.active {
                    border: 2px solid #d46b4a;
                }

                .product-bullets {
                    padding-left: 20px;
                    margin-bottom: var(--space-6);
                    font-size: 0.9rem;
                    color: #333;
                    line-height: 1.6;
                }

                .price-display {
                    display: flex;
                    align-items: baseline;
                    gap: var(--space-2);
                    margin-bottom: var(--space-4);
                }

                .current-price {
                    font-size: 1.75rem;
                    font-weight: 700;
                    color: #111;
                }

                .old-price {
                    font-size: 1rem;
                    color: #64748b;
                }

                .discount-badge {
                    color: var(--color-success);
                    font-weight: 700;
                    font-size: 0.85rem;
                }

                .action-row {
                    display: flex;
                    gap: var(--space-4);
                    margin-bottom: var(--space-4);
                }

                .quantity-selector {
                    display: flex;
                    border: 1px solid #e2e8f0;
                    border-radius: 4px;
                    overflow: hidden;
                    height: 48px;
                }

                .qty-btn {
                    background: #f8f9fa;
                    border: none;
                    padding: 0 15px;
                    font-size: 1.25rem;
                    cursor: pointer;
                    color: #64748b;
                }
                .qty-btn:hover {
                    background: #e2e8f0;
                }

                .qty-input {
                    width: 50px;
                    border: none;
                    border-left: 1px solid #e2e8f0;
                    border-right: 1px solid #e2e8f0;
                    text-align: center;
                    font-size: 1rem;
                    font-family: inherit;
                    -moz-appearance: textfield;
                }
                .qty-input::-webkit-outer-spin-button,
                .qty-input::-webkit-inner-spin-button {
                    -webkit-appearance: none;
                    margin: 0;
                }

                .btn-add-cart {
                    flex-grow: 1;
                    height: 48px;
                    background-color: #d46b4a; /* Rust orange */
                    color: white;
                    font-size: 1.1rem;
                    font-weight: 500;
                    border-radius: 4px;
                }
                .btn-add-cart:hover {
                    background-color: #bc5535;
                }

                .buy-without-customization {
                    border: 1px solid #e2e8f0;
                    padding: var(--space-3);
                    border-radius: 4px;
                    font-size: 0.85rem;
                    color: #333;
                    margin-bottom: var(--space-6);
                }

                .delivery-box {
                    display: flex;
                    align-items: center;
                    gap: var(--space-3);
                    background-color: #f8f9fa;
                    padding: var(--space-4);
                    border-radius: var(--radius-md);
                }

                .delivery-icon {
                    color: #64748b;
                }

                .delivery-text {
                    font-size: 0.9rem;
                    color: #111;
                }
            </style>
        `;
    }

    function initCanvas(config) {
        if (typeof fabric === 'undefined') {
            console.error("Fabric.js is not loaded");
            return;
        }

        // Initialize Fabric.js Canvas to specific product dimensions
        canvas = new fabric.Canvas('product-canvas', {
            width: config.canvasArea.width,
            height: config.canvasArea.height
        });

        // Setup Selection Events
        canvas.on('selection:created', showFormattingTools);
        canvas.on('selection:updated', showFormattingTools);
        canvas.on('selection:cleared', hideFormattingTools);
    }

    function attachEventListeners(config) {
        // Product Color Change
        const productBase = document.querySelector('.product-preview');
        if (config.colors.length > 0) {
            // Using mix-blend mode for base re-coloring
            productBase.style.backgroundColor = config.colors[0].hex;
        }

        const colorBtns = document.querySelectorAll('.color-btn');
        colorBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                colorBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const color = btn.getAttribute('data-color');
                productBase.style.backgroundColor = color;
            });
        });

        // Add Text
        const addTextBtn = document.getElementById('add-text-btn-toolbar');

        if (addTextBtn) {
            addTextBtn.addEventListener('click', () => {
                if (!canvas) return;

                const textObj = new fabric.IText('New Text', {
                    left: 20,
                    top: 20,
                    fontFamily: 'Inter',
                    fill: '#000000',
                    fontSize: 32,
                    cornerColor: '#000000',
                    cornerSize: 10,
                    transparentCorners: false
                });

                canvas.add(textObj);
                canvas.setActiveObject(textObj);
            });
        }

        // Image Upload
        const uploadBtn = document.getElementById('upload-btn');
        const imageUpload = document.getElementById('image-upload');

        if (uploadBtn && imageUpload) {
            uploadBtn.addEventListener('click', () => imageUpload.click());

            imageUpload.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (!file || !canvas) return;

                const reader = new FileReader();
                reader.onload = function (f) {
                    const data = f.target.result;
                    fabric.Image.fromURL(data, function (img) {
                        // Scale down image if it's too big
                        if (img.width > config.canvasArea.width - 20) {
                            img.scaleToWidth(config.canvasArea.width - 20);
                        }

                        img.set({
                            left: 10,
                            top: 10,
                            cornerColor: '#FF5A36',
                            cornerSize: 10,
                            transparentCorners: false
                        });

                        canvas.add(img);
                        canvas.setActiveObject(img);
                    });
                };
                reader.readAsDataURL(file);
                // Clear input so same file can be selected again
                imageUpload.value = '';
            });
        }

        // Formatting tools
        const textColorInput = document.getElementById('text-color');
        const fontFamilySelect = document.getElementById('font-family');
        const deleteBtn = document.getElementById('delete-layer-btn');

        if (textColorInput) {
            textColorInput.addEventListener('input', (e) => {
                const activeObj = canvas.getActiveObject();
                if (activeObj && activeObj.type === 'i-text') {
                    activeObj.set('fill', e.target.value);
                    canvas.renderAll();
                }
            });
        }

        if (fontFamilySelect) {
            fontFamilySelect.addEventListener('change', (e) => {
                const activeObj = canvas.getActiveObject();
                if (activeObj && activeObj.type === 'i-text') {
                    activeObj.set('fontFamily', e.target.value);
                    canvas.renderAll();
                }
            });
        }

        if (deleteBtn) {
            deleteBtn.addEventListener('click', () => {
                let activeObjects = canvas.getActiveObjects();
                if (activeObjects.length) {
                    canvas.discardActiveObject();
                    activeObjects.forEach(function (object) {
                        canvas.remove(object);
                    });
                }
            });
        }

        // Size Selection
        const sizePills = document.querySelectorAll('#size-options .size-pill:not(.disabled)');
        sizePills.forEach(pill => {
            pill.addEventListener('click', () => {
                sizePills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
            });
        });

        // Material Selection
        const materialPills = document.querySelectorAll('#material-options .size-pill');
        materialPills.forEach(pill => {
            pill.addEventListener('click', () => {
                materialPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
            });
        });

        // Quantity Logic
        const qtyInput = document.querySelector('.qty-input');
        const qtyPrev = document.querySelector('.qty-btn.prev');
        const qtyNext = document.querySelector('.qty-btn.next');

        if (qtyInput && qtyPrev && qtyNext) {
            qtyPrev.addEventListener('click', () => {
                let val = parseInt(qtyInput.value) || 1;
                if (val > 1) qtyInput.value = val - 1;
            });
            qtyNext.addEventListener('click', () => {
                let val = parseInt(qtyInput.value) || 1;
                qtyInput.value = val + 1;
            });
        }

        // Add to Cart / Submit to Admin (Simulation)
        const addToCartBtn = document.getElementById('add-to-cart-btn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                // 1. Generate Order ID
                const orderId = 'ORD-' + Math.floor(Math.random() * 1000000);

                // 2. Get Color
                let selectedColor = 'Default';
                const activeColorBtn = document.querySelector('.color-btn.active');
                if (activeColorBtn) {
                    selectedColor = activeColorBtn.getAttribute('data-color');
                } else if (config.colors && config.colors.length > 0) {
                    selectedColor = config.colors[0].hex;
                }

                // 3. Get Size
                let selectedSize = 'Standard';
                const activeSizePill = document.querySelector('#size-options .size-pill.active');
                if (activeSizePill) {
                    selectedSize = activeSizePill.textContent.trim();
                }

                // Get Quantity
                let selectedQuantity = 1;
                const qtyVal = document.querySelector('.qty-input');
                if (qtyVal) {
                    selectedQuantity = parseInt(qtyVal.value) || 1;
                }

                // Get Material
                let selectedMaterial = 'Cotton';
                const activeMaterialPill = document.querySelector('#material-options .size-pill.active');
                if (activeMaterialPill) {
                    selectedMaterial = activeMaterialPill.textContent.trim();
                }

                // 4. Get Design Image (from Fabric canvas context)
                // We use multiplier to get a better quality image
                let designImage = '';
                if (canvas) {
                    designImage = canvas.toDataURL({
                        format: 'png',
                        multiplier: 2
                    });
                }

                // 5. Build Payload object
                const payload = {
                    orderId: orderId,
                    product: config.title,
                    price: config.price,
                    color: selectedColor,
                    size: selectedSize,
                    material: selectedMaterial,
                    quantity: selectedQuantity,
                    designImage: designImage
                };

                console.log("Order Payload Sent to Admin:", payload);

                // 6. Show Admin Confirmation Simulation Modal
                showAdminSubmissionModal(payload);
            });
        }
    }

    // UI Updates based on canvas selection
    function showFormattingTools() {
        if (!canvas) return;
        const activeObj = canvas.getActiveObject();
        const layerActions = document.getElementById('layer-actions');
        if (layerActions) layerActions.style.display = 'block';

        const textFormatting = document.getElementById('text-formatting-tools');
        if (activeObj && activeObj.type === 'i-text' && textFormatting) {
            textFormatting.style.display = 'block';
            const colorInput = document.getElementById('text-color');
            if (colorInput) colorInput.value = activeObj.fill;
            const fontInput = document.getElementById('font-family');
            if (fontInput) fontInput.value = activeObj.fontFamily;
        } else if (textFormatting) {
            textFormatting.style.display = 'none';
        }
    }

    function hideFormattingTools() {
        const textFormatting = document.getElementById('text-formatting-tools');
        const layerActions = document.getElementById('layer-actions');
        if (textFormatting) textFormatting.style.display = 'none';
        if (layerActions) layerActions.style.display = 'none';
    }

    // Modal Simulation for Order Submission
    function showAdminSubmissionModal(payload) {
        // Remove existing if any
        let existingModal = document.getElementById('admin-modal');
        if (existingModal) existingModal.remove();

        const modalHtml = `
            <div id="admin-modal" style="position: fixed; inset: 0; background: rgba(0,0,0,0.8); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 20px;">
                <div style="background: white; border-radius: 12px; max-width: 500px; width: 100%; padding: 30px; box-shadow: 0 20px 40px rgba(0,0,0,0.2);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px poslid #eee; padding-bottom: 20px;">
                        <h2 style="font-size: 1.5rem; color: #111; margin:0;">Order Sent to Admin</h2>
                        <button onclick="document.getElementById('admin-modal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #666;">&times;</button>
                    </div>
                    
                    <div style="margin-bottom: 20px;">
                        <div style="margin-bottom: 10px;"><strong>Order ID:</strong> <span style="color: #FF5A36;">${payload.orderId}</span></div>
                        <div style="margin-bottom: 10px;"><strong>Product:</strong> ${payload.product}</div>
                        <div style="margin-bottom: 10px;"><strong>Quantity:</strong> ${payload.quantity}</div>
                        <div style="margin-bottom: 10px;"><strong>Material:</strong> ${payload.material}</div>
                        <div style="margin-bottom: 10px;"><strong>Color:</strong> <span style="display: inline-block; width: 20px; height: 20px; background-color: ${payload.color}; border: 1px solid #ccc; border-radius: 50%; vertical-align: middle; margin-left: 5px;"></span> (${payload.color})</div>
                        <div style="margin-bottom: 10px;"><strong>Size:</strong> ${payload.size}</div>
                        <div style="margin-bottom: 10px;"><strong>Unit Price:</strong> ${payload.price}</div>
                    </div>
                    
                    <div style="margin-bottom: 20px;">
                        <strong style="display: block; margin-bottom: 10px;">Customer Uploaded / Created Design:</strong>
                        <div style="background: #f8f9fa; border: 1px dashed #ccc; padding: 20px; text-align: center; border-radius: 8px;">
                            ${payload.designImage ? `<img src="${payload.designImage}" style="max-width: 100%; max-height: 200px; object-fit: contain;">` : '<span style="color: #999;">No design provided.</span>'}
                        </div>
                    </div>

                    <button onclick="document.getElementById('admin-modal').remove()" style="width: 100%; padding: 12px; background: #FF5A36; color: white; border: none; border-radius: 6px; font-weight: 600; font-size: 1rem; cursor: pointer;">Close & View More Products</button>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }
});
