import type { Metadata } from 'next';
import type { FC } from 'react';
import type { IconType } from 'react-icons';
import {
  PiArrowRight,
  PiBrain,
  PiCheckCircle,
  PiCloudArrowDown,
  PiCube,
  PiDatabase,
  PiDownloadSimple,
  PiFileZip,
  PiGraph,
  PiPackage,
  PiRocketLaunch,
  PiScan,
  PiShieldCheck,
  PiTimer,
  PiWarning,
} from 'react-icons/pi';
import CTA from '@/components/molecules/CTA';
import Features from '@/components/molecules/Features';
import Hero from '@/components/molecules/Hero';
import OperationsSection from '@/components/molecules/OperationsSection';
import SectionHead from '@/components/molecules/SectionHead';
import Terminal from '@/components/molecules/Terminal';

export const metadata: Metadata = {
  title: 'OpenNeuro fMRI pipeline and foundation model',
  description:
    'Catalogue OpenNeuro fMRI data, train a masked spatiotemporal foundation model, validate stroke cohorts, and download verified model artifacts.',
  alternates: { canonical: '/' },
};

const REPOSITORY = 'https://github.com/hieudoanm/stroke.fm';
const ACTIONS = `${REPOSITORY}/actions`;
const RELEASES = `${REPOSITORY}/releases`;
const SOURCE_ZIP = `${REPOSITORY}/archive/refs/heads/master.zip`;

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Catalogue',
    body: 'Inventory the fixed OpenNeuro dataset registry and classify raw BOLD, derivative BOLD, and fsLR CIFTI files.',
    icon: PiGraph,
  },
  {
    step: '02',
    title: 'Produce',
    body: 'Download complete BIDS datasets and run corpus-scale fMRIPrep preprocessing on large-storage runners.',
    icon: PiScan,
  },
  {
    step: '03',
    title: 'Target',
    body: 'Run targeted fMRIPrep for explicit datasets, participants, reruns, and debugging pilots.',
    icon: PiCloudArrowDown,
  },
  {
    step: '04',
    title: 'Tensorize',
    body: 'Resample derivative inputs, normalize each grayordinate, and write fixed 16-frame NPZ windows.',
    icon: PiDatabase,
  },
  {
    step: '05',
    title: 'Pretrain',
    body: 'Train the masked spatiotemporal transformer over broad fMRI windows with torchrun.',
    icon: PiBrain,
  },
  {
    step: '06',
    title: 'Validate',
    body: 'Fine-tune and evaluate participant-disjoint stroke cohorts, then inspect the ds004498 longitudinal case study.',
    icon: PiShieldCheck,
  },
];

const HeroPipeline: FC = () => (
  <div className="card border-base-300 bg-base-100 border p-5 shadow-sm">
    <div className="mb-4 flex items-center justify-between gap-4">
      <div>
        <p className="text-base-content/50 m-0 text-xs font-semibold tracking-wide uppercase">
          Production path
        </p>
        <h2 className="text-base-content m-0 mt-1 text-xl font-bold">
          Public fMRI in. Validated model out.
        </h2>
      </div>
      <div className="bg-primary/10 text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
        <PiRocketLaunch className="h-6 w-6" aria-hidden="true" />
      </div>
    </div>
    <ol className="m-0 flex list-none flex-col gap-3 p-0">
      {PIPELINE_STAGES.map((stage, index) => (
        <li key={stage.step} className="flex items-center gap-3">
          <span className="bg-primary text-primary-content flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums">
            {index + 1}
          </span>
          <span className="text-base-content min-w-0 flex-1 truncate text-sm font-semibold">
            {stage.title}
          </span>
          {index < PIPELINE_STAGES.length - 1 && (
            <PiArrowRight
              className="text-base-content/30 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
          )}
        </li>
      ))}
    </ol>
  </div>
);

