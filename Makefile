SHELL := /bin/bash
.DEFAULT_GOAL := help

STEP := $(firstword $(filter 1 2 3 4 5,$(MAKECMDGOALS)))

WATCH ?= 0
DRY_RUN ?= 0
EXTRA_INPUTS ?=

RUN_FLAGS :=
ifneq ($(filter 1 true yes,$(WATCH)),)
RUN_FLAGS += --watch
endif
ifneq ($(filter 1 true yes,$(DRY_RUN)),)
RUN_FLAGS += --dry-run
endif

# Shared workflow inputs. Override on the command line, for example:
# make run 3 DATASET_IDS=ds000001,ds000002 DRY_RUN=1
REGISTRY_DATASET_IDS := $(shell scripts/openneuro-dataset-ids.sh)
DATASET_IDS ?= $(REGISTRY_DATASET_IDS)
CATALOG_RUN_ID ?=
IMAGE ?= nipreps/fmriprep:25.2.8
STORAGE_ROOT ?= /mnt/stroke-ai

# Step 1: OpenNeuro catalogue
CATALOG_DATASET_IDS ?= $(DATASET_IDS)
CATALOG_MAX_DATASETS ?=
CATALOG_WORKERS ?= 4
CATALOG_SHARD_GB ?= 25

# Step 2: corpus-scale production preprocessing
PRODUCTION_MAX_DATASETS ?=
DATASETS_PER_JOB ?= 1
NPROCS ?= 16
OMP_NTHREADS ?= 8
DOWNLOAD_WORKERS ?= 4
CLEANUP_WORK ?= true
SKIP_EXISTING ?= true

# Step 3: targeted fMRIPrep
PARTICIPANT_LABEL ?=

# Step 4: derivative preprocessing
PREPROCESS_MODE ?= smoke
MAX_FILES_PER_DATASET ?=
PREPROCESS_SHARD_GB ?= 5

# Step 5: model training
TRAIN_MODE ?= smoke
MODEL_REPOSITORY ?= hieudoanm/stroke.model
MODEL_REF ?= master
DATA_ROOT ?= /mnt/stroke-ai/tensors
OUTPUT_ROOT ?= /mnt/stroke-ai/runs
EPOCHS ?= 1
NPROC_PER_NODE ?= 1
MODEL_CONFIG ?= base

.PHONY: help run 1 2 3 4 5

help:
	@echo 'Usage:'
	@echo '  make run 1    trigger 01-openneuro-catalog.yml'
	@echo '  make run 2    trigger 02-openneuro-production.yml'
	@echo '  make run 3    trigger 03-fmriprep-cifti.yml'
	@echo '  make run 4    trigger 04-preprocess-fmri.yml'
	@echo '  make run 5    trigger 05-train-foundation.yml'
	@echo ''
	@echo 'Preview without dispatching:'
	@echo '  make run 1 DRY_RUN=1'
	@echo ''
	@echo 'Watch the dispatched run:'
	@echo '  make run 1 WATCH=1'
	@echo ''
	@echo 'Override workflow inputs with make variables or EXTRA_INPUTS:'
	@echo '  make run 3 DATASET_IDS=ds000001,ds000002 DRY_RUN=1'
	@echo "  make run 4 PREPROCESS_MODE=production EXTRA_INPUTS='max_files_per_dataset=2'"

run:
	@if [[ -z "$(STEP)" ]]; then \
		echo "Usage: make run <1|2|3|4|5> [VARIABLE=value ...]" >&2; \
		exit 2; \
	fi; \
	case "$(STEP)" in \
		1) scripts/pipeline/01-openneuro-catalog.sh \
			"max_datasets=$(CATALOG_MAX_DATASETS)" \
			"dataset_ids=$(CATALOG_DATASET_IDS)" \
			"workers=$(CATALOG_WORKERS)" \
			"shard_gb=$(CATALOG_SHARD_GB)" \
			$(EXTRA_INPUTS) $(RUN_FLAGS) ;; \
		2) scripts/pipeline/02-openneuro-production.sh \
			"catalog_run_id=$(CATALOG_RUN_ID)" \
			"dataset_ids=$(DATASET_IDS)" \
			"max_datasets=$(PRODUCTION_MAX_DATASETS)" \
			"datasets_per_job=$(DATASETS_PER_JOB)" \
			"image=$(IMAGE)" \
			"storage_root=$(STORAGE_ROOT)" \
			"nprocs=$(NPROCS)" \
			"omp_nthreads=$(OMP_NTHREADS)" \
			"download_workers=$(DOWNLOAD_WORKERS)" \
			"cleanup_work=$(CLEANUP_WORK)" \
			"skip_existing=$(SKIP_EXISTING)" \
			$(EXTRA_INPUTS) $(RUN_FLAGS) ;; \
		3) scripts/pipeline/03-fmriprep-cifti.sh \
			"dataset_ids=$(DATASET_IDS)" \
			"image=$(IMAGE)" \
			"storage_root=$(STORAGE_ROOT)" \
			"participant_label=$(PARTICIPANT_LABEL)" \
			"nprocs=$(NPROCS)" \
			"omp_nthreads=$(OMP_NTHREADS)" \
			"download_workers=$(DOWNLOAD_WORKERS)" \
			$(EXTRA_INPUTS) $(RUN_FLAGS) ;; \
		4) scripts/pipeline/04-preprocess-fmri.sh \
			"mode=$(PREPROCESS_MODE)" \
			"dataset_ids=$(DATASET_IDS)" \
			"catalog_run_id=$(CATALOG_RUN_ID)" \
			"max_files_per_dataset=$(MAX_FILES_PER_DATASET)" \
			"shard_gb=$(PREPROCESS_SHARD_GB)" \
			"storage_root=$(STORAGE_ROOT)" \
			$(EXTRA_INPUTS) $(RUN_FLAGS) ;; \
		5) scripts/pipeline/05-train-foundation.sh \
			"mode=$(TRAIN_MODE)" \
			"model_repository=$(MODEL_REPOSITORY)" \
			"model_ref=$(MODEL_REF)" \
			"data_root=$(DATA_ROOT)" \
			"output_root=$(OUTPUT_ROOT)" \
			"epochs=$(EPOCHS)" \
			"nproc_per_node=$(NPROC_PER_NODE)" \
			"model_config=$(MODEL_CONFIG)" \
			$(EXTRA_INPUTS) $(RUN_FLAGS) ;; \
	esac

1 2 3 4 5:
	@:
