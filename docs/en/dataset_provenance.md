# Dataset provenance and re-acquisition

## Canonical original dataset and working mirror
TACO (**Trash Annotations in Context**) is the source dataset created by Pedro F. Proença and Pedro Simões. Official project repository: https://github.com/pedropro/TACO. Research paper: https://arxiv.org/abs/2003.06975. Historic **Zenodo v0.2 archive**: https://zenodo.org/records/3354286. This project uses the working Kaggle snapshot https://www.kaggle.com/datasets/loliwibu/litterhotspot-dataset, mounted at `/kaggle/input/datasets/loliwibu/litterhotspot-dataset`. **Kaggle version ID, public access, dataset-specific license and acquisition date are not independently confirmed.**

Zenodo v0.2 lists `TACO.zip` about 1.1 GB and MD5 `5c674548402b142d5a27a1f7b6a653f3`. That digest belongs to **that historical Zenodo file**, not the user's local ZIP or the Kaggle revision. No verified byte identity among these copies is available.

## Observed data and licensing
The committed V9.2 notebook outputs show **1,500 images, 4,784 annotations, 60 original COCO classes**, transformed into the single model class `0:litter`. Geometry QA shows 4,777 valid boxes, 7 minor-clipped boxes, 0 unresolved; two annotation-ID collision groups were logged. Licenses recorded in notebook image metadata: `None: 715`, `CC: 319`, `ODBL (c) OpenLitterMap & Contributors: 466`. These are metadata counts, **not** permissions for unrestricted distribution. The upstream toolkit code is MIT-licensed, which does not convey rights for every photo and annotation. Conduct per-image attribution and terms checks before redistribution.

The checked-in sample `assets/examples/day50_taco_real_sample.jpg` is recorded as sourced from `D:\\porto\\100 day\\Environment_Datasets\\Day44_RiverTrash_Detector\\_LOCAL_LABEL_INSPECTION\\single_image\\TACO\\data\\batch_2\\000035.JPG`, in `assets/examples/day50_taco_sample_manifest.json`. This **must not** be silently re-attributed to the Day50 ZIP.

## Storage and backup
`docs/DATASET_REGISTRY.md` records local candidates `D:\\porto\\100 day\\Environment_Datasets\\Day50_LitterHotspot\\TACO.zip`, `Day50_Kaggle_Dataset.zip`, `field_survey_gps_TEMPLATE.csv`, `field_survey_SYNTHETIC_DEMO.csv`. Their current existence, sizes and hashes were **not checked** on the user's computer in this documentation audit. Kaggle outputs are under `/kaggle/working/day50_litterhotspot_v92`. V8.2/V9.2 experimental ZIPs are saved locally, **not** committed to Git. A physically independent second backup is **unverified**.

## Recovery preference
First inspect the local archives and SHA-256; second check a separate backup drive/cloud copy with hashes; third use the correct Kaggle dataset **version**, fourth consult upstream TACO and `python download.py`, and finally consider a verified Zenodo archive **only after checking version equivalence**. Preserve `annotations.json` and source image identities. Recheck 1,500 images, 4,784 annotations, order of classes and the frozen split before retraining.

**Do not claim GIS hotspot reconstruction:** the template GPS CSV is not measurements and the synthetic demo is explicitly not a real survey. Record source URL, version, date, annotation/image/checkpoint SHA-256, permissions, storage and backup hash in an external manifest. [Dataset card](dataset_card.md) · [Recovery](recovery.md).
