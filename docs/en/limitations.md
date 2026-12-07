# Limitations, security and scientific claim boundaries

**Research:** one-class litter detector, not material categorization, segmentation or geospatial hotspots. TACO contains small partially occluded objects, varied environments and potentially inconsistent source annotations; external drone and independent-domain performance is unmeasured. Fixed source hash split alone cannot rule out near-duplicate scene/camera leakage. V8.2 notes historical test exposure, while V9.2 final independent held-out metrics are absent.

**Engineering:** an actual one-image local inferencing demonstration exists; not a production-scale benchmark. Frontend export JSON/PNG functions are coded, but automated cross-browser/E2E test evidence is missing. Status API checks model file existence but not successful model load. ONNX export does not imply output parity. Frontend has `package-lock.json`, backend dependency versions are ranges, and fresh-machine restore isn't documented as already passed.

**Security/privacy:** no authentication, rate limiting, TLS, firewall exposure controls beyond localhost bind, malicious-file scanning or production security testing. Files can contain people, location or copyrighted material; no automatic permission exists to redistribute. PyTorch checkpoint loading must be restricted to trusted checksummed files. Do not expose the current API to the public internet.

**Legal:** project `LICENSE` remains a placeholder, thus **no explicit reuse license grant** for this project's original code. TACO toolkit MIT does not automatically grant unrestricted photo rights. Source image metadata contains None/CC/ODBL; individually review rights and credit for photos checked into assets. Review Ultralytics/pretrained weight distribution terms before sharing binaries.

**Unsupported claims:** “real GPS hotspot”, “production-ready”, “V9.2 held-out mAP 34.44%”, “all TACO images freely reusable”, “real-time throughput” and “70.8% accuracy”. The latter is **mean confidence on one image**; 2675 ms is one measured request latency, not benchmark FPS.
