#!/usr/bin/env python3
"""
Generate icon files for the Browser Activity Recorder Chrome extension.
Requires Pillow: pip install Pillow
"""

try:
    from PIL import Image, ImageDraw
    import os
except ImportError:
    print("Pillow is required. Install it with: pip install Pillow")
    exit(1)

def draw_icon(size, is_recording=False):
    """Create an icon image"""
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Draw background
    if is_recording:
        # Red gradient (simplified as solid red)
        draw.rectangle([(0, 0), (size, size)], fill='#ff4444')
    else:
        # Blue gradient (simplified as solid blue)
        draw.rectangle([(0, 0), (size, size)], fill='#4a90e2')
    
    center_x = size // 2
    center_y = size // 2
    radius = int(size * 0.3)
    
    if is_recording:
        # Draw a white circle (record button)
        draw.ellipse(
            [center_x - radius, center_y - radius, 
             center_x + radius, center_y + radius],
            fill='white'
        )
    else:
        # Draw a camera icon
        camera_size = int(size * 0.5)
        x = center_x - camera_size // 2
        y = center_y - camera_size // 2
        
        # Camera body
        draw.rectangle(
            [x, y + int(camera_size * 0.2),
             x + camera_size, y + int(camera_size * 0.8)],
            fill='white'
        )
        
        # Camera lens (dark circle)
        lens_radius = int(radius * 0.7)
        draw.ellipse(
            [center_x - lens_radius, center_y - lens_radius,
             center_x + lens_radius, center_y + lens_radius],
            fill='#333333'
        )
        
        # Flash
        flash_size = int(camera_size * 0.15)
        draw.rectangle(
            [x + int(camera_size * 0.7), y + int(camera_size * 0.1),
             x + int(camera_size * 0.85), y + int(camera_size * 0.25)],
            fill='white'
        )
    
    return img

def generate_all_icons():
    """Generate all required icon files"""
    sizes = [16, 48, 128]
    
    # Ensure icons directory exists
    icons_dir = os.path.join(os.path.dirname(__file__), '..', 'icons')
    os.makedirs(icons_dir, exist_ok=True)
    
    # Generate normal icons
    for size in sizes:
        img = draw_icon(size, is_recording=False)
        filename = os.path.join(icons_dir, f'icon{size}.png')
        img.save(filename, 'PNG')
        print(f'Generated icons/icon{size}.png')
    
    # Generate recording icons
    for size in sizes:
        img = draw_icon(size, is_recording=True)
        filename = os.path.join(icons_dir, f'icon{size}-recording.png')
        img.save(filename, 'PNG')
        print(f'Generated icons/icon{size}-recording.png')
    
    print('\nAll icons generated successfully!')

if __name__ == '__main__':
    generate_all_icons()

