SHELL := /bin/bash
.DEFAULT_GOAL := help

STEP := $(firstword $(filter 1 2 3 4 5 6,$(MAKECMDGOALS)))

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
# Empty means the workflows use the checked-in fixed registry.
DATASET_IDS ?=
CATALOG_RUN_ID ?=
IMAGE ?= nipreps/fmriprep:25.2.8
STORAGE_ROOT ?= /mnt/stroke-fm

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

# Step 5: foundation-model pretraining
TRAIN_MODE ?= smoke
DATA_ROOT ?= $(STORAGE_ROOT)/tensors
OUTPUT_ROOT ?= $(STORAGE_ROOT)/runs/foundation
EPOCHS ?= 1
NPROC_PER_NODE ?= 1
MODEL_CONFIG ?= base

# Step 6: stroke-cohort validation and fine-tuning
FINETUNE_MODE ?= smoke
EXPERIMENT ?= all
VALIDATION_SCHEME ?= holdout
FOLDS ?= 5
TENSOR_ROOT ?= $(STORAGE_ROOT)/tensors/fmriprep
BIDS_ROOT ?= $(STORAGE_ROOT)/bids
FOUNDATION_CHECKPOINT ?= $(STORAGE_ROOT)/runs/foundation/last.pt
FINETUNE_OUTPUT_ROOT ?= $(STORAGE_ROOT)/runs/stroke-finetune
FINETUNE_EPOCHS ?= 20
BATCH_SIZE ?= 4
LEARNING_RATE ?= 0.0001
FREEZE_ENCODER ?= false

.PHONY: help run 1 2 3 4 5 6

help:
	@echo 'Usage:'
	@echo '  make run 1    trigger 01-openneuro-catalog.yml'
	@echo '  make run 2    trigger 02-openneuro-production.yml'
	@echo '  make run 3    trigger 03-fmriprep-cifti.yml'
	@echo '  make run 4    trigger 04-preprocess-fmri.yml'
	@echo '  make run 5    trigger 05-train-foundation.yml'
	@echo '  make run 6    trigger 06-stroke-finetune.yml'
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
	@echo '  make run 6 FINETUNE_MODE=production EXPERIMENT=ds004884-wab-aq VALIDATION_SCHEME=kfold'

run:
	@if [[ -z "$(STEP)" ]]; then \
		echo "Usage: make run <1|2|3|4|5|6> [VARIABLE=value ...]" >&2; \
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
			"data_root=$(DATA_ROOT)" \
			"output_root=$(OUTPUT_ROOT)" \
			"epochs=$(EPOCHS)" \
			"nproc_per_node=$(NPROC_PER_NODE)" \
			"model_config=$(MODEL_CONFIG)" \
			$(EXTRA_INPUTS) $(RUN_FLAGS) ;; \
		6) scripts/pipeline/06-stroke-finetune.sh \
			"mode=$(FINETUNE_MODE)" \
			"experiment=$(EXPERIMENT)" \
			"validation_scheme=$(VALIDATION_SCHEME)" \
			"folds=$(FOLDS)" \
			"storage_root=$(STORAGE_ROOT)" \
			"tensor_root=$(TENSOR_ROOT)" \
			"bids_root=$(BIDS_ROOT)" \
			"foundation_checkpoint=$(FOUNDATION_CHECKPOINT)" \
			"output_root=$(FINETUNE_OUTPUT_ROOT)" \
			"epochs=$(FINETUNE_EPOCHS)" \
			"batch_size=$(BATCH_SIZE)" \
			"learning_rate=$(LEARNING_RATE)" \
			"freeze_encoder=$(FREEZE_ENCODER)" \
			$(EXTRA_INPUTS) $(RUN_FLAGS) ;; \
	esac

1 2 3 4 5 6:
	@:
