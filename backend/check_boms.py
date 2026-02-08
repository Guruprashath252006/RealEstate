import os

def check_bom(filepath):
    try:
        with open(filepath, 'rb') as f:
            header = f.read(2)
            if header == b'\xff\xfe':
                print(f"FOUND BOM: {filepath}")
            elif header == b'\xfe\xff':
                 print(f"FOUND BOM (BE): {filepath}")
            elif header.startswith(b'\xef\xbb\xbf'):
                 print(f"FOUND UTF-8 BOM: {filepath}")
    except Exception as e:
        print(f"Error reading {filepath}: {e}")

for root, dirs, files in os.walk('.'):
    for file in files:
        if file.endswith('.py'):
            check_bom(os.path.join(root, file))
