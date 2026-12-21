"""Check presence/completeness of evidence, never actual certification or signature.

Read a private lab report. Do not fetch evidence, upload data, or authorize release.
Exit 0 = structurally complete for independent human review only.
Exit 2 = incomplete; exit 1 = invalid input/usage.
"""
import argparse
import json
import re
import sys
from pathlib import Path

IDS = {f"LAB-{i:02}" for i in range(1, 15)}

def nonempty(x):
    return isinstance(x, str) and bool(x.strip())

def check(report):
    if not isinstance(report, dict) or report.get("schema") != "oms-lab-results-v1":
        return ["schema invalid"]
    missing = []
    if report.get("status") != "READY_FOR_REVIEW":
        missing.append("status must be READY_FOR_REVIEW")
    if report.get("target") != "Windows 11 x64":
        missing.append("target not supported by this report schema")
    if not re.fullmatch(r"[a-fA-F0-9]{40}", str(report.get("source_commit", ""))):
        missing.append("source commit missing or invalid")
    builds = report.get("windows_builds")
    if not isinstance(builds, list) or not builds or any(
        type(b) is not int or b < 22000 for b in builds
    ):
        missing.append("Windows 11 build list missing or invalid")
    hashes = report.get("signed_package_sha256")
    if not isinstance(hashes, dict) or len(hashes) != 3 or not all(
        isinstance(k, str) and re.fullmatch(r"[A-Za-z0-9_-]+\.(inf|sys|cat)", k, re.I)
        and isinstance(v, str) and re.fullmatch(r"[a-fA-F0-9]{64}", v)
        and len(set(v.lower())) > 1 for k,v in hashes.items()
    ) or not (
        {k.rsplit(".",1)[-1].lower() for k in hashes} == {"inf","sys","cat"}
        and len({k.lower() for k in hashes}) == 3
        and {"omsaudio.sys","omsaudio.cat"} <= {k.lower() for k in hashes}
    ):
        missing.append("three exact approved package hashes required")
    for field in ("hlk_report_reference", "microsoft_approval_reference", "reviewer_role"):
        if not nonempty(report.get(field)):
            missing.append(f"{field} missing")
    tests = report.get("tests")
    if not isinstance(tests, list) or any(not isinstance(t, dict) for t in tests):
        return missing + ["tests missing or invalid"]
    ids = [t.get("id") for t in tests]
    if any(not isinstance(i,str) for i in ids) or set(ids) != IDS or len(ids) != len(IDS):
        missing.append("exactly fourteen distinct test IDs required")
    for t in tests:
        ident = t.get("id")
        evidence = t.get("evidence")
        if t.get("status") != "PASS" or not isinstance(evidence, list) or not evidence or not all(nonempty(e) for e in evidence) or not nonempty(t.get("notes")):
            missing.append(f"{ident}: PASS, evidence references and notes required")
    return missing

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report", type=Path)
    parser.add_argument("--expect-incomplete", action="store_true", help="Fixture test: succeeds only if report is incomplete")
    args = parser.parse_args()
    try:
        report = json.loads(args.report.read_text(encoding="utf-8"))
    except (OSError,ValueError) as e:
        print(f"Invalid report: {e}",file=sys.stderr)
        return 1
    errors = check(report)
    if errors:
        print(f"INCOMPLETE: {len(errors)} items. No release authorization.")
        for e in errors:
            print(e)
        return 0 if args.expect_incomplete else 2
    if args.expect_incomplete:
        print("Unexpected complete fixture",file=sys.stderr)
        return 1
    print("Structurally complete only; a qualified reviewer must verify all evidence and signatures. No release authorization.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