const PipelineSection: FC = () => (
  <section id="pipeline" className="bg-base-200 py-20">
    <div className="mx-auto w-full max-w-6xl px-5">
      <SectionHead
        title="One controlled path from public fMRI to validated stroke adaptations"
        description="GitHub Actions is the control plane. Heavy downloads, fMRIPrep, storage, GPU training, and cohort validation stay on explicit production runners."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {PIPELINE_STAGES.map((stage) => (
          <article
            key={stage.step}
            className="card border-base-300 bg-base-100 border p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="bg-primary/10 text-primary flex h-11 w-11 items-center justify-center rounded-xl">
                <stage.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="text-base-content/30 text-3xl font-bold tabular-nums">
                {stage.step}
              </span>
            </div>
            <h3 className="text-base-content m-0 text-xl font-bold">
              {stage.title}
            </h3>
            <p className="text-base-content/60 mt-3 mb-0 text-sm leading-6">
              {stage.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const DownloadPanel: FC = () => (
  <div className="card border-base-300 bg-base-100 border p-6 shadow-sm">
    <div className="flex items-start justify-between gap-5">
      <div>
        <p className="text-base-content/50 m-0 text-xs font-semibold tracking-wide uppercase">
          Checkpoint status
        </p>
        <h2 className="text-base-content m-0 mt-2 text-2xl font-bold">
          First validated release pending
        </h2>
      </div>
      <div className="bg-base-200 text-base-content flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
        <PiWarning className="h-6 w-6" aria-hidden="true" />
      </div>
    </div>
    <p className="text-base-content/60 mt-4 mb-0 text-sm leading-6">
      The architecture, configs, training code, and validation workflow are
      public. Pretrained weights will be attached to GitHub Releases only after
      corpus training and participant-disjoint stroke validation complete.
    </p>
    <div className="border-base-300 mt-5 grid gap-3 border-t pt-5 sm:grid-cols-2">
      <div>
        <p className="text-base-content/50 m-0 text-xs">Input shape</p>
        <p className="text-base-content m-0 mt-1 font-bold tabular-nums">
          91,282 × 16
        </p>
      </div>
      <div>
        <p className="text-base-content/50 m-0 text-xs">Objective</p>
        <p className="text-base-content m-0 mt-1 font-bold">
          Masked reconstruction
        </p>
      </div>
    </div>
  </div>
);

interface DownloadCardProps {
  title: string;
  status: string;
  body: string;
  action: string;
  href: string;
  icon: IconType;
  available: boolean;
}

const DownloadCard: FC<DownloadCardProps> = ({
  title,
  status,
  body,
  action,
  href,
  icon: Icon,
  available,
}) => (
  <article className="card border-base-300 bg-base-100 flex border p-6">
    <div className="flex items-start justify-between gap-4">
      <div className="bg-primary/10 text-primary flex h-11 w-11 items-center justify-center rounded-xl">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <span
        className={`badge badge-lg ${
          available ? 'badge-neutral text-neutral-content' : 'badge-outline'
        }`}>
        {status}
      </span>
    </div>
    <h3 className="text-base-content m-0 mt-5 text-xl font-bold">{title}</h3>
    <p className="text-base-content/60 mt-3 mb-0 flex-1 text-sm leading-6">
      {body}
    </p>
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="btn btn-primary mt-6 w-full">
      <PiDownloadSimple className="h-4 w-4" aria-hidden="true" />
      {action}
    </a>
  </article>
);

const DownloadSection: FC = () => (
  <section id="download" className="py-20">
    <div className="mx-auto w-full max-w-6xl px-5">
      <SectionHead
        title="Download the model artifacts honestly"
        description="Model weights, source, and development environment are separated so downstream users do not need training infrastructure just to inspect the model."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <DownloadCard
          title="Pretrained checkpoint"
          status="pending"
          body="The first foundation checkpoint will be published after corpus training, holdout checks, stroke-cohort validation, and artifact review. No validated public weights exist yet."
          action="Open releases"
          href={RELEASES}
          icon={PiCube}
          available={false}
        />
        <DownloadCard
          title="Source archive"
          status="available"
          body="Download the current master branch as a ZIP, including pipeline, model implementation, training and fine-tuning entry points, configs, tests, and documentation."
          action="Download ZIP"
          href={SOURCE_ZIP}
          icon={PiFileZip}
          available
        />
        <DownloadCard
          title="Development checkout"
          status="available"
          body="Clone the monorepo and use uv for reproducible pipeline and model environments. Lockfiles pin runtime and development dependencies."
          action="Open repository"
          href={REPOSITORY}
          icon={PiPackage}
          available
        />
      </div>
    </div>
  </section>
);

const ModelSection: FC = () => (
  <section id="model" className="bg-base-200 py-20">
    <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1fr_1fr]">
      <div>
        <h2 className="text-base-content m-0 text-3xl leading-tight font-bold tracking-normal text-balance">
          A masked autoencoder over space-time fMRI patches
        </h2>
        <p className="text-base-content/60 mt-4 text-lg">
          Windows are tokenized across contiguous grayordinate groups and
          two-frame temporal patches. The encoder is then adapted with explicit
          participant-disjoint validation rather than implicit corpus leakage.
        </p>
        <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0">
          {[
            'fsLR-oriented channel ordering with padded spatial patches',
            'validity-aware reconstruction for incomplete windows',
            'covariate-aware stroke outcome heads with lesion summaries',
            'regression, classification, and longitudinal case-study evaluation paths',
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <PiCheckCircle
                className="text-primary mt-0.5 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
              <span className="text-base-content/70 text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <DownloadPanel />
    </div>
  </section>
);

const WorkflowsSection: FC = () => (
  <section id="workflows" className="py-20">
    <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr]">
      <div>
        <h2 className="text-base-content m-0 text-3xl leading-tight font-bold tracking-normal text-balance">
          Trigger the exact workflow you need
        </h2>
        <p className="text-base-content/60 mt-4 text-lg">
          The repository includes GitHub CLI wrappers for every dispatchable
          workflow. Dry-run a production command first, then watch the run
          without opening the Actions interface.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="table-sm table">
            <thead>
              <tr>
                <th>Workflow</th>
                <th>Runner</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">Catalogue</td>
                <td>ubuntu-latest</td>
              </tr>
              <tr>
                <td className="font-semibold">fMRIPrep production</td>
                <td>self-hosted, linux, x64, large-storage</td>
              </tr>
              <tr>
                <td className="font-semibold">Foundation training</td>
                <td>self-hosted GPU runner</td>
              </tr>
              <tr>
                <td className="font-semibold">Stroke validation</td>
                <td>self-hosted GPU runner</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <Terminal
        lines={[
          '$ make run 1 DRY_RUN=1',
          '$ make run 4 PREPROCESS_MODE=smoke DATASET_IDS=ds000001 WATCH=1',
          '$ make run 5 TRAIN_MODE=smoke EPOCHS=1 WATCH=1',
          '$ make run 6 FINETUNE_MODE=smoke DRY_RUN=1',
        ]}
      />
    </div>
  </section>
);

const Home: FC = () => (
  <main>
    <Hero
      title="OpenNeuro fMRI infrastructure for a validated stroke foundation model."
      description="stroke.fm inventories 960 fixed OpenNeuro fMRI datasets, orchestrates reproducible fsLR CIFTI preprocessing, trains a masked spatiotemporal transformer, and validates stroke cohorts before release."
      primary={{ label: 'Open GitHub Actions', href: ACTIONS, external: true }}
      secondary={{ label: 'Download artifacts', href: '#download' }}
      stats={[
        { value: '960', label: 'fMRI datasets' },
        { value: '44k', label: 'participants' },
        { value: '0', label: 'public checkpoints yet' },
      ]}>
      <HeroPipeline />
    </Hero>
    <OperationsSection />
    <PipelineSection />
    <ModelSection />
    <DownloadSection />
    <Features
      title="Built for corpus-scale discipline and clinical caution"
      description="The automation favors auditability, explicit operational boundaries, and honest validation over hiding heavy work or overclaiming a stroke model."
      features={[
        {
          title: 'Metadata before data',
          body: 'Recursive file trees are catalogued first so file counts, modalities, derivatives, sizes, and shard plans are visible before imaging data moves.',
          icon: PiDatabase,
        },
        {
          title: 'Runner boundaries are explicit',
          body: 'Hosted jobs handle metadata and smoke checks. Complete-BIDS downloads, fMRIPrep, training, and validation require self-hosted storage or GPU labels.',
          icon: PiShieldCheck,
        },
        {
          title: 'Validation before release',
          body: 'Participant-disjoint regression, classification, lesion covariates, and a single-participant longitudinal case study gate checkpoint publication.',
          icon: PiTimer,
        },
      ]}
    />
    <WorkflowsSection />
    <CTA
      title="Move from a smoke dataset to a controlled production pilot"
      description="Start with ds000001 or a small allowlist, inspect the artifacts, then scale preprocessing, training, and participant-disjoint validation only after runner capacity is understood."
      primary={{ label: 'Open Actions', href: ACTIONS, external: true }}
      secondary={{
        label: 'Open source repository',
        href: REPOSITORY,
        external: true,
      }}
    />
  </main>
);

export default Home;
