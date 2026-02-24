import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Hero href
content = content.replace('href="#customizer"', 'href="#customizer?product=tshirt"')

# 2. Featured items
content = re.sub(r'(Premium Graphic T-Shirt.*?onclick="window\.location\.hash=\')(#customizer)(\')', r'\g<1>\g<2>?product=tshirt\g<3>', content, flags=re.DOTALL)
content = re.sub(r'(Abstract Art Ceramic Mug.*?onclick="window\.location\.hash=\')(#customizer)(\')', r'\g<1>\g<2>?product=mug\g<3>', content, flags=re.DOTALL)
content = re.sub(r'(Slim Fit Mobile Case.*?onclick="window\.location\.hash=\')(#customizer)(\')', r'\g<1>\g<2>?product=case\g<3>', content, flags=re.DOTALL)
content = re.sub(r'(Classic Winter Hoodie.*?onclick="window\.location\.hash=\')(#customizer)(\')', r'\g<1>\g<2>?product=hoodie\g<3>', content, flags=re.DOTALL)

# 3. Categories Mapping
cat_mapping = {
    'T-Shirts': 'tshirt',
    'Hoodies': 'hoodie',
    'Mobile Cases': 'case',
    'Mugs': 'mug',
    'Sipper Bottles': 'bottle',
    'Mousepads': 'mousepad',
    'Diaries': 'diary',
    'Keychains': 'keychain'
}

for cat, prod in cat_mapping.items():
    pattern = rf'(<h3>{cat}</h3>.*?onclick="window\.location\.hash=\')(#customizer)(\')'
    content = re.sub(pattern, rf'\g<1>\g<2>?product={prod}\g<3>', content, flags=re.DOTALL)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Done")
