#!/usr/bin/env python3
import sys
import json

def main():
    """Simple test script to verify Python is working correctly."""
    result = {
        "status": "success",
        "message": "Python script executed successfully!",
        "environment": sys.version,
        "args": sys.argv[1:] if len(sys.argv) > 1 else []
    }
    
    print(json.dumps(result))
    
if __name__ == "__main__":
    main()