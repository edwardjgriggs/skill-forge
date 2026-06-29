#!/usr/bin/env python3
"""
Compliance helper for {{name}}.
Useful for parsing exports or generating evidence summary stubs.
"""

def map_artifact(artifact_name: str, control: str):
    print(f"Map {artifact_name} -> {control} (customize logic)")

if __name__ == "__main__":
    map_artifact("example-export.csv", "AC-2")