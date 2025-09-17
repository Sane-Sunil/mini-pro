import subprocess
import time

php_script = r'C:\xampp\htdocs\web\api\sync.php'

while True:
    try:
        result = subprocess.run(
            [r'C:\xampp\php\php-win.exe', php_script],
            capture_output=True,
            text=True
        )
        print(f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] Output:\n{result.stdout.strip()}")
        if result.stderr:
            print(f"Error:\n{result.stderr.strip()}")
    except Exception as e:
        print(f"Exception occurred: {e}")
    
    time.sleep(1)
