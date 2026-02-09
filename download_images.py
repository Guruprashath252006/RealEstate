import requests
import os

urls = [
    ("backend/media/seed/home1.jpg", "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"),
    ("backend/media/seed/home2.jpg", "https://images.unsplash.com/photo-1600596542815-2a4d9fce80c5?w=800&q=80"),
    ("backend/media/seed/home3.jpg", "https://images.unsplash.com/photo-1515263487990-61b07816b324?w=800&q=80"),
    ("backend/media/seed/home4.jpg", "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"),
]

for path, url in urls:
    print(f"Downloading {url} to {path}...")
    try:
        r = requests.get(url, allow_redirects=True)
        r.raise_for_status()
        with open(path, 'wb') as f:
            f.write(r.content)
        print("Success.")
    except Exception as e:
        print(f"Failed: {e}")
