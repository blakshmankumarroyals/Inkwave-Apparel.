import re

with open('js/mugcustomizer.js', 'r', encoding='utf-8') as f:
    code = f.read()

replacements = {
    'customizer-mount': 'mugcustomizer-mount',
    'app:enter-customizer': 'app:enter-mugcustomizer',
    'product-base': 'mug-product-base',
    'product-canvas': 'mug-product-canvas',
    'upload-btn': 'mug-upload-btn',
    'image-upload': 'mug-image-upload',
    'add-text-btn-toolbar': 'mug-add-text-btn',
    'text-formatting-tools': 'mug-text-formatting-tools',
    'text-color': 'mug-text-color',
    'font-family': 'mug-font-family',
    'layer-actions': 'mug-layer-actions',
    'delete-layer-btn': 'mug-delete-layer-btn',
    'size-options': 'mug-size-options',
    'material-options': 'mug-material-options',
    'product-colors': 'mug-product-colors',
    'quantity-group': 'mug-quantity-group',
    'add-to-cart-btn': 'mug-add-to-cart-btn',
    "productType = 'tshirt'": "productType = 'mug'"
}

for k, v in replacements.items():
    code = code.replace(k, v)

with open('js/mugcustomizer.js', 'w', encoding='utf-8') as f:
    f.write(code)
